---
bump: patch
---

### Fixed

- Ignore Links Notation comments when decoding readable documents, preserving quoted hashes and inline bare references such as `#release`. Quote indented object keys that begin with `#` when encoding.

### Changed

- Update the Links Notation parser dependency to 0.33.0.

### Security

- Update `serde_json` to 1.0.157 to resolve deserialization advisories.
