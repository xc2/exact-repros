# Exact 2: a nested fixed box gets a 0 × 0 frame after removing a sibling

Use an [Exact 2 checkout](https://github.com/expo/exact/tree/4ccb427261c5b7d47016b73bfcac8343133ec081) (`exact2-release`), not `main`. From this directory:

```sh
export EXACT=/path/to/exact2
bun exact.mjs test web
bun exact.mjs test ios
bun exact.mjs android && bun exact.mjs test android
```

Open → Next → Pick works. Relaunch, tap Dismiss hint, then Open → Next. On iOS and Android the blue outer layer stays visible. The green inner layer and its Pick button are in the tree, both with a 0 × 0 frame. Both paths work on the web.

To see the frames, run `bun exact.mjs agent ios 'tap dismiss' 'tap open' 'tap next' 'layout outer' 'layout inner' 'layout pick'` (or replace `ios` with `android` or `web`). Omit `'tap dismiss'` for the control.
