#!/usr/bin/env python3
"""
Version packages and commit to main branch.

This script handles version bumping and committing for CI/CD workflows.
It supports idempotent re-runs and detects when work was already completed.

Usage:
    python scripts/version_and_commit.py --bump-type <major|minor|patch> [--description "..."]

Example:
    python scripts/version_and_commit.py --bump-type patch
    python scripts/version_and_commit.py --bump-type minor --description "New feature"

Environment variables:
    GITHUB_OUTPUT: Path to GitHub Actions output file
"""

import argparse
import os
import re
import subprocess
import sys
from pathlib import Path


def run_command(
    cmd: list[str], check: bool = True, capture: bool = False
) -> subprocess.CompletedProcess[str]:
    """Run a command and handle errors."""
    cmd_str = " ".join(cmd)
    print(f"Running: {cmd_str}")

    result = subprocess.run(
        cmd,
        capture_output=capture,
        text=True,
        check=False,
    )

    if not capture:
        if result.stdout:
            print(result.stdout)
        if result.stderr:
            print(result.stderr, file=sys.stderr)

    if check and result.returncode != 0:
        if capture:
            print(result.stdout)
            print(result.stderr, file=sys.stderr)
        print(
            f"Error: Command failed with exit code {result.returncode}",
            file=sys.stderr,
        )
        sys.exit(result.returncode)

    return result


def set_github_output(key: str, value: str) -> None:
    """Set GitHub Actions output variable."""
    output_file = os.environ.get("GITHUB_OUTPUT")
    if output_file:
        with open(output_file, "a") as f:
            f.write(f"{key}={value}\n")
        print(f"Set output: {key}={value}")


def get_current_version(pyproject_path: Path) -> str:
    """Get version from pyproject.toml."""
    content = pyproject_path.read_text()
    match = re.search(r'^version\s*=\s*["\']([^"\']+)["\']', content, re.MULTILINE)
    if not match:
        raise ValueError("Could not find version in pyproject.toml")
    return match.group(1)


def pending_fragments(fragment_dir: Path) -> list[Path]:
    """Changelog fragments waiting to be collected (not the README or the template)."""
    if not fragment_dir.is_dir():
        return []
    return sorted(path for path in fragment_dir.glob("*.md") if path.name != "README.md")


def bump_command(
    project_root: Path, bump_type: str, description: str, has_fragments: bool
) -> list[str]:
    """Build the bump_version.py call.

    With fragments pending, scriv writes the detailed entry after the bump, so
    the generic "Manual <type> release" heading is skipped to avoid two
    entries for one version.
    """
    command = [sys.executable, str(project_root / "scripts" / "bump_version.py"), bump_type]
    if description:
        command.extend(["--description", description])
    if has_fragments:
        command.append("--skip-changelog")
    return command


def release_git(*args: str) -> str:
    """Use the same checked Git writer as the other packages in this repo."""
    writer = Path(__file__).resolve().parents[2] / "scripts" / "release-tools.mjs"
    return run_command(["node", str(writer), *args], capture=True).stdout.strip()


def main() -> int:
    """Main entry point."""
    parser = argparse.ArgumentParser(
        description="Version bump and commit for CI/CD",
    )
    parser.add_argument(
        "--bump-type",
        choices=["major", "minor", "patch"],
        required=True,
        help="Type of version bump",
    )
    parser.add_argument(
        "--description",
        default="",
        help="Description for changelog",
    )

    args = parser.parse_args()

    # Determine project root
    script_dir = Path(__file__).parent
    project_root = script_dir.parent
    pyproject_path = project_root / "pyproject.toml"

    if not pyproject_path.exists():
        print(f"Error: {pyproject_path} not found", file=sys.stderr)
        return 1

    try:
        remote_version = release_git("prepare")
        if remote_version:
            print("Version bump already completed in previous run")
            set_github_output("version_committed", "false")
            set_github_output("already_released", "true")
            set_github_output("new_version", remote_version)
            return 0

        # Get current version
        old_version = get_current_version(pyproject_path)
        print(f"\nCurrent version: {old_version}")

        # Issue #71: the workflow used to run `scriv collect --version <bump
        # type>` before this script, so the collected section was titled
        # "patch" (or "minor"/"major") rather than the version, and the bump
        # then added a second, generic entry. Collect after the bump instead,
        # with the real version, as the python pipeline template does.
        fragments = pending_fragments(project_root / "changelog.d")

        # Run version bump
        print(f"\nBumping version ({args.bump_type})...")
        run_command(bump_command(project_root, args.bump_type, args.description, bool(fragments)))

        # Get new version
        new_version = get_current_version(pyproject_path)
        print(f"New version: {new_version}")

        if fragments:
            print(f"Collecting {len(fragments)} changelog fragment(s)...")
            run_command(["scriv", "collect", "--version", new_version])
        else:
            print("No changelog fragments found; keeping the generic release entry")
        release_git("commit", new_version)
        set_github_output("new_version", new_version)
        set_github_output("version_committed", "true")
        return 0

    except Exception as e:
        print(f"Error: {e}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    sys.exit(main())
