## Predictions (Task 1)

| Label | Output |
|---|---|
| C1 | `1` |
| C2 | `2` |
| C3 | `1` |
| C4 | `true` |
| C5 | `false` |

The callback labels appear in this order: `D1`, `D2`, `D3`, `D4`, `D5` (`D5` runs after the 1000 ms timer).

`other()` starts at 1 because it has its own closed-over counter, while `nextId()` keeps incrementing the separate counter held by `makeCounter()`.

## Hoisting

Calling a `const` arrow function such as `isPass` before its declaration throws `Uncaught ReferenceError: Cannot access 'isPass' before initialization` because the binding is in the temporal dead zone until its declaration is evaluated. A function declaration is initialized during the scope's setup, so it can be called before the point where it appears in the source.
