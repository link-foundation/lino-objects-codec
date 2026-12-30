#!/usr/bin/env python3
"""Fail on stale direct dependencies, with manifest-local open-issue exceptions.

Uses only the standard library and public registry APIs. This checks release
floors (including dev/build dependencies), not just semver-compatible updates.
Put `# https://github.com/OWNER/REPO/issues/N` on a blocked manifest line;
NuGet uses an XML comment. The issue must still be open. npm's JSON cannot
carry comments, so npm dependencies have no exception mechanism.

`--mode report` (or FRESHNESS_MODE=report) turns version drift into a
`::warning::` annotation and exits 0. A newer upstream release is a fact about
the world, not about the commit, so only pull requests gate on it; pushes and
the weekly schedule report (CI/CD best practice #17, issue #71).
"""

import argparse
import json
import os
import re
import sys
import tomllib
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
from dataclasses import dataclass
from functools import cache
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ISSUE = re.compile(r"https://github\.com/([\w.-]+/[\w.-]+)/issues/(\d+)")
# `owner/repo@vN[.N.N]`, or a hash pin whose trailing comment names the release
# (`owner/repo@<40 hex> # vN.N.N`). Before issue #71 only the first form was
# read, so hash-pinning an action silently removed it from this check. A hash
# pinned to a branch (`# master branch @ <date>`) has no release to compare.
ACTION_REF = re.compile(
    r"uses:\s*([\w.-]+/[\w.-]+)(?:/[\w/-]+)?@(?:v(\d+(?:\.\d+)*)\b|[0-9a-f]{40}\s+#\s*v(\d+(?:\.\d+)*))"
)
# Tools installed by version rather than through `uses: owner/repo@vN`:
# (workflow, pattern whose group 1 is the version, GitHub repository).
TOOLS = [
    (
        ".github/workflows/workflows.yml",
        r"^\s*ACTIONLINT_VERSION:\s*(\d+(?:\.\d+)*)",
        "rhysd/actionlint",
    ),
    (
        ".github/workflows/workflows.yml",
        r"^\s*ZIZMOR_VERSION:\s*['\"]?v?(\d+(?:\.\d+)*)",
        "zizmorcore/zizmor",
    ),
    (
        ".github/workflows/security.yml",
        r"^\s*GITLEAKS_VERSION:\s*['\"]?v?(\d+(?:\.\d+)*)",
        "gitleaks/gitleaks",
    ),
]


@dataclass(frozen=True)
class Dependency:
    ecosystem: str
    name: str
    version: str | None
    manifest: str
    blocker: str | None = None


def floor(requirement: str) -> str | None:
    match = re.search(r"\d+(?:\.\d+){1,3}", requirement)
    return match.group() if match else None


def version_key(version: str) -> tuple[int, ...]:
    parts = tuple(map(int, version.lstrip("v").split(".")))
    return parts + (0,) * (4 - len(parts))


def declaration_matches(declaration: str, name: str) -> bool:
    escaped = re.escape(name)
    return bool(
        re.match(rf"""\s*["']?{escaped}["']?\s*=""", declaration)
        or re.search(rf"""["']{escaped}(?:\[|[<=>~!;'"\s])""", declaration)
        or re.search(rf"""\bInclude=["']{escaped}["']""", declaration)
        or re.search(rf"""\buses:\s*{escaped}(?:/[^@\s]+)?@""", declaration)
        or re.match(rf"""\s*{escaped}\s*:""", declaration)
    )


def blocker_on_line(text: str, name: str) -> str | None:
    for line in text.splitlines():
        if name in line:
            # Only a comment can justify an exception, never a dependency URL.
            declaration, _, comment = line.partition("#" if "#" in line else "<!--")
            if not declaration_matches(declaration, name):
                continue
            match = ISSUE.search(comment)
            if match:
                return match.group()
    return None


def manifest_blocker(
    text: str, name: str, requirement: str, used: set[tuple[int, int, str]]
) -> str | None:
    """Match each parsed dependency to one physical declaration, including repeats.

    Consume even uncommented lines so a dev dependency's comment cannot excuse
    a runtime dependency with the same name and version. Match the exact quoted
    requirement, rather than a version substring or a renamed Cargo package.
    """
    quoted = re.compile(rf"""(["']){re.escape(requirement)}\1""")
    for index, line in enumerate(text.splitlines()):
        declaration = line.partition("#" if "#" in line else "<!--")[0]
        if declaration_matches(declaration, name):
            for match in quoted.finditer(declaration):
                occurrence = (index, match.start(), name)
                if occurrence not in used:
                    used.add(occurrence)
                    return blocker_on_line(line, name)
    return None


def declarations(root: Path = ROOT) -> list[Dependency]:
    result = []
    # Include maintained experiment crates too; path dependencies are local.
    cargo_paths = [
        root / "rust/Cargo.toml",
        *sorted((root / "experiments").glob("**/Cargo.toml")),
    ]
    for path in cargo_paths:
        if "target" in path.parts:
            continue
        text = path.read_text()
        used: set[tuple[int, int, str]] = set()
        data = tomllib.loads(text)
        tables = [data, *data.get("target", {}).values()]
        for table in tables:
            for section in ["dependencies", "dev-dependencies", "build-dependencies"]:
                for name, spec in table.get(section, {}).items():
                    declared_name = name
                    if isinstance(spec, dict):
                        if "path" in spec or "git" in spec:
                            continue
                        name = spec.get("package", name)
                        spec = spec.get("version", "")
                    result.append(
                        Dependency(
                            "cargo",
                            name,
                            floor(spec),
                            str(path.relative_to(root)),
                            manifest_blocker(text, declared_name, spec, used),
                        )
                    )
    for relative in ["package.json", "js/package.json"]:
        path = root / relative
        if not path.exists():
            continue
        data = json.loads(path.read_text())
        for section in ["dependencies", "devDependencies", "optionalDependencies"]:
            for name, spec in data.get(section, {}).items():
                result.append(Dependency("npm", name, floor(spec), relative))
        # Flat overrides also pin releases, even when every parent is current.
        for name, spec in data.get("overrides", {}).items():
            if isinstance(spec, str) and not spec.startswith("$"):
                result.append(Dependency("npm", name, floor(spec), relative))
        # `devEngines` holds the contributor and release toolchain, which must
        # stay current. The published `engines` range is the consumer floor:
        # it is intentionally old and is tested on each line in js.yml instead
        # (issues #97 and #98), so it is not a freshness target.
        dev_engines = data.get("devEngines", {})
        for key, ecosystem in [("runtime", "toolchain"), ("packageManager", "npm")]:
            entries = dev_engines.get(key, [])
            for entry in entries if isinstance(entries, list) else [entries]:
                if entry.get("name") in {"node", "npm"}:
                    result.append(
                        Dependency(
                            ecosystem,
                            entry["name"],
                            floor(entry.get("version", "")),
                            relative,
                        )
                    )
    path = root / "python/pyproject.toml"
    text = path.read_text()
    used = set()
    data = tomllib.loads(text)
    specs = [*data["build-system"]["requires"], *data["project"]["dependencies"]]
    for group in data["project"].get("optional-dependencies", {}).values():
        specs.extend(group)
    for spec in specs:
        name = re.match(r"[\w.-]+", spec).group()
        result.append(
            Dependency(
                "pypi",
                name,
                floor(spec),
                str(path.relative_to(root)),
                manifest_blocker(text, name, spec, used),
            )
        )
    for path in sorted(
        [
            *(root / "csharp").glob("**/*.csproj"),
            *(root / "experiments").glob("**/*.csproj"),
        ]
    ):
        if "obj" in path.parts or "bin" in path.parts:
            continue
        text = path.read_text()
        used = set()
        for ref in ET.fromstring(text).iter("PackageReference"):
            result.append(
                Dependency(
                    "nuget",
                    ref.attrib["Include"],
                    floor(ref.attrib["Version"]),
                    str(path.relative_to(root)),
                    manifest_blocker(
                        text, ref.attrib["Include"], ref.attrib["Version"], used
                    ),
                )
            )
    workflows = (root / ".github/workflows").glob("*.yml")
    actions = (root / ".github/actions").rglob("action.yml")
    for path in sorted([*workflows, *actions]):
        text = path.read_text()
        for name, pattern, ecosystem in [
            ("node", r"node-version:\s*['\"]?([\d.]+)", "toolchain"),
            ("python", r"python-version:\s*['\"]?([\d.]+)", "toolchain"),
            ("rust", r"toolchain:\s*['\"]?([\d.]+)", "toolchain"),
            ("npm", r"npm@([\d.]+)", "npm"),
            ("pyflakes", r"pyflakes==([\d.]+)", "pypi"),
            ("pip", r"pip==([\d.]+)", "pypi"),
            ("cargo-audit", r"cargo-audit --version ([\d.]+)", "cargo"),
        ]:
            for version in re.findall(pattern, text):
                result.append(
                    Dependency(ecosystem, name, version, str(path.relative_to(root)))
                )
        for line in text.splitlines():
            for name, tag, pinned in ACTION_REF.findall(line):
                result.append(
                    Dependency(
                        "github-actions",
                        name,
                        tag or pinned,
                        str(path.relative_to(root)),
                        blocker_on_line(line, name),
                    )
                )
    for relative, pattern, name in TOOLS:
        path = root / relative
        line = next(
            (
                line
                for line in path.read_text().splitlines()
                if re.search(pattern, line)
            ),
            None,
        )
        if line is None:
            # A tool that moved without this table following it would
            # otherwise silently drop out of the check (issue #71).
            raise ValueError(f"{relative}: no line matches {pattern!r} for {name}")
        result.append(
            Dependency(
                "github-tools",
                name,
                re.search(pattern, line).group(1),
                relative,
                blocker_on_line(line, name),
            )
        )
    path = root / "python/.pre-commit-config.yaml"
    if path.exists():
        repo = None
        for line in path.read_text().splitlines():
            match = re.search(r"repo: https://github.com/([\w.-]+/[\w.-]+)", line)
            if match:
                repo = match[1]
            # The mypy hook has its own isolated environment. Check its
            # inline pins separately from both the hook tag and pyproject.
            if line.strip().startswith("additional_dependencies:"):
                for name, version in re.findall(r"([\w.-]+)==([\d.]+)", line):
                    result.append(
                        Dependency("pypi", name, version, str(path.relative_to(root)))
                    )
            match = re.search(r"rev: v?([\d.]+)", line)
            if match and repo:
                result.append(
                    Dependency(
                        "github-hooks", repo, match[1], str(path.relative_to(root))
                    )
                )
    for relative, name in [
        ("rust-toolchain.toml", "rust"),
        ("csharp/global.json", "dotnet-sdk"),
    ]:
        path = root / relative
        if path.exists():
            data = (
                json.loads(path.read_text())
                if path.suffix == ".json"
                else tomllib.loads(path.read_text())
            )
            version = (
                data["sdk"]["version"]
                if name == "dotnet-sdk"
                else data["toolchain"]["channel"]
            )
            result.append(Dependency("toolchain", name, floor(version), relative))
    return result


@cache
def get_json(url: str):
    headers = {"User-Agent": "lino-objects-codec-dependency-freshness"}
    if url.startswith("https://api.github.com/") and os.environ.get("GH_TOKEN"):
        headers["Authorization"] = f"Bearer {os.environ['GH_TOKEN']}"
    with urllib.request.urlopen(
        urllib.request.Request(url, headers=headers), timeout=30
    ) as response:
        return json.load(response)


@cache
def latest(ecosystem: str, name: str) -> str:
    if ecosystem == "toolchain":
        if name == "node":
            return next(
                row["version"].removeprefix("v")
                for row in get_json("https://nodejs.org/dist/index.json")
                if re.fullmatch(r"v\d+\.\d+\.\d+", row["version"])
            )
        if name == "python" or name.startswith("python@"):
            series = name.partition("@")[2]
            versions = get_json(
                "https://raw.githubusercontent.com/actions/python-versions/main/versions-manifest.json"
            )
            return max(
                (
                    row["version"]
                    for row in versions
                    if row["stable"]
                    and (not series or row["version"].startswith(series + "."))
                ),
                key=version_key
            )
        if name == "dotnet-sdk":
            releases = get_json(
                "https://builds.dotnet.microsoft.com/dotnet/release-metadata/releases-index.json"
            )["releases-index"]
            return max(
                (
                    row["latest-sdk"]
                    for row in releases
                    if re.fullmatch(r"\d+\.\d+\.\d+", row["latest-sdk"])
                ),
                key=version_key,
            )
        if name == "rust":
            with urllib.request.urlopen(
                "https://static.rust-lang.org/dist/channel-rust-stable.toml", timeout=30
            ) as response:
                return tomllib.loads(response.read().decode())["pkg"]["rust"][
                    "version"
                ].split()[0]
        raise ValueError(f"unknown toolchain: {name}")
    if ecosystem == "github-hooks":
        # Some mirrors publish only Git tags, with no GitHub Releases.
        versions = []
        for page in range(1, 6):
            tags = get_json(
                f"https://api.github.com/repos/{name}/tags?per_page=100&page={page}"
            )
            versions.extend(
                tag["name"].removeprefix("v")
                for tag in tags
                if re.fullmatch(r"v?\d+\.\d+\.\d+", tag["name"])
            )
            if len(tags) < 100:
                break
        return max(versions, key=version_key)
    if ecosystem in {"github-actions", "github-tools"}:
        tag = get_json(f"https://api.github.com/repos/{name}/releases/latest")[
            "tag_name"
        ]
        if re.fullmatch(r"v?\d+(?:\.\d+){0,3}", tag):
            return tag.removeprefix("v")
        # CodeQL also publishes bundle releases in the action repository.
        # Those tags do not version the action; find its stable release instead.
        for page in range(1, 6):
            releases = get_json(
                f"https://api.github.com/repos/{name}/releases?per_page=100&page={page}"
            )
            for release in releases:
                tag = release["tag_name"]
                if (
                    not release.get("prerelease")
                    and not release.get("draft")
                    and re.fullmatch(r"v?\d+(?:\.\d+){0,3}", tag)
                ):
                    return tag.removeprefix("v")
            if len(releases) < 100:
                break
        raise ValueError("no stable action version found in recent releases")
    if ecosystem == "npm":
        return get_json(
            f"https://registry.npmjs.org/{urllib.parse.quote(name, safe='')}/latest"
        )["version"]
    if ecosystem == "pypi":
        return get_json(f"https://pypi.org/pypi/{name}/json")["info"]["version"]
    if ecosystem == "nuget":
        versions = get_json(
            f"https://api.nuget.org/v3-flatcontainer/{name.lower()}/index.json"
        )["versions"]
    elif ecosystem == "cargo":
        # Cargo's sparse index avoids crates.io API rate limits and returns the
        # same published versions Cargo itself resolves.
        name = name.lower()
        prefix = (
            "1"
            if len(name) == 1
            else "2"
            if len(name) == 2
            else f"3/{name[0]}"
            if len(name) == 3
            else f"{name[:2]}/{name[2:4]}"
        )
        with urllib.request.urlopen(
            f"https://index.crates.io/{prefix}/{name}", timeout=30
        ) as response:
            versions = [
                entry["vers"]
                for line in response
                for entry in [json.loads(line)]
                if not entry["yanked"]
            ]
    else:
        raise ValueError(f"unknown ecosystem: {ecosystem}")
    return max(
        (v for v in versions if re.fullmatch(r"\d+(?:\.\d+){1,3}", v)), key=version_key
    )


def check(dependency: Dependency, latest_version, issue_state) -> str | None:
    # setup-python's X.Y selector automatically tracks patches in that series.
    # Compatibility builds intentionally select an older minor; treating X.Y
    # as X.Y.0 incorrectly forces them onto the newest interpreter (#88).
    if (
        dependency.ecosystem == "toolchain"
        and dependency.name == "python"
        and dependency.version is not None
        and re.fullmatch(r"\d+\.\d+", dependency.version)
    ):
        current = latest_version("toolchain", f"python@{dependency.version}")
        current = current.rsplit(".", 1)[0]
    else:
        current = latest_version(dependency.ecosystem, dependency.name)
    if dependency.ecosystem == "github-actions" and "." not in dependency.version:
        current = current.split(".")[0]
    if dependency.version is None or version_key(dependency.version) >= version_key(
        current
    ):
        return None
    if dependency.blocker:
        match = ISSUE.fullmatch(dependency.blocker)
        if match and issue_state(*match.groups()) == "open":
            print(f"BLOCKED {dependency.name}: {dependency.blocker}")
            return None
    return f"{dependency.manifest}: {dependency.name} {dependency.version} is behind latest {current}"


def report(failures: list[str], mode: str) -> int:
    """Print the findings and return the exit code for the chosen mode."""
    for error in failures:
        if mode == "report":
            print(f"::warning title=Stale dependency::{error}")
        else:
            print(f"ERROR {error}", file=sys.stderr)
    if failures and mode == "report":
        print(
            f"Report mode: {len(failures)} finding(s) above are advisory; a pull request gates on them.",
            file=sys.stderr,
        )
    return int(bool(failures)) if mode == "gate" else 0


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--json", action="store_true", help="report current registry data as JSON"
    )
    parser.add_argument(
        "--mode",
        choices=["gate", "report"],
        default=os.environ.get("FRESHNESS_MODE") or "gate",
        help="gate: exit 1 on findings (pull requests); report: warn and exit 0 (push, schedule)",
    )
    args = parser.parse_args(argv)
    failures, registry, errors = [], [], []
    for dependency in declarations():
        try:
            current = latest(dependency.ecosystem, dependency.name)
            registry.append({**dependency.__dict__, "latest": current})
            error = check(
                dependency,
                latest,
                lambda repo, number: get_json(
                    f"https://api.github.com/repos/{repo}/issues/{number}"
                )["state"],
            )
            if error:
                failures.append(error)
        except Exception as error:
            errors.append(
                f"{dependency.manifest}: cannot verify {dependency.name}: {error}"
            )
    if args.json:
        print(json.dumps(registry, indent=2))
    if not failures and not errors:
        print(
            f"All {len(registry)} direct dependency declarations are current.",
            file=sys.stderr,
        )
    drift = report(failures, args.mode)
    return report(errors, "gate") or drift


if __name__ == "__main__":
    sys.exit(main())
