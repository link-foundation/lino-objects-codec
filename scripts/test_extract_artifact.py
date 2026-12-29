import stat
import tempfile
import unittest
from pathlib import Path
from zipfile import ZipFile, ZipInfo

from extract_artifact import extract


class Downloads(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.raw = Path(temp.name) / "raw"
        self.raw.mkdir()
        self.out = self.raw.parent / "out"

    def archive(self, *members):
        with ZipFile(self.raw / "artifact.zip", "w") as archive:
            for member in members:
                archive.writestr(member, b"report")

    def test_flat_reports_and_packages(self):
        names = ["coverage.xml", "package.whl", "package.tar.gz", "package.nupkg"]
        self.archive(*names)
        extract(self.raw, self.out)
        for name in names:
            self.assertEqual((self.out / name).read_bytes(), b"report")
        with self.assertRaises(ValueError):
            extract(self.raw, self.out)

    def test_validate_every_path_before_extracting(self):
        link = ZipInfo("link")
        link.external_attr = (stat.S_IFLNK | 0o777) << 16
        for bad in ["../escape", "/abs", r"C:\file", "nested/file", "REPORT", link]:
            with self.subTest(bad=bad):
                self.archive("report", bad)
                with self.assertRaises(ValueError):
                    extract(self.raw, self.out)
                self.assertFalse(self.out.exists())

    def test_empty_or_ambiguous_input(self):
        with self.assertRaises(ValueError):
            extract(self.raw, self.out)
        self.archive()
        with self.assertRaises(ValueError):
            extract(self.raw, self.out)
        self.archive("file")
        self.out.symlink_to(self.raw)
        with self.assertRaises(ValueError):
            extract(self.raw, self.out)
        (self.raw / "extra").touch()
        with self.assertRaises(ValueError):
            extract(self.raw, self.raw.parent / "new")
