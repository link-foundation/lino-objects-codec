"""Compare extracted template archives to tracked codec files, from repo root."""
import difflib
import hashlib
import subprocess
import sys
from pathlib import Path

evidence = Path("dev/log/issues/114/pulls/115")
local = set(subprocess.check_output(["git", "ls-files"], text=True).splitlines())
for language in ("js", "python", "rust", "csharp"):
    base = Path(sys.argv[1]) / ("t-" + language)
    tree = (evidence / f"{language}.tree").read_text().splitlines()[1:]
    assert all((base / name).exists() for name in tree)
    with (evidence / f"{language}.tsv").open("w") as out:
        print("template", "sha256", "codec", "removed", "added", sep="\t", file=out)
        for name in tree:
            path = base / name
            if path.is_dir():
                continue
            content = path.read_bytes()
            candidates = [
                name.replace("release.yml", language + ".yml")
                if name == ".github/workflows/release.yml"
                else language + "/" + name,
                name,
                language + "/" + name.removesuffix(".rs") + ".mjs",
            ]
            if name.startswith(".github/workflows/"):
                if name.endswith(("dependency-audit.yml", "npm-lock-audit.yml")):
                    candidates.append(".github/workflows/security.yml")
                if name.endswith("rerun-infrastructure-failures.yml"):
                    candidates.append(".github/workflows/rerun-unacquired.yml")
            target = next((item for item in candidates if item in local), "-")
            removed = added = "-"
            if target != "-":
                left = content.splitlines(keepends=True)
                right = Path(target).read_bytes().splitlines(keepends=True)
                same = sum(m.size for m in difflib.SequenceMatcher(None, left, right).get_matching_blocks())
                removed, added = len(left) - same, len(right) - same
            print(name, hashlib.sha256(content).hexdigest(), target, removed, added, sep="\t", file=out)
