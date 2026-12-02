# Android: a scroller drag under the agent moves the host clock, but the driver's clock stays behind

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs android
bun exact.mjs test android
```

The app is one scroller of 60 rows. The first test drags it and then moves the clock by 100 ms; it fails with
`clock: the clock cannot go backwards (250 → 100)`. The second test settles the clock between drags and passes.

Reported as expo/exact#2857.
