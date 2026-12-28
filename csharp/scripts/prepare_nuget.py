"""Validate the one release artifact before requesting a NuGet credential."""

import os
import re
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.error import HTTPError
from urllib.request import urlopen
from zipfile import ZipFile

PACKAGE = "Lino.Objects.Codec"


def prepare(root, expected_version, fetch=urlopen):
    project = ET.parse(root / f"src/{PACKAGE}/{PACKAGE}.csproj")
    version = project.findtext(".//Version")
    if project.findtext(".//PackageId") != PACKAGE or not re.fullmatch(
        r"[0-9]+\.[0-9]+\.[0-9]+", version or ""
    ):
        raise ValueError("Unexpected NuGet package ID or version")
    if expected_version is not None and version != expected_version:
        raise ValueError("Project does not match the manual release version")

    artifact = root / f"artifacts/{PACKAGE}.{version}.nupkg"
    if list(artifact.parent.glob("*.nupkg")) != [artifact]:
        raise ValueError(f"Expected exactly one package, {artifact}")
    with ZipFile(artifact) as package:
        manifest = ET.fromstring(package.read(f"{PACKAGE}.nuspec"))
        if (manifest.findtext("{*}metadata/{*}id") != PACKAGE
                or manifest.findtext("{*}metadata/{*}version") != version):
            raise ValueError("Package metadata does not match the project")

    name = PACKAGE.lower()
    url = f"https://api.nuget.org/v3-flatcontainer/{name}/{version}/{name}.nuspec"
    try:
        with fetch(url, timeout=30) as response:
            if response.status != 200:
                raise ValueError(f"Unexpected NuGet status {response.status}")
    except HTTPError as error:
        error.close()
        if error.code != 404:
            raise
        if version == "0.3.1":
            raise ValueError("Refusing to republish 0.3.1") from error
        return version, True
    print(f"{PACKAGE} {version} already published. Skipping login and upload.")
    return version, False


if __name__ == "__main__":
    version, publish = prepare(Path("csharp"), os.getenv("EXPECTED_VERSION"))
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as output:
        print(f"version={version}", file=output)
        print(f"publish={str(publish).lower()}", file=output)
