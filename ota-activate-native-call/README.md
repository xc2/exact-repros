# deliveryActivate() refuses an update whose app.ts changed and calls native.call while loading

The app has its own native module (`modules/apple`, `modules/android`, one op `hello`), and a resource that calls it
from `app.ts`. Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the
checkout>`). Make a signing key and put its public half in `app.json` (`deploy.signing.keys.repro`):

```sh
bun exact.mjs help   # first run links the Exact checkout at .exact/checkout
bun .exact/checkout/scripts/deploy.mjs keygen repro
mkdir -p ../origin && python3 -m http.server 8781 --bind 127.0.0.1 --directory ../origin &
EXACT_UPDATE_GENESIS=1 bun exact.mjs ios --release
bun exact.mjs push --origin ../origin
```

The app shows `build 1`, `seq 0` and `native: {"hello":"from native"}`.

1. Change `"build 1"` to `"build 2"` in `app.contract` and `bun exact.mjs push --origin ../origin`. Tap **Check for
   update**, then **Apply update**: the screen switches to `build 2` / `seq 2` in place. Works.
2. Change it to `"build 3"`, and in `app.ts` change `text: JSON.stringify(...)` to `text: 'v3 ' + JSON.stringify(...)`.
   Push, Check, Apply: nothing changes, and the log says
   `activate seq=3 refused: boot: Runner(Data { resource: "hello", error: Unavailable("NotSupportedError: no app native module is installed for native.call") })`.
   `exactDelivery().refusedReason` stays empty. Kill and relaunch: the app runs `build 3` / `seq 3` and the native
   call works (`native: v3 {"hello":"from native"}`).

Android behaves the same (`adb reverse tcp:8781 tcp:8781`,
`EXACT_UPDATE_TRUST=production EXACT_UPDATE_GENESIS=1 bun exact.mjs android --release`; logcat
`exact update: activate: Runner(Data { … no app native module is installed for native.call … })`).
