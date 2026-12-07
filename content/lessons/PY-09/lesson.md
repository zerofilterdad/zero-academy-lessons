# Level 9: Errors with raise, try, and except

Real creator tools deal with messy input: a viewer types `"abc"` instead of a bit count, a stream has zero minutes recorded, or a title is blank. In JavaScript you used `try / catch` and `throw`. In Python you use `try / except / else / finally` and `raise`.

## Catching specific errors with try and except

Put risky code inside `try:` and handle the exact error type in `except`:

```
def safe_ratio(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return None
```

![Flowchart of Python try, except, else, and finally execution paths](media/python-try-except-flow.svg)

Always name the specific exception type you expect, such as `ZeroDivisionError` or `ValueError`. Writing a bare `except:` catches every error, including typos in variable names, which makes bugs very hard to find.

## else and finally

Python adds an optional `else:` block that runs **only** if `try` succeeded with no error, plus `finally:` which always runs whether an error happened or not:

```
try:
    bits = int(text)
except ValueError:
    bits = 0
else:
    print("Parsed cleanly")
finally:
    print("Done checking input")
```

Note that `int(" 42 ")` ignores leading and trailing spaces and returns `42`, while `int("abc")` raises `ValueError`.

## Raising your own errors with raise

When a function receives invalid data that should stop execution, raise an exception with `raise ValueError("...")`:

```
def validate_title(title):
    clean = title.strip()
    if not clean:
        raise ValueError("Title cannot be empty")
    if len(clean) > 140:
        raise ValueError("Title is too long")
    return clean
```

Compare with JavaScript: `raise ValueError("...")` replaces `throw new Error("...")`, and there is no `new` keyword in Python.

## Try it: pass the Level 9 code challenges

Scroll down to **Code challenges** and solve all three challenges:

1. **Safe ratio**: write `safe_ratio(a, b)` returning `a / b`, or `None` when `ZeroDivisionError` occurs.
2. **Parse bits**: write `parse_bits(text)` returning `int(text)`, or `0` when `ValueError` occurs.
3. **Validate title**: write `validate_title(title)` returning the stripped title, raising `ValueError("Title cannot be empty")` if empty after stripping, or `ValueError("Title is too long")` if over 140 characters.

Press **Run tests** to verify both normal returns and raised errors.

## Common mistakes

- **Using `catch` or `throw`.** Python uses `except` and `raise`.
- **Catching everything with bare `except:`.** Name the exact exception (`ZeroDivisionError`, `ValueError`) so real bugs still surface.
- **Returning an error string instead of raising `ValueError`.** When a test expects an error, you must use `raise ValueError("...")`, not `return "..."`.
