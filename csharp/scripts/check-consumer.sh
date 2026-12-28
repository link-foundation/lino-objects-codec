#!/usr/bin/env bash
# Run outside the checkout with an empty package cache and an exact version.
set -euo pipefail
version=${1:?Expected a NuGet version}
source=${2:-}
consumer=$(mktemp -d)
trap 'rm -rf "$consumer"' EXIT
export NUGET_PACKAGES="$consumer/packages"
cp csharp/global.json "$consumer/"
cd "$consumer"
dotnet new console --no-restore
dotnet add package Lino.Objects.Codec --version "[$version]" --no-restore
if [[ -n "$source" ]]; then
  # Prefer the PR artifact even when its version also exists on nuget.org.
  cat >NuGet.Config <<XML
<configuration>
  <packageSources>
    <clear />
    <add key="local" value="$source" />
    <add key="public" value="https://api.nuget.org/v3/index.json" />
  </packageSources>
  <packageSourceMapping>
    <packageSource key="local"><package pattern="Lino.Objects.Codec" /></packageSource>
    <packageSource key="public"><package pattern="*" /></packageSource>
  </packageSourceMapping>
</configuration>
XML
  dotnet restore --no-http-cache --configfile NuGet.Config
  cmp "$source/Lino.Objects.Codec.$version.nupkg" "$NUGET_PACKAGES/lino.objects.codec/$version/lino.objects.codec.$version.nupkg"
else
  dotnet restore --no-http-cache --source https://api.nuget.org/v3/index.json
fi
cat >Program.cs <<'CS'
using Lino.Objects.Codec;

const string value = "NuGet consumer";
if (!Equals(Codec.Decode(Codec.Encode(value)), value))
    throw new Exception("Codec round trip failed");
CS
dotnet run --no-restore
echo "Consumer round trip passed for Lino.Objects.Codec $version"
