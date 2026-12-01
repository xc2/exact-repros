# exact-repros

Minimal reproductions for [expo/exact](https://github.com/expo/exact) issues, one app per directory.

- [`apollo-subpath-manifest`](apollo-subpath-manifest): expo/exact#2435
- [`ios-geofence-monitor-name`](ios-geofence-monitor-name): expo/exact#2437
- [`android-ota-bad-update-kept`](android-ota-bad-update-kept): Android keeps an update whose app.ts throws at load
- [`ota-activate-native-call`](ota-activate-native-call): deliveryActivate() refuses an update when app.ts calls native.call while loading

Each app finds Exact at `../../exact` (a checkout of expo/exact next to this repo) unless `EXACT` names another checkout.
