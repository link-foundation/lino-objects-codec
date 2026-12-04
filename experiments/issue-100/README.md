# Issue #100 experiments

`reproduce-engine-strict.sh` installs the published `lino-objects-codec@1.2.0`
and a tarball packed from this checkout with `npm install --engine-strict` on
each Node.js given, then runs `js/scripts/consumer-smoke.mjs` against the
packed tarball.

```bash
export PATH=$PWD/node_modules/.bin:/path/to/node-v26.14.0/bin:$PATH  # devEngines toolchain
experiments/issue-100/reproduce-engine-strict.sh \
  /path/to/node-v22.0.0/bin /path/to/node-v24.0.0/bin /path/to/node-v26.14.0/bin
```

Result on 2026-12-04 (each line uses the npm bundled with that Node.js):

```text
== Node.js v22.0.0, npm 10.5.1
published 1.2.0: EBADENGINE
lino-objects-codec 1.2.0 (engines.node >=22.0.0) works on Node.js v22.0.0
== Node.js v24.0.0, npm 11.3.0
published 1.2.0: EBADENGINE
lino-objects-codec 1.2.0 (engines.node >=22.0.0) works on Node.js v24.0.0
== Node.js v26.14.0, npm 11.21.3
published 1.2.0: EBADENGINE
lino-objects-codec 1.2.0 (engines.node >=22.0.0) works on Node.js v26.14.0
```

The published 1.2.0 fails even on Node.js 26 because it also requires npm
12.2.3, which no Node.js release bundles. CI runs the same packed-tarball
check in the `consumer-install` job of `.github/workflows/js.yml`.
