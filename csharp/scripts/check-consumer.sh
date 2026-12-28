#!/usr/bin/env bash
# Run outside the checkout with an empty package cache and an exact version.
set -euo pipefail
version=${1:?Expected a NuGet version}
source=${2:-}
consumer=$(mktemp -d)
trap 'rm -rf "$consumer"' EXIT
export NUGET_PACKAGES="$consumer/packages"
export NUGET_HTTP_CACHE_PATH="$consumer/http-cache"
cp csharp/global.json "$consumer/"
cd "$consumer"
dotnet new console --no-restore
feed=(--source https://api.nuget.org/v3/index.json)
if [[ -n "$source" ]]; then
  # Prefer the PR artifact even when its version also exists on nuget.org.
  feed=()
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
fi
# The implicit restore checks compatibility before adding the reference.
dotnet add package Lino.Objects.Codec --version "[$version]" "${feed[@]}"
installed="$NUGET_PACKAGES/lino.objects.codec/$version/lino.objects.codec.$version.nupkg"
if [[ ! -s "$installed" ]]; then
  echo "Missing expected NuGet archive $installed" >&2
  exit 1
fi
if [[ -n "$source" ]]; then
  cmp "$source/Lino.Objects.Codec.$version.nupkg" "$installed"
fi
cat >Program.cs <<'CS'
using Lino.Objects.Codec;

const string value = "NuGet consumer";
if (!Equals(Codec.Decode(Codec.Encode(value)), value))
    throw new Exception("Codec round trip failed");
CS
dotnet run --no-restore
echo "Consumer round trip passed for Lino.Objects.Codec $version"
