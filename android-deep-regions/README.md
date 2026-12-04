# Android: launching on a branch about 22 deep in an `if` / `else if` chain overflows the `exact` thread's stack

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs android
bun exact.mjs test android   # the app exited (exit code 70)
bun exact.mjs test web       # 2 passed
```

`app.contract` is one `if` / `else if` chain of 30 branches, and the app launches on the last one (`state screen = 30`).
On Android the process dies about 1 s after launch with SIGSEGV on the `exact` thread; the tombstone repeats
`RegionInst::update → realize_child → realize → RegionInst::switch` under `Tree::create` and `Runner::boot_inner`.

- `state screen = 21` launches; 22 or more crashes.
- Launching on screen 1 and then tapping "Last" (screen 30) works.
- Giving the Android owner thread an 8 MiB stack, as the Apple owner thread has, makes both tests pass.

Reported as expo/exact#3314.
