---
'lino-objects-codec': patch
---

Ignore Links Notation comments when decoding readable documents, preserving quoted hashes and inline bare references such as `#release`. Quote indented object keys that begin with `#` when encoding.

Update the Links Notation parser dependency to 0.33.0.
