# Text builds drop warnings past the first 20 without saying so

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs contract build app.contract --json   # 22 warnings
bun exact.mjs contract build app.contract          # 20, no analyze-read-after-assign
bun exact.mjs agent web tree                       # "compiler: 20 warnings; .exact/warnings-web.txt lists them all"
cat .exact/warnings-web.txt                        # 20 lines
```

`app.contract` has one `analyze-read-after-assign` (line 7: `show` reads `count`, which `step` assigns before
calling it) and 21 image-only buttons, each a `lower-button-unlabelled`, which ranks ahead of it.

Exact 973238f89 (also 031614a3b):

| | warnings |
|---|---|
| `contract build --json` | 21 `lower-button-unlabelled` + 1 `analyze-read-after-assign` |
| `contract build` | 20 `lower-button-unlabelled`, nothing says more exist |
| `agent web` / `.exact/warnings-web.txt` | 20 lines; the build says the file "lists them all" |

With 19 buttons instead of 21, the text build and the file both include `analyze-read-after-assign`.
