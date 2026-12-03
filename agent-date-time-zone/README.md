# Android and web: under the agent, `Date` in a data module keeps the device's time zone, not the session's UTC

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs test ios
bun exact.mjs android && bun exact.mjs test android
bun exact.mjs test web
```

The data module reads one fixed instant, `new Date(1754762011000)` (2025-08-09T17:53:31Z), with `getHours()`,
`getDate()`, `getTimezoneOffset()` and `Intl.DateTimeFormat().resolvedOptions().timeZone`. The view shows those
next to `exactTime()`'s `timeZone` and `utcOffset`.

`docs/reference.md` says an agent session uses `timeZone: "UTC"` on every host. Run on a Mac and simulators set to
Asia/Taipei (+08:00), Exact dcb8c641e:

| | `exactTime` zone | `getHours` | `getDate` | `getTimezoneOffset` | `Intl` zone |
|---|---|---|---|---|---|
| iOS, agent | UTC | 17 | 9 | 0 | GMT |
| Android, agent | UTC | 1 | 10 | -480 | Asia/Taipei |
| web, agent | UTC | 1 | 10 | -480 | Asia/Taipei |
| iOS, Android, web, normal launch | Asia/Taipei | 1 | 10 | -480 | Asia/Taipei |

`test ios` passes all three tests. `test web` fails all three: `Date` keeps the machine's zone even with
`time-zone "America/Los_Angeles"`. `test android` fails the two UTC tests and passes the Los Angeles one. With
`bun exact.mjs agent android --time-zone <zone> tree`, `Europe/London` (18, 9) and `Asia/Tokyo` (2, 10) are
followed, while `Etc/UTC` gives 1, 10 like `UTC`. On Android the `Intl` zone stays Asia/Taipei for every zone.

Reported as expo/exact#2981.
