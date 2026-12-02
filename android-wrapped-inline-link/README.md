# android-wrapped-inline-link

Android driver: `tap` on a pressable `text` run inside a `p` that wraps onto two lines fails with "view 4 is covered or not hit at its projected center". A finger tap on the run's text works.

Run in an `exact new wraplink --with android` app with these three files:

- `bun exact.mjs test web`: ok
- `bun exact.mjs test android`: `line 3: view 4 is covered or not hit at its projected center`

Tested on expo/exact 271d943fe, Android 16 (API 36) emulator, sdk_gphone64_arm64.

Filed as https://github.com/expo/exact/issues/2712
