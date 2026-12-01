# Web: `fetch` captured while the data module loads is not callable

`capture.ts` does what many libraries do: it keeps a reference to `globalThis.fetch` when it is imported.

```sh
bun exact.mjs help   # first run links the Exact checkout at .exact/checkout
bun exact.mjs web-build --out dist && bun exact.mjs serve dist
```

Open the page. On the web it shows:

```
typeof fetch at import: object
typeof fetch in source: function
fetch bound at import: error: TypeError: … is not a function
fetch in source: 200
```

The same app on iOS (`bun exact.mjs ios`, also `--release`) and Android (`bun exact.mjs android`) shows `function`
twice and `200` twice.
