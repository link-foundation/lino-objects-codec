import contextlib
import io
import shutil
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

from check_dependency_freshness import (
    ACTION_REF,
    ROOT,
    TOOLS,
    Dependency,
    blocker_on_line,
    check,
    declarations,
    latest,
    main,
    manifest_blocker,
    report,
)


class DependencyFreshnessTests(unittest.TestCase):
    def test_outside_semver_range_is_stale(self):
        dependency = Dependency("cargo", "links-notation", "0.16.1", "Cargo.toml")
        self.assertIn(
            "latest 0.23.0", check(dependency, lambda *_: "0.23.0", lambda *_: "closed")
        )

    def test_only_an_open_issue_is_an_exception(self):
        dependency = Dependency(
            "cargo",
            "blocked",
            "1.0.0",
            "Cargo.toml",
            "https://github.com/owner/repo/issues/123",
        )
        self.assertIsNone(check(dependency, lambda *_: "2.0.0", lambda *_: "open"))
        self.assertIsNotNone(check(dependency, lambda *_: "2.0.0", lambda *_: "closed"))

    def test_current_and_unbounded_dependencies_pass(self):
        for version in ["1.0.0", None]:
            self.assertIsNone(
                check(
                    Dependency("pypi", "wheel", version, "pyproject.toml"),
                    lambda *_: "1.0.0",
                    lambda *_: "closed",
                )
            )

    def test_blocker_must_be_on_the_manifest_line(self):
        url = "https://github.com/owner/repo/issues/123"
        self.assertEqual(blocker_on_line(f'blocked = "1.0.0" # {url}', "blocked"), url)
        self.assertIsNone(blocker_on_line(f'# {url}\nblocked = "1.0.0"', "blocked"))
        self.assertIsNone(
            blocker_on_line(f'# blocked {url}\nblocked = "1.0.0"', "blocked")
        )
        self.assertIsNone(
            blocker_on_line(f'other = "1.0.0" # blocked {url}', "blocked")
        )
        self.assertIsNone(blocker_on_line(f'blocked = {{ git = "{url}" }}', "blocked"))
        self.assertEqual(blocker_on_line(f'"blocked>=1.0.0", # {url}', "blocked"), url)
        self.assertEqual(
            blocker_on_line(f'requires = ["blocked>=1.0.0"] # {url}', "blocked"), url
        )
        self.assertEqual(
            blocker_on_line(
                f'<PackageReference Include="blocked" Version="1.0.0" /> <!-- {url} -->',
                "blocked",
            ),
            url,
        )
        used = set()
        inline = f'requires = ["blocked>=1.0.0", "other>=1.0.0"] # {url}'
        self.assertEqual(
            manifest_blocker(inline, "blocked", "blocked>=1.0.0", used), url
        )
        self.assertEqual(manifest_blocker(inline, "other", "other>=1.0.0", used), url)
        self.assertIsNone(
            manifest_blocker(f'blocked = "1.0.1" # {url}', "blocked", "1.0", set())
        )

    def test_every_ecosystem_build_and_dev_dependencies_are_read(self):
        deps = declarations(ROOT)
        self.assertEqual(
            {d.ecosystem for d in deps},
            {
                "cargo",
                "npm",
                "pypi",
                "nuget",
                "github-actions",
                "github-tools",
                "github-hooks",
                "toolchain",
            },
        )
        self.assertTrue(any(d.name == "proptest" for d in deps))
        self.assertTrue(any(d.name == "setuptools" for d in deps))
        self.assertTrue(any(d.name == "xunit.v3" for d in deps))
        self.assertTrue(any(d.name == "eslint" for d in deps))
        self.assertTrue(
            any(
                d.name == "actions/download-artifact"
                and d.manifest == ".github/actions/download-artifact/action.yml"
                for d in deps
            )
        )

    def test_root_tools_experiments_hooks_and_toolchains_are_checked(self):
        deps = declarations(ROOT)
        self.assertTrue(
            any(
                d.name == "command-stream" and d.manifest == "package.json"
                for d in deps
            )
        )
        self.assertTrue(
            any(
                d.name == "pre-commit/mirrors-mypy" and d.ecosystem == "github-hooks"
                for d in deps
            )
        )
        self.assertTrue(
            {"node", "python", "rust", "dotnet-sdk"}
            <= {d.name for d in deps if d.ecosystem == "toolchain"}
        )

    def test_overrides_and_isolated_hooks_are_checked_alongside_dev_engines(self):
        # Issues #97 and #98: the published `engines` range is an intentionally
        # old consumer floor, so only `devEngines` is held to the latest release.
        with TemporaryDirectory() as directory:
            root = Path(directory)
            for relative in [
                "rust/Cargo.toml",
                "python/pyproject.toml",
                ".github/workflows/workflows.yml",
                ".github/workflows/security.yml",
            ]:
                target = root / relative
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(ROOT / relative, target)
            (root / "js").mkdir()
            (root / "js/package.json").write_text(
                '{"engines": {"node": ">=22.0.0"}, "devEngines": {'
                '"runtime": {"name": "node", "version": ">=26.14.0"}, '
                '"packageManager": [{"name": "npm", "version": ">=12.2.3"}]}}'
            )
            (root / "package.json").write_text(
                '{"overrides": {"@scope/tool": "4.0.2", "helper": "2.0.8"}}'
            )
            (root / "python/.pre-commit-config.yaml").write_text(
                "additional_dependencies: [pytest==9.2.0, links-notation==0.36.0]\n"
            )
            files = {"package.json", "js/package.json", "python/.pre-commit-config.yaml"}
            self.assertCountEqual(
                [
                    (d.ecosystem, d.name, d.version)
                    for d in declarations(root)
                    if d.manifest in files
                ],
                [
                    ("npm", "@scope/tool", "4.0.2"),
                    ("npm", "helper", "2.0.8"),
                    ("toolchain", "node", "26.14.0"),
                    ("npm", "npm", "12.2.3"),
                    ("pypi", "pytest", "9.2.0"),
                    ("pypi", "links-notation", "0.36.0"),
                ],
            )

    def test_published_engines_floor_is_not_a_freshness_target(self):
        deps = [d for d in declarations(ROOT) if d.manifest == "js/package.json"]
        toolchain = {(d.ecosystem, d.name) for d in deps if d.name in {"node", "npm"}}
        self.assertEqual(toolchain, {("toolchain", "node"), ("npm", "npm")})
        node = next(d for d in deps if d.name == "node")
        self.assertNotEqual(node.version.split(".")[0], "22")

    def test_hook_tags_work_without_github_releases(self):
        latest.cache_clear()
        with patch(
            "check_dependency_freshness.get_json",
            return_value=[
                {"name": "v2.4.1"},
                {"name": "v3.0.0a1"},
                {"name": "v1.19.0"},
            ],
        ):
            self.assertEqual(latest("github-hooks", "pre-commit/mirrors-mypy"), "2.4.1")
        latest.cache_clear()

    def test_blockers_do_not_spread_to_other_declarations_of_the_same_package(self):
        url = "https://github.com/owner/repo/issues/123"
        with TemporaryDirectory() as directory:
            root = Path(directory)
            for relative in [
                "rust/Cargo.toml",
                "js/package.json",
                "python/pyproject.toml",
                ".github/workflows/workflows.yml",
                ".github/workflows/security.yml",
            ]:
                target = root / relative
                target.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(ROOT / relative, target)
            (root / "rust/Cargo.toml").write_text(
                f'[dependencies]\nblocked = "1.0.0"\nrenamed = {{ package = "renamed-crate", version = "1.0.0" }} # {url}\n[dev-dependencies]\nblocked = "1.0.0" # {url}\n'
            )
            (root / "python/pyproject.toml").write_text(
                f'[build-system]\nrequires = ["blocked>=1.0.0"]\n[project]\ndependencies = [\n"blocked>=1.0.0", # {url}\n]\n'
            )
            (root / ".github/workflows/repeated.yml").write_text(
                f"uses: actions/checkout@v6\nuses: actions/checkout@v6 # {url}\n"
            )
            project = root / "csharp/tests/Repeated.csproj"
            project.parent.mkdir(parents=True)
            project.write_text(
                f'<Project><ItemGroup>\n<PackageReference Include="blocked" Version="1.0.0" />\n<PackageReference Include="blocked" Version="1.0.0" /> <!-- {url} -->\n</ItemGroup></Project>'
            )
            experiment = root / "experiments/interop/Interop.csproj"
            experiment.parent.mkdir(parents=True)
            experiment.write_text(
                '<Project><ItemGroup><PackageReference Include="experiment-only" Version="2.0.0" /></ItemGroup></Project>'
            )
            deps = declarations(root)
            self.assertTrue(
                any(
                    d.name == "experiment-only"
                    and d.manifest.startswith("experiments/")
                    for d in deps
                )
            )
            self.assertEqual(
                next(d for d in deps if d.name == "renamed-crate").blocker, url
            )
            for ecosystem, name in [
                ("cargo", "blocked"),
                ("pypi", "blocked"),
                ("nuget", "blocked"),
                ("github-actions", "actions/checkout"),
            ]:
                selected = [
                    d
                    for d in deps
                    if d.ecosystem == ecosystem
                    and d.name == name
                    and d.manifest.endswith(
                        (
                            "Cargo.toml",
                            "pyproject.toml",
                            "Repeated.csproj",
                            "repeated.yml",
                        )
                    )
                ]
                self.assertEqual([d.blocker for d in selected], [None, url], ecosystem)

    def test_moving_major_action_tag_tracks_patches(self):
        self.assertIsNone(
            check(
                Dependency("github-actions", "actions/checkout", "7", "workflow.yml"),
                lambda *_: "7.1.0",
                lambda *_: "closed",
            )
        )
        self.assertIsNotNone(
            check(
                Dependency("github-actions", "actions/checkout", "6", "workflow.yml"),
                lambda *_: "7.1.0",
                lambda *_: "closed",
            )
        )

    def test_python_compatibility_selector_tracks_its_own_series(self):
        calls = []

        def latest_version(ecosystem, name):
            calls.append((ecosystem, name))
            return "3.11.18" if name == "python@3.11" else "3.15.2"

        self.assertIsNone(
            check(
                Dependency("toolchain", "python", "3.11", "python.yml"),
                latest_version,
                lambda *_: "closed",
            )
        )
        self.assertEqual(calls, [("toolchain", "python@3.11")])
        self.assertIsNotNone(
            check(
                Dependency("toolchain", "python", "3.11.0", "python.yml"),
                latest_version,
                lambda *_: "closed",
            )
        )

    def test_python_series_selects_latest_stable_patch_and_rejects_missing_series(self):
        latest.cache_clear()
        with patch(
            "check_dependency_freshness.get_json",
            return_value=[
                {"version": "3.11.17", "stable": True},
                {"version": "3.11.18", "stable": True},
                {"version": "3.15.2", "stable": True},
                {"version": "3.11.19", "stable": False},
            ],
        ):
            self.assertEqual(latest("toolchain", "python@3.11"), "3.11.18")
            self.assertEqual(latest("toolchain", "python"), "3.15.2")
            with self.assertRaises(ValueError):
                latest("toolchain", "python@3.99")
        latest.cache_clear()

    def test_two_component_version_has_an_implicit_zero_patch(self):
        self.assertIsNone(
            check(
                Dependency("pypi", "scriv", "1.8", "pyproject.toml"),
                lambda *_: "1.8.0",
                lambda *_: "closed",
            )
        )

    def test_action_bundle_and_prerelease_tags_are_not_action_versions(self):
        latest.cache_clear()
        with patch(
            "check_dependency_freshness.get_json",
            side_effect=[
                {"tag_name": "codeql-bundle-v2.30.0"},
                [
                    {"tag_name": "codeql-bundle-v2.30.0"},
                    {"tag_name": "v5.0.0", "prerelease": True},
                    {"tag_name": "v4.35.1"},
                ],
            ],
        ):
            self.assertEqual(latest("github-actions", "github/codeql-action"), "4.35.1")
        latest.cache_clear()

    def test_hash_pinned_actions_are_read_from_the_release_comment(self):
        # Issue #71: hash pins (zizmor unpinned-uses) used to drop out of the check.
        sha = "5f6978faf089d4d20b00c7766989d076bb2fc7f1"
        self.assertEqual(
            ACTION_REF.findall(f"uses: peter-evans/create-pull-request@{sha} # v8.1.1"),
            [("peter-evans/create-pull-request", "", "8.1.1")],
        )
        self.assertEqual(
            ACTION_REF.findall("- uses: actions/checkout@v7"),
            [("actions/checkout", "7", "")],
        )
        self.assertEqual(
            ACTION_REF.findall(
                f"uses: dtolnay/rust-toolchain@{sha} # stable branch @ 2026-10-09"
            ),
            [],
        )
        self.assertEqual(
            ACTION_REF.findall("uses: pypa/gh-action-pypi-publish@release/v1"), []
        )
        stale = Dependency(
            "github-actions", "codecov/codecov-action", "7.1.1", "workflow.yml"
        )
        self.assertIn(
            "latest 7.2.0", check(stale, lambda *_: "7.2.0", lambda *_: "closed")
        )

    def test_every_pinned_action_and_tool_in_the_repository_is_read(self):
        deps = declarations(ROOT)
        names = {d.name for d in deps}
        self.assertTrue(
            {
                "peter-evans/create-pull-request",
                "rhysd/actionlint",
                "pyflakes",
                "codecov/codecov-action",
                "pypa/gh-action-pypi-publish",
            }
            <= names
        )
        tools = {d.name: d.version for d in deps if d.ecosystem == "github-tools"}
        self.assertEqual(set(tools), {name for _, _, name in TOOLS})
        self.assertTrue(all(tools.values()))

    def test_report_mode_cannot_turn_an_unavailable_registry_green(self):
        with (
            patch("check_dependency_freshness.declarations", return_value=[
                Dependency("npm", "example", "1.0.0", "package.json")
            ]),
            patch("check_dependency_freshness.latest", side_effect=OSError("offline")),
            contextlib.redirect_stderr(io.StringIO()) as err,
        ):
            self.assertEqual(main(["--mode", "report"]), 1)
            self.assertIn("cannot verify example", err.getvalue())

    def test_report_mode_warns_instead_of_failing(self):
        # Issue #71: a newer upstream release made every push to main red.
        # Pull requests gate; push and schedule only report.
        finding = ["rust/Cargo.toml: serde_json 1.0.152 is behind latest 1.0.154"]
        out, err = io.StringIO(), io.StringIO()
        with contextlib.redirect_stdout(out), contextlib.redirect_stderr(err):
            self.assertEqual(report(finding, "report"), 0)
        self.assertIn(
            "::warning title=Stale dependency::rust/Cargo.toml: serde_json",
            out.getvalue(),
        )
        with contextlib.redirect_stdout(io.StringIO()), contextlib.redirect_stderr(err):
            self.assertEqual(report(finding, "gate"), 1)
        self.assertIn("ERROR rust/Cargo.toml: serde_json", err.getvalue())
        with (
            contextlib.redirect_stdout(io.StringIO()),
            contextlib.redirect_stderr(io.StringIO()),
        ):
            self.assertEqual(report([], "gate"), 0)


if __name__ == "__main__":
    unittest.main()
