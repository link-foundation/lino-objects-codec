---
'lino-objects-codec': minor
---

Add `undefinedValues: 'json'` to `encode` and `encodeLine`: an `undefined` object property is omitted and an `undefined` array element (or hole) is written as `null`, the same shape `JSON.stringify` gives, without copying the input first. The default (`'preserve'`) keeps writing `undefined`. Any other setting throws a `RangeError`. The accepted settings are exported as `UNDEFINED_VALUES`.
