"""Compare a dependency snapshot with the live registries and its Git base."""

import argparse
import json
import re
import subprocess
import sys
import tomllib
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "scripts"))
from check_dependency_freshness import declarations, get_json, latest

MANIFESTS = (
    ".github/workflows/*.yml",
    "**/Cargo.toml",
    "**/*.csproj",
    "package.json",
    "js/package.json",
    "python/pyproject.toml",
    "python/.pre-commit-config.yaml",
    "rust-toolchain.toml",
    "csharp/global.json",
)
LOCKS = (
    "package-lock.json",
    "js/package-lock.json",
    "python/requirements-dev.lock",
    "**/Cargo.lock",
    "**/packages.lock.json",
)
ECOSYSTEMS = {
    "npm": "JavaScript",
    "pypi": "Python",
    "cargo": "Rust",
    "nuget": ".NET",
    "github-actions": "GitHub Actions",
    "github-tools": "CI tools and container images",
    "github-hooks": "Infrastructure and pre-commit",
    "toolchain": "Language toolchains",
}


def git(*args):
    return subprocess.check_output(("git", *args), cwd=ROOT, text=True)


def locked_versions(path):
    contents = path.read_text()
    if path.name == "package-lock.json":
        for package, record in json.loads(contents)["packages"].items():
            if package and "version" in record:
                name = package.rsplit("node_modules/", 1)[1]
                scope = "bundled" if record.get("inBundle") else "lock"
                yield "npm", name, record["version"], scope
    elif path.name == "requirements-dev.lock":
        for name, version in re.findall(
            r"^([\w.-]+)==([^\s;]+)", contents, re.MULTILINE
        ):
            yield "pypi", name, version, "lock"
    elif path.name == "Cargo.lock":
        for record in tomllib.loads(contents)["package"]:
            if record.get("source", "").startswith("registry+"):
                yield "cargo", record["name"], record["version"], "lock"
    else:
        for group in json.loads(contents)["dependencies"].values():
            for name, record in group.items():
                if "resolved" in record:
                    yield "nuget", name, record["resolved"], "lock"


def snapshot(root, paths):
    versions = defaultdict(lambda: defaultdict(set))
    for dep in declarations(root):
        versions[dep.ecosystem, dep.name]["pin"].add(dep.version or "unversioned")
    for lock in paths:
        for ecosystem, name, version, kind in locked_versions(root / lock):
            versions[ecosystem, name][kind].add(version)
    for manifest in ("package.json", "js/package.json"):
        for name, version in (
            json.loads((root / manifest).read_text()).get("overrides", {}).items()
        ):
            if isinstance(version, str):
                versions["npm", name]["override"].add(version)
    pre_commit = (root / "python/.pre-commit-config.yaml").read_text()
    for extra in re.findall(r"additional_dependencies:\s*\[([^\]]+)\]", pre_commit):
        for name, version in re.findall(r"([\w.-]+)==([\d.]+)", extra):
            versions["pypi", name]["hook pin"].add(version)
    for language, workflow, width in (("node", "js", 1), ("python", "python", 2)):
        text = (root / f".github/workflows/{workflow}.yml").read_text()
        matrix = re.search(rf"^\s*{language}:\s*\[([^\]]+)\]", text, re.MULTILINE)[1]
        for version in re.findall(r"[\d.]+", matrix):
            series = ".".join(version.split(".")[:width])
            versions["toolchain", f"{language}@{series}"]["matrix"].add(version)
    for workflow in (root / ".github/workflows").glob("*.yml"):
        for sha in re.findall(
            r"dtolnay/rust-toolchain@([0-9a-f]{40})", workflow.read_text()
        ):
            versions["github-actions", "dtolnay/rust-toolchain"]["pin"].add(sha)
    return versions


def registry_version(key):
    if key == ("github-actions", "dtolnay/rust-toolchain"):
        return get_json(
            "https://api.github.com/repos/dtolnay/rust-toolchain/commits/master"
        )["sha"]
    if key[0] == "toolchain" and key[1].startswith("node@"):
        series = key[1].partition("@")[2]
        return next(
            row["version"].removeprefix("v")
            for row in get_json("https://nodejs.org/dist/index.json")
            if re.fullmatch(rf"v{series}\.\d+\.\d+", row["version"])
        )
    return latest(*key)


def summarize(kinds):
    return (
        "<br>".join(
            f"{kind} {', '.join(sorted(values))}"
            for kind, values in sorted(kinds.items())
        )
        or "—"
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base", help="Git revision at the start of the update")
    parser.add_argument(
        "--json", action="store_true", help="Emit machine-readable rows"
    )
    args = parser.parse_args()

    lock_paths = git("ls-files", "--", *LOCKS).splitlines()
    current = snapshot(ROOT, lock_paths)
    with TemporaryDirectory() as directory:
        base_tree = Path(directory)
        base_paths = git("ls-tree", "-r", "--name-only", args.base).splitlines()
        manifests = git("ls-files", "--", *MANIFESTS).splitlines()
        baseline_locks = sorted(set(lock_paths).intersection(base_paths))
        for path in [*manifests, *baseline_locks]:
            if path in base_paths:
                target = base_tree / path
                target.parent.mkdir(parents=True, exist_ok=True)
                target.write_text(git("show", f"{args.base}:{path}"))
        baseline = snapshot(base_tree, baseline_locks)

    keys = sorted(current, key=lambda key: (key[0], key[1].casefold()))
    with ThreadPoolExecutor(max_workers=8) as pool:
        published = dict(zip(keys, pool.map(registry_version, keys), strict=True))
    rows = [
        {
            "ecosystem": ecosystem,
            "name": name,
            "baseline": {
                kind: sorted(values)
                for kind, values in baseline[ecosystem, name].items()
            },
            "current": {
                kind: sorted(values)
                for kind, values in current[ecosystem, name].items()
            },
            "latest": published[ecosystem, name],
        }
        for ecosystem, name in keys
    ]
    if args.json:
        print(json.dumps(rows, indent=2))
        return

    print("# Dependency inventory\n")
    print(
        f"Baseline `{args.base}`. The current column includes manifest floors, exact runtime pins,"
    )
    print(
        "and versions resolved by every committed lockfile. Multiple versions indicate multiple"
    )
    print(
        "resolved copies or a platform-specific dependency. The registry column records the latest"
    )
    print(
        "stable release from npm, PyPI, the crates.io sparse index, NuGet, GitHub or the runtime"
    )
    print("distribution index. The Rust action uses its default branch SHA.\n")
    print(
        "See [verification notes](verification.md) for registry differences and migration evidence."
    )
    for ecosystem, section in ECOSYSTEMS.items():
        print(f"\n## {section}\n")
        print("| Dependency | Baseline | Current | Registry |")
        print("| --- | --- | --- | --- |")
        for row in rows:
            if row["ecosystem"] == ecosystem:
                print(
                    f"| `{row['name']}` | {summarize(row['baseline'])} | "
                    f"{summarize(row['current'])} | {row['latest']} |"
                )


if __name__ == "__main__":
    main()
