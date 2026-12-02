# Android: an input or textarea ignores an app font

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs help      # first run links the Exact checkout at .exact/checkout
bun exact.mjs android
```

The app declares one font, `font "Lilt" = "assets/ExcitingLilt-Bold.ttf"`, and shows the same value three times
with `font-family="Lilt"`: in a `text`, an `input` and a `textarea`.

On Android the `text` is set in Lilt, but the `input` and the `textarea` show the device's default face (Roboto).

On the web (`bun exact.mjs agent web`) and on iOS all three are set in Lilt.

`assets/ExcitingLilt-Bold.ttf` is copied from Exact's `apps/expose/assets`, MIT licensed
(`assets/LICENSE-ExcitingLilt.txt`).
