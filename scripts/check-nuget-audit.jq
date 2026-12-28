# A clean --vulnerable report lists each project by path and omits frameworks.
.version == 1 and
(.parameters | contains("--vulnerable") and contains("--include-transitive")) and
(.sources | type == "array" and length > 0) and
((.logs // []) | length == 0) and
(.projects | type == "array" and length > 0 and all(.[];
  (.path | type == "string" and length > 0) and
  ((.frameworks // []) | type == "array" and all(.[];
    ((.topLevelPackages // []) + (.transitivePackages // [])) |
      type == "array" and length > 0 and all(.[]; .vulnerabilities == [])
  ))
))
