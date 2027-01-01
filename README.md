# exact-repros

Minimal reproductions for [expo/exact](https://github.com/expo/exact) issues, one app per directory.

- [`apollo-subpath-manifest`](apollo-subpath-manifest): expo/exact#2435
- [`ios-geofence-monitor-name`](ios-geofence-monitor-name): expo/exact#2437
- [`android-ota-bad-update-kept`](android-ota-bad-update-kept): Android keeps an update whose app.ts throws at load
- [`ota-activate-native-call`](ota-activate-native-call): deliveryActivate() refuses an update when app.ts calls native.call while loading
- [`ios-drawn-tablist-more`](ios-drawn-tablist-more): iOS puts tabs five and six of a drawn tablist under UIKit's More
- [`android-remote-image-crash`](android-remote-image-crash): Android 14+ release build crashes on the first remote image (Cronet needs ACCESS_NETWORK_STATE)
- [`web-fetch-captured-at-import`](web-fetch-captured-at-import): on the web, fetch kept at import is not callable
- [`column-reverse-scroll`](column-reverse-scroll): iOS and Android can't scroll a column-reverse scroll toward its start
- [`android-field-font`](android-field-font): expo/exact#2684
- [`android-route-gesture-bar`](android-route-gesture-bar): expo/exact#2691
- [`android-drag-clock`](android-drag-clock): Android: `clock +N` after a scroller drag is refused, "the clock cannot go backwards"
- [`android-opacity-row-text`](android-opacity-row-text): Android: in a scroll, a row with opacity below 1 and a picture cuts the text after the picture
- [`agent-date-time-zone`](agent-date-time-zone): Android and web: under the agent, `Date` in a data module keeps the device's time zone, not the session's UTC
- [`two-finger-pointer`](two-finger-pointer): a second touch is not its own pointer: iOS repeats the id, Android cancels the first, the web drops it
- [`ios-fixed-under-scroll`](ios-fixed-under-scroll): iOS: in a route, a fixed overlay after a scroll is drawn and hit under the scroll's content
- [`web-map-inset`](web-map-inset): web: an `exact-map` with `position="absolute" inset=0` is 0 high
- [`warning-cap-hidden`](warning-cap-hidden): text builds and `.exact/warnings-<host>.txt` drop warnings past the first 20 without saying so
- [`android-deep-regions`](android-deep-regions): Android: launching on a branch about 22 deep in an `if` / `else if` chain overflows the `exact` thread's stack (expo/exact#3314)
- [`stdout-pipe-truncated`](stdout-pipe-truncated): `contract build --json` is cut off when stdout is a pipe (expo/exact#3315)
- [`web-empty-path-parameter`](web-empty-path-parameter): a route with an empty path parameter is refused silently, and `test` doesn't say so (expo/exact#2783)
- [`nested-fixed`](nested-fixed): Exact 2 on iOS and Android: dismissing a hint before opening two fixed layers leaves the inner one at 0 × 0
- [`exact3-search-hint-swap`](exact3-search-hint-swap): iOS: a system search hint stays low after a hint with tall marks

Each app finds Exact at `../../exact` (a checkout of expo/exact next to this repo) unless `EXACT` names another checkout.
