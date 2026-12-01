# iOS: a drawn tab bar of six tabs still puts the fifth and sixth under UIKit's "More"

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs help   # first run links the Exact checkout at .exact/checkout
bun exact.mjs ios
```

The app draws its own bar (`row role="tablist" appearance="none"`, as in `docs/recipes/tabs.md`) over six `tab`
routes. Tap **one** to **four**: each shows its page. Tap **six**: the page has a back button, and it leads to UIKit's
"More" list (five, six, Edit), though no UIKit tab bar is on screen. **five** does the same. On the web
all six open directly.
