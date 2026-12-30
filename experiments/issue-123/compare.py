"""Compare a base checkout to HEAD using the freshness gate and lock reader.

Pass the base checkout directory, then
optionally registry snapshots from earlier inventory runs to reuse lookups.
"""

import json
import sys
from collections import defaultdict
from concurrent.futures import ThreadPoolExecutor
from datetime import UTC, datetime
from pathlib import Path, PurePosixPath

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / "experiments/issue-86"))
from inventory import collect_dependencies, freshness


def index(root):
    versions = defaultdict(set)
    for dep in collect_dependencies(root):
        key = dep["ecosystem"], dep["name"], dep["manifest"]
        versions[key].add(dep["version"])
    return versions


def npm_constraints(manifest):
    packages = json.loads((ROOT / manifest).read_text())["packages"]
    reasons = defaultdict(set)
    for path, info in packages.items():
        name = path.split("node_modules/")[-1]
        if info.get("inBundle"):
            cli = packages["node_modules/npm"]["version"]
            reasons[name, info["version"]].add(f"Bundled in npm {cli}")
            continue
        for child, spec in (
            info.get("dependencies", {}) | info.get("optionalDependencies", {})
        ).items():
            # Match the nearest installed copy, including nested versions.
            for directory in [PurePosixPath(path), *PurePosixPath(path).parents]:
                candidate = str(directory / "node_modules" / child)
                if candidate in packages:
                    reasons[child, packages[candidate]["version"]].add(
                        f"{name}@{info['version']} requires {spec}"
                    )
                    break
    return reasons


def main():
    old, new = index(Path(sys.argv[1])), index(ROOT)
    keys = sorted(old.keys() | new.keys())
    releases = {}
    for snapshot in sys.argv[2:]:
        for row in json.loads(Path(snapshot).read_text())["rows"]:
            releases[row["ecosystem"], row["name"]] = row["latest"]
    missing = sorted({(eco, name) for eco, name, _ in keys} - releases.keys())
    with ThreadPoolExecutor(max_workers=4) as pool:
        releases.update(
            zip(missing, pool.map(lambda key: freshness.latest(*key), missing))
        )

    print("# Dependency comparison\n")
    print(
        f"Compiled {datetime.now(UTC).date()} UTC. The base is `e5d1339`. "
        "Each row groups identical declarations within one file. A dash means absent. "
        "Manifest versions are floors, lock versions are resolutions. "
        "Parent requirements explain retained versions outside the current release line. "
        "The npm bundle contains fixed copies. See [analysis](README.md) for the security impact."
    )
    locks = {
        m: npm_constraints(m) for m in ("package-lock.json", "js/package-lock.json")
    }
    previous = None
    for key in keys:
        eco, name, manifest = key
        if eco != previous:
            print(f"\n## {eco}\n")
            print(
                "| Package | Base | Latest stable | PR | File | Reason for older PR version |"
            )
            print("| --- | --- | --- | --- | --- | --- |")
            previous = eco
        latest = releases[eco, name]
        comments = []
        for version in sorted(new[key] - {latest}):
            if manifest in locks:
                constraints = locks[manifest][name, version]
                if constraints:
                    comments.append(f"{version} → " + ", ".join(sorted(constraints)))
                    continue
            if eco == "toolchain" and name == "python" and version == "3.11":
                comments.append("Lowest supported interpreter, tracks 3.11 patches")
                continue
            raise ValueError(f"Unexplained resolution {key} {version} vs {latest}")
        before, after = (", ".join(sorted(table[key])) or "—" for table in (old, new))
        reason = " / ".join(comments).replace("|", "&#124;")
        print(f"| {name} | {before} | {latest} | {after} | {manifest} | {reason} |")


if __name__ == "__main__":
    main()
