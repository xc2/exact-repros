# A second touch is not its own pointer: iOS doubles the id, Android cancels the first, the web drops it

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs ios                # then, on the simulator:
bun exact.mjs agent ios --touch platform "tap pads fingers 2" "tap wide fingers 2" state
bun exact.mjs android            # then hold one finger on each pad on the device
```

Two pads side by side (`left`, `right`) and one wide pad below. Each pad logs its own `pointerdown`, `pointerup` and
`pointercancel` with the event's `pointerId`, and the screen shows the log and whether both pads are held.

Exact 257c73e9e, one finger on each of the two pads, held about 2 s; then two fingers on the wide pad:

| | one finger on each pad | two fingers on the wide pad |
|---|---|---|
| iOS 26.5 simulator | `down:left#2 down:right#2 up:right#2 up:left#2`: both held, the same `pointerId` | `down:wide#2 up:wide#2` |
| Android 17 emulator | `down:left#2 cancel:left#2`: the right pad hears nothing | `down:wide#2 cancel:wide#2` |
| web (Chromium, touch) | `down:left#2 up:left#2`: the browser fires `pointerdown` #3 on the right pad, the app hears nothing | `down:wide#2 up:wide#2` |

iOS was driven with `axe gesture two-finger-hold --hold 2.5` and with the agent's `tap pads fingers 2`; Android with
two `ABS_MT_SLOT` contacts through `sendevent` on the emulator's touch screen; the web with two
`Input.dispatchTouchEvent` touch points in Playwright's Chromium. One finger on either pad logs its own down and up on
every host.
