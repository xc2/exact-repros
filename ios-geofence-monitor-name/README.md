# iOS: the first `addGeofence` crashes the app

Repro for expo/exact#2437. Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs help   # first run links the Exact checkout at .exact/checkout, which package.json points into
bun install
bun exact.mjs ios
xcrun simctl privacy booted grant location-always com.example.repro
xcrun simctl launch --console booted com.example.repro
```

Tap **Add geofence**. On main the app crashes with `Monitor name is not valid`, because `CLMonitor` is opened with the name `com.example.repro.regions`. With the fix from the issue, the app stays up and shows `fences: 1`.

Run it with a plain launch as above: `bun exact.mjs test ios` and `agent ios` answer geofencing themselves and never open the monitor.
