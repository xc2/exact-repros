# `contract build --json` is cut off when stdout is a pipe

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs contract build app.contract --json > out.json; wc -c < out.json   # 1244476
bun exact.mjs contract build app.contract --json | wc -c                        # 131072
bun exact.mjs contract build app.contract --json | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>JSON.parse(s))'
# SyntaxError: Unterminated string in JSON at position …
```

`app.contract` is the `exact new` app with 3,000 image-only buttons added at the end, each a
`lower-button-unlabelled` warning, so the JSON is about 1.2 MB. Every run exits 0.

Exact ef394cd60, macOS, bun 1.4.5:

| stdout | bytes |
|---|---|
| file | 1,244,476 (3,000 diagnostics, valid JSON) |
| `\| wc -c` | 131,072 (one run 196,608) |
| Node `spawnSync` | 65,536 |
