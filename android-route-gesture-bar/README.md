# Android: a route with `navigationBar="none"` isn't cleared of the bottom bar

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs help      # first run links the Exact checkout at .exact/checkout
bun exact.mjs android
```

The app is two routes of one stack, each with `navigationBar="none"` and `position="absolute" inset=0`,
padding only its top with `var(--exact-safe-area-inset-top)`. Each fills its route with a column and pins a
button to the bottom as the column's last child, with no bottom margin.

On Android the button is drawn under the gesture/navigation bar: its bottom reaches the screen's bottom edge,
behind the bar. On iOS (`bun exact.mjs ios`) the same button ends above the home indicator, where the route's
bottom clearance leaves it.

A route that pads itself with `padding-bottom="var(--exact-safe-area-inset-bottom)"` ends above the bar on both,
so the inset value is correct on Android; only the automatic route clearance is missing on its bottom edge.
