# A route with an empty path parameter is refused silently, and `test` doesn't say so

Clone [expo/exact](https://github.com/expo/exact) next to this repo (or set `EXACT=<path to the checkout>`), then:

```sh
bun exact.mjs test web   # 1 passed, 1 failed
```

`openEmpty` pushes `path("item", id)` with `id` empty. Exact refuses it (`Trap(PathParameter)`), which is expected,
but nothing says so: the dev build's console stays empty, and `test web` only reports that the next `expect` failed
(`expected testId "item" present, it was absent`). The trap shows up only in `agent web … logs`, and it doesn't name
the route or the parameter.

Added to expo/exact#2783 (point 2).
