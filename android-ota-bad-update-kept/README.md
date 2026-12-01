# Android: an update whose app.ts throws at load is never rolled back

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`). Make a
signing key and put its public half in `app.json` (`deploy.signing.keys.repro`):

```sh
bun exact.mjs help   # first run links the Exact checkout at .exact/checkout
bun .exact/checkout/scripts/deploy.mjs keygen repro
mkdir -p ../origin && python3 -m http.server 8782 --bind 127.0.0.1 --directory ../origin &
adb reverse tcp:8782 tcp:8782
EXACT_UPDATE_TRUST=production EXACT_UPDATE_GENESIS=1 bun exact.mjs android --release
bun exact.mjs push --origin ../origin
```

The app shows `seq 0` and `hello: ok`. Now break `app.ts` by adding this line after the import, and push it:

```ts
if (Date.now() > 0) throw new Error('repro: app.ts throws at load');
```

(`push` loads the module once while baking; the condition keeps the throw for the device.)

```sh
bun exact.mjs push --origin ../origin
```

Tap **Check for update** (logcat: `exact update: staged seq 2`), then force-stop and launch the app a few times. Every
launch logs `Uncaught Error: repro: app.ts throws at load` followed by `exact update: current`, and the screen stays
on `seq 2` with an empty `hello:`. It never goes back to `seq 0`.

Same steps on iOS (`EXACT_UPDATE_GENESIS=1 bun exact.mjs ios --release`): the third launch is back on `seq 0` with
`refused: bad-bundle`.
