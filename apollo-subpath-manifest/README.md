# Apollo Client 3 refused at `@apollo/client/core/package.json`

Repro for expo/exact#2435. Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun install
bun exact.mjs test web
```

On main the build stops with `not an npm package name and version ("@apollo/client/core", "")`. With the fix from the issue, the one test passes.

`symbol-observable/` replaces Apollo's `symbol-observable` dependency (see `overrides` in `package.json`). The original falls back to `Function('return this')()`, which Exact does not run in a data module. That is unrelated to the bug; the override is only there so the app runs once it builds.
