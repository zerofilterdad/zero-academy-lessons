# Read stack traces and debug like a pro

When a stream helper or analytics script crashes ten minutes before going live, panic-editing random lines only makes the problem worse. Stack traces are not angry walls of text; they are exact maps pointing to the line that broke and the reason it broke. In this final capstone, you will learn how to read Python tracebacks and JavaScript stack traces, recognize the six most common error types, and repair three buggy creator scripts.

## Read Python bottom-up and JavaScript top-down

The single most important difference between Python and JavaScript error reports is **reading direction**:

- **Python traceback**: starts with `Traceback (most recent call last):`. Always **read bottom-up**. The error type, error message, and exact crashing line sit at the **bottom**.
- **JavaScript stack trace**: always **read top-down**. The error type, message, and exact crashing frame sit at the **top**, with caller functions listed below.

![Side-by-side comparison showing a Python traceback read bottom-up and a JavaScript stack trace read top-down](media/traceback-direction.svg)

In both languages, look for three facts before touching any code:

1. The **error type** (for example `KeyError` or `TypeError`).
2. The **error message** (for example `'tag'` or `Cannot read properties of undefined`).
3. The **first frame inside your own code** (file name and line number).

## Recognize the six most common error types

Almost every day-to-day creator script bug comes from one of these six error types:

- **`SyntaxError`** (Python and JavaScript, parse time before code runs): violates language grammar, such as a missing `:` after `def` in Python or an unmatched `}` in JavaScript.
- **`TypeError`** (Python and JavaScript, runtime): an operation was applied to the wrong type, such as `"10" + 5` in Python or `undefined.trim()` in JavaScript.
- **`NameError`** in Python / **`ReferenceError`** in JavaScript (runtime): a variable name was misspelled or used outside its scope, such as typing `cleaned_msges` instead of `cleaned_messages`.
- **`KeyError`** (Python, runtime): a dictionary key does not exist, such as `event["tag"]` when `"tag"` is optional. Fix it with `event.get("tag", "general")`.
- **`ValueError`** (Python, runtime): right type, invalid value, such as `int("")` or `int("N/A")` on a blank CSV cell.
- **`ZeroDivisionError`** (Python, runtime): dividing or taking modulo by `0`. Note a crucial difference in JavaScript: `10 / 0` does **not** crash in JavaScript; it silently returns `Infinity` or `NaN`, creating a **silent bug** instead of a crash.

## Use the four-step binary-search debugging loop

When a bug is not obvious from the error line alone, follow this repeatable four-step loop instead of guessing:

1. **Reproduce deterministically**: find the smallest input that triggers the crash every time.
2. **Read the stack trace first**: note the error type, message, and line number in your code.
3. **Bisect (binary search)**: check the data halfway through your pipeline (`input -> parse -> transform -> format -> output`). If the midpoint value is already wrong, the bug is in the first half; if it is right, the bug is in the second half. Each check cuts the search space in half.
4. **Add a regression test**: save the crashing input as a test case so the bug can never sneak back in.

![Diagram of the 4-step debugging loop and bisecting a 5-stage pipeline at the midpoint to cut the search space in half](media/binary-search-debug.svg)

## Inspect a realistic multi-bug script

Real scripts often hide two or three small defects behind the first crash. For example, a stream summary helper might fail on test 1 with `KeyError: 'tag'`. After you replace `ev["tag"]` with `ev.get("tag", "general")`, test 2 runs farther and reveals `ValueError: invalid literal for int() with base 10: ''`. After you guard `int(...)`, test 3 reveals `ZeroDivisionError` on an empty list `[]`.

That progression is normal and healthy. Each passing test removes one layer until every edge case is covered.

## Try it: debug and fix three broken creator tools

Scroll down to **Code challenges**. Each starter already has code written, but each one contains **three realistic bugs**. Press **Run tests** first to read the traceback, then fix all bugs in each challenge:

1. **Fix stream summary (`summarize_stream`)**: repair the `KeyError` on optional `"tag"`, the `ValueError` on blank or non-numeric `"duration"`, and the `ZeroDivisionError` on an empty events list.
2. **Fix chat batch cleaner (`clean_chat_batch`)**: repair the `TypeError` on missing or `None` text, the `NameError` variable typo, and the truncation bug.
3. **Fix clip score report (`top_clip_report`)**: repair the `TypeError` from string views, the `ZeroDivisionError` on an empty list, and the backwards sort order.

## Common mistakes

- **Skipping the Run tests step before editing.** Always run the failing code first so the traceback tells you the exact line and exception.
- **Swallowing every error with a bare `except:`.** Catch only specific expected exceptions like `ValueError` or `TypeError` so you do not hide typos like `NameError`.
- **Fixing only the happy path.** Empty lists `[]`, `None` values, and blank strings `""` are where creator automation scripts crash most often.
- **Forgetting that JavaScript division by zero does not throw.** Always guard `count === 0` in JavaScript so `NaN` or `Infinity` never leaks into overlays or reports.
