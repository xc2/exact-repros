# Android 14+: the first remote image crashes a release build

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs help   # first run links the Exact checkout at .exact/checkout
EXACT_UPDATE_TRUST=production bun exact.mjs android --release
```

Tap **Load image** on an Android 14 or later device. The app dies on the `CronetInit` thread:

```
FATAL EXCEPTION: CronetInit
java.lang.SecurityException: ConnectivityService: Neither user … nor current process has android.permission.ACCESS_NETWORK_STATE.
```

A development build (`bun exact.mjs android`) does not crash: it links Media3, whose manifest adds
`ACCESS_NETWORK_STATE`. Adding `"host": { "android": { "permissions": ["android.permission.ACCESS_NETWORK_STATE"] } }`
to `app.json` makes the release build work.
