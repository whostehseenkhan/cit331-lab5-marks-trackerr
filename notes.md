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

## this

`read` should be a short method instead of an arrow function because a method gets `this` from the object calling it, while an arrow function captures `this` from its surrounding scope.

## Objects and JSON (Task 2)

1. `copy` in G2 is a new shallow object made with spread, so changing its `obtained` property does not change `record`. In G3, `same` references the exact same object as `record`, so changing `same.obtained` also changes the original.
2. F2 is `undefined` because the arrow function inherits `this` from its surrounding scope instead of using `broken` as `this`. Define `read` as a method (`read() { return this.label; }`) to read the object's `label`.
3. `??` is better when values such as `0`, `false`, or an empty string should be kept, since it uses the fallback only for `null` or `undefined`. `||` uses the fallback for any falsy value.
4. `JSON.parse` produces a `SyntaxError` for the invalid JSON text with single-quoted property names.
5. `JSON.stringify` converts an object into a text string that `localStorage` can store. After reading that string back, `JSON.parse` converts it into a JavaScript value again.

## Sorting

`visibleRecords()` sorts a `[...records]` copy so changing the display order never mutates the original records array.

## Validation

The `^` and `$` anchors require the entire course string to match the code pattern, rejecting extra characters before or after a valid code such as `123CIT331` or `CIT3315`.
