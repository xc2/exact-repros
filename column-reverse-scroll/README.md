# iOS and Android: a column-reverse scroll opens at its end but won't scroll toward its start

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs help   # first run links the Exact checkout at .exact/checkout
bun exact.mjs ios    # or: bun exact.mjs android
```

The app is one `scroll display="flex" flex-direction="column-reverse"` of 40 rows, "message 1 (newest)" first, so
it sits at the bottom. It opens showing message 1 at the bottom, as it should. Drag down to see older messages:
nothing moves. Drag up: the rows scroll off the top and leave blank space below message 1.

On the web (`bun exact.mjs agent web`) it behaves like CSS: it opens at message 1, a drag down shows the older
messages, and a drag up comes back to message 1 and stops.
