# Exact 3 rejects a local `top` when the bundle uses `local/shelf`

Run from this directory with Exact built from [6327d68faa](https://github.com/expo/exact/commit/6327d68faa509deac45bb103e89a009297d445f3) and its TypeScript tools (esbuild 0.28.2, tsc 7.0.2). No device or native implementation is needed.

```sh
exact test app.test.contract
```

`shelfHeight(6.8)` should return `7` without calling `measure()`. Instead, compilation stops before the assertion:

```text
JS admission refused `top` in app at app.ts:4:3 (bundle line 25): foreign host or nondeterministic global
```

Make each change separately in `app.ts` and rerun the test:

- Rename `top` to `edge` throughout. The test passes with the call still in place.
- Replace `measure()` with `0`, leaving the import and `top` alone. The test passes.
- Rename `top` to `window` throughout. The same error names `window`. Replacing `measure()` with `0` then makes it pass.

`contract build app.contract -o out.plan` gives the same results with the matching `exact-ts-build` in `$EXACT_TS_TOOLS_DIR/bin`. On successful builds, `app.bundle.mjs` shows which calls and names survived bundling.
