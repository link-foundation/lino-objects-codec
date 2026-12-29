"""Extract one digest-verified download-artifact ZIP of flat, regular files."""

import shutil
import stat
import sys
from pathlib import Path, PureWindowsPath
from zipfile import ZipFile


def extract(raw: Path, destination: Path) -> None:
    downloads = list(raw.iterdir())
    if len(downloads) != 1 or downloads[0].is_symlink() or not downloads[0].is_file():
        raise ValueError("Expected exactly one downloaded archive")
    destination = destination.absolute()
    if any(path.is_symlink() for path in (destination, *destination.parents)):
        raise ValueError("Symlink in artifact destination")
    with ZipFile(downloads[0]) as archive:
        seen = set()
        for member in archive.infolist():
            name = member.orig_filename
            if (
                not name or name in {".", ".."} or name != member.filename
                or "/" in name or "\\" in name or PureWindowsPath(name).drive
                or stat.S_IFMT(member.external_attr >> 16) not in (0, stat.S_IFREG)
                or name.casefold() in seen or (destination / name).exists()
                or (destination / name).is_symlink()
            ):
                raise ValueError(f"Invalid or duplicate artifact file {name!r}")
            seen.add(name.casefold())
        if not seen:
            raise ValueError("Empty artifact")
        destination.mkdir(parents=True, exist_ok=True)
        for member in archive.infolist():
            with archive.open(member) as source, (destination / member.filename).open("xb") as sink:
                shutil.copyfileobj(source, sink)


if __name__ == "__main__":
    extract(Path(sys.argv[1]), Path(sys.argv[2]))
