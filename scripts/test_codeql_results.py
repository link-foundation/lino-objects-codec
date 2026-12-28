import unittest

from check_codeql_results import validate_notifications, validate_report


class CodeQLTests(unittest.TestCase):
    def test_require_clean_successful_analysis_in_every_run(self):
        clean = {
            "tool": {"driver": {"name": "CodeQL"}},
            "results": [],
            "invocations": [{"executionSuccessful": True}],
        }
        report = {"version": "2.1.0", "runs": [clean]}
        self.assertEqual(validate_report(report), [])
        for invalid in [
            {},
            {**clean, "invocations": []},
            {**clean, "results": [{"ruleId": "example"}]},
            {**clean, "invocations": [{"executionSuccessful": False}]},
            {
                **clean,
                "invocations": [{
                    "executionSuccessful": True,
                    "toolExecutionNotifications": [
                        {"level": "warning", "message": {"text": "extraction failed"}}
                    ],
                }],
            },
        ]:
            with self.subTest(invalid=invalid):
                self.assertTrue(validate_report({**report, "runs": [clean, invalid]}))

    def test_only_locationless_internal_counter_pairs_without_levels(self):
        for name, text in [
            ("ast", "Missing toString"),
            ("data-flow", "Node should have one toString"),
        ]:
            note = {
                "descriptor": {"id": f"rust/diagnostics/{name}-consistency-counts"},
                "message": {"text": text},
            }

            def errors(**changes):
                invocation = {"toolExecutionNotifications": [{**note, **changes}]}
                return validate_notifications(invocation, "test")

            self.assertFalse(errors())
            self.assertTrue(errors(level="warning"))
            self.assertTrue(errors(level="error"))
            self.assertTrue(errors(locations=[{}]))
            self.assertTrue(errors(message={"text": "Extraction failed"}))
            self.assertTrue(errors(descriptor={"id": "other"}))
