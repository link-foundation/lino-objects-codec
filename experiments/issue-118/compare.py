"""Compare extracted template archives to tracked codec files, from repo root."""
import difflib
import hashlib
import subprocess
import sys
from pathlib import Path

evidence = Path(sys.argv[2]) if len(sys.argv) > 2 else Path("dev/log/issues/118/pulls/119")
# In the monorepo a shared check can have a different name or implementation.
equivalents = {
    ".github/workflows/dependabot-health.yml": ".github/workflows/dependencies.yml",
    ".github/workflows/docs.yml": ".github/workflows/links.yml",
    ".github/actions/artifact/action.yml": ".github/actions/download-artifact/action.yml",
    ".github/actions/artifact-transport/action.yml": ".github/actions/download-artifact/action.yml",
    ".github/actions/artifact/extract.py": "scripts/extract_artifact.py",
    ".github/actions/artifact-transport/extract.mjs": "scripts/extract_artifact.py",
    "scripts/extract-artifacts.py": "scripts/extract_artifact.py",
    "scripts/check_dependabot_health.py": "scripts/check-dependabot.mjs",
    "scripts/npm-audit-report.mjs": "scripts/audit-npm-locks.mjs",
    "scripts/audit-npm-locks.sh": "scripts/audit-npm-locks.mjs",
    "scripts/audit-javascript.mjs": "scripts/audit-npm-locks.mjs",
    "scripts/check-pipeline-status.sh": "scripts/workflow-coverage.test.mjs",
    "scripts/check-status-gate-covers-all-jobs.mjs": "scripts/workflow-coverage.test.mjs",
    "scripts/check-codeql-results.mjs": "scripts/check_codeql_results.py",
    "scripts/check-tool-freshness.mjs": "scripts/check_dependency_freshness.py",
    "scripts/check-workflow-tools.rs": "scripts/check_dependency_freshness.py",
    "scripts/check-links.sh": ".github/workflows/links.yml",
    "scripts/check-secrets.mjs": ".github/workflows/security.yml",
}
local = set(subprocess.check_output(["git", "ls-files"], text=True).splitlines())
for language in ("js", "python", "rust", "csharp"):
    base = Path(sys.argv[1]) / language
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
            if name in equivalents:
                candidates.append(equivalents[name])
            target = next((item for item in candidates if item in local), "-")
            removed = added = "-"
            if target != "-":
                left = content.splitlines(keepends=True)
                right = Path(target).read_bytes().splitlines(keepends=True)
                same = sum(m.size for m in difflib.SequenceMatcher(None, left, right).get_matching_blocks())
                removed, added = len(left) - same, len(right) - same
            print(name, hashlib.sha256(content).hexdigest(), target, removed, added, sep="\t", file=out)
