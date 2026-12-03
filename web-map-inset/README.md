# Web: an `exact-map` with `position="absolute" inset=0` is 0 high

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun install
bun exact.mjs web          # open the printed URL
bun exact.mjs ios --run    # for comparison
```

A column 300 high with `position="relative"` holds an `exact-map` with `position="absolute" inset=0`.
The map should fill the column.

Exact 2226a9d2b:

| | result |
|---|---|
| web (Chromium 156) | the `exact-map` element is 1544 × 0, no tiles; the column's pink background shows ([screenshot-web.png](screenshot-web.png)) |
| web, after `el.style.position = ''` in devtools | 1544 × 300, 14 tiles |
| iOS 26.5 simulator | the map fills the column |

`packages/maps/web/index.js` sets `element.style.position ||= 'relative'` on the host element. The contract's
`position: absolute; inset: 0` reaches the element as a class (`.c4`), so the inline `relative` wins.
