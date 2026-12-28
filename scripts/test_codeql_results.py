import unittest

from check_codeql_results import validate_report


class CodeQLTests(unittest.TestCase):
    def test_require_clean_successful_analysis_in_every_run(self):
        clean = {"tool": {"driver": {"name": "CodeQL"}}, "results": []}
        report = {"version": "2.1.0", "runs": [clean]}
        self.assertEqual(validate_report(report), [])
        for invalid in [
            {},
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
