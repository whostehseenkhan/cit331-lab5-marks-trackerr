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

## Bug log (Task 7)

| # | Symptom (what I saw) | Cause | Fix |
|---|---|---|---|
| 1 | `double` did not produce the doubled value. | The expression was inside a block without a `return`. | Return `n * 2` directly. |
| 2 | Numbers such as `10` and `9` appeared in the wrong order. | The default sort compares values as strings. | Supply a numeric comparator, `(a, b) => a - b`. |
| 3 | A score of exactly 50% was marked as failing. | The pass check used `>` instead of `>=`. | Include the threshold with `percentage >= 50`. |
| 4 | `total` produced an undefined/invalid result after the final item. | The loop continued one position beyond the last array index. | Use `i < numbers.length` as the loop condition. |
| 5 | The average failed on an empty list or could not sum from zero. | The empty case was not handled and `reduce` had no initial value. | Return `0` for an empty array and use `0` as the reducer's initial value. |
| 6 | The requested ID was not removed reliably. | The filter predicate assigned an ID instead of comparing it. | Keep items whose IDs differ with `item.id !== id`. |
| 7 | `cheapNames` returned no useful list of names. | `forEach` does not return a transformed array. | Filter cheap items and map them to `item.name`. |
| 8 | Updating marks also changed the original record. | The code reused and mutated the original object. | Return a new object with spread and the updated `obtained` value. |
| 9 | Invalid JSON stopped the function with an exception. | `JSON.parse` was called without handling parse errors. | Catch the parse error and return an empty array. |
| 10 | A code like `CIT3315` was accepted. | The regular expression matched a valid code prefix only. | Anchor the pattern with `^` and `$` so the full string must match. |
