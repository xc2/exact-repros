# Android: in a scroll, a row with opacity below 1 and a picture cuts the text drawn after the picture

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs android
bun exact.mjs agent android "clock settle" "screenshot .exact/shot.png"
```

The app is one scroll holding two copies of a row: a 20 × 20 picture on the left and the time "1:50am" on the right.
The first row has `opacity=0.9`, the second none. On Android the first row's time draws as "1:5"
([screenshot.png](screenshot.png)); the second draws whole. iOS and the web draw both whole.

`bun exact.mjs test android` passes: the text and its layout are right, only the drawing is cut. Without the
`scroll`, without the opacity, or without the picture, the time draws whole. With the picture after the time instead
of before it, the time draws whole and the picture is not drawn.
