import tempfile
import unittest
from pathlib import Path
from unittest.mock import MagicMock, Mock
from urllib.error import HTTPError
from zipfile import ZipFile

from prepare_nuget import PACKAGE, prepare


class ReleaseTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)
        (self.root / "artifacts").mkdir()
        (self.root / "src" / PACKAGE).mkdir(parents=True)
        self.fetch = Mock(side_effect=HTTPError("url", 404, "Absent", {}, None))
        self.addCleanup(self.fetch.side_effect.close)

    def pack(self, version, metadata_version=None):
        project = self.root / f"src/{PACKAGE}/{PACKAGE}.csproj"
        project.write_text(
            f"<Project><PackageId>{PACKAGE}</PackageId><Version>{version}</Version></Project>"
        )
        with ZipFile(self.root / f"artifacts/{PACKAGE}.{version}.nupkg", "w") as package:
            package.writestr(
                f"{PACKAGE}.nuspec",
                f'<package xmlns="urn:test"><metadata><id>{PACKAGE}</id>'
                f'<version>{metadata_version or version}</version></metadata></package>',
            )

    def test_only_404_allows_upload(self):
        self.pack("1.0.0")
        self.assertEqual(prepare(self.root, "1.0.0", self.fetch), ("1.0.0", True))
        self.fetch.side_effect = HTTPError("url", 503, "Unavailable", {}, None)
        with self.assertRaises(HTTPError):
            prepare(self.root, None, self.fetch)

    def test_never_retry_existing_release(self):
        self.pack("0.3.1")
        with self.assertRaisesRegex(ValueError, "republish"):
            prepare(self.root, None, self.fetch)
        self.fetch.side_effect = None
        response = MagicMock()
        response.__enter__.return_value.status = 200
        self.fetch.return_value = response
        self.assertEqual(prepare(self.root, None, self.fetch), ("0.3.1", False))

    def test_reject_mismatched_or_ambiguous_artifacts_before_network(self):
        self.pack("1.0.0", "0.3.1")
        with self.assertRaisesRegex(ValueError, "metadata"):
            prepare(self.root, None, self.fetch)
        with self.assertRaisesRegex(ValueError, "manual"):
            prepare(self.root, "1.0.1", self.fetch)
        self.pack("1.0.1")
        with self.assertRaisesRegex(ValueError, "exactly one"):
            prepare(self.root, None, self.fetch)
        self.fetch.assert_not_called()
