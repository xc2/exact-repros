# iOS: in a route, a `position="fixed"` overlay after a `scroll` is drawn and hit under the scroll's content

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs test ios
bun exact.mjs android && bun exact.mjs test android
bun exact.mjs test web
```

One route. Its column holds a button, a `scroll` of 20 rows, and, once the button is pressed, a
`position="fixed" inset=0 z-index=2` overlay (a dim layer with a white 400-high panel holding a Close button).
The test opens the overlay and taps Close.

Exact 112be17f3, iPhone 16 Pro simulator (iOS 26.5), Android 16 emulator, Chromium:

| | result |
|---|---|
| iOS | fails: `tap #49 at (201.0, 441.17): node #15 covers its middle` (#15 is a row). The screenshot shows the dim layer over the button above the scroll, and the rows drawn over the dim layer and the white panel. |
| Android | passes |
| web | passes |
| iOS, `position="absolute"` instead of `fixed` | passes |
| iOS, the same column without `routes` (no `navigationKey`) | passes |
| iOS, with `navigationScroll` on the column, or in a pushed second route | fails the same way |

Reported as expo/exact#3084.
