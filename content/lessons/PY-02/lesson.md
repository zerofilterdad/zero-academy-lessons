# Level 2: Variables, types, and numbers

In JavaScript you declared variables with `let` or `const`, and every number shared one `number` type. Python drops the declaration keywords and separates whole numbers from decimals. In this level you will work with Python's core types and numeric operators.

## Variables without let or const

To create a variable in Python, write its name, `=`, and its value:

```
channel = "NightOwlGG"
viewers = 128
avg_watch = 14.5
is_live = True
pinned_note = None
```

Notice three differences from JavaScript:

- No `let` or `const` keyword is needed.
- Booleans are capitalized: `True` and `False`.
- Python has `None` instead of `null` and `undefined`. A function with no `return` statement returns `None`.

## Core types: int, float, str, bool, None

Python has two separate basic number types:

- `int` for whole numbers like `0`, `42`, or `-7`. Python integers have no fixed size limit, so they never overflow like JavaScript numbers past `Number.MAX_SAFE_INTEGER`.
- `float` for decimal numbers like `3.5` or `5.0`.

You can check any value's type with `type(value)` and convert between them with `int(...)`, `float(...)`, and `str(...)`.

## Division, floor division, remainder, and power

Python's math operators have a few surprises for JavaScript developers:

![Comparison of Python / float division, // floor division, % remainder, and ** power](media/python-division-operators.svg)

```
print(17 / 3)    # 5.666666666666667 (always a float)
print(10 / 2)    # 5.0 (still a float!)
print(17 // 3)   # 5 (floor division: whole quotient)
print(-7 // 2)   # -4 (floors downward toward negative infinity)
print(17 % 3)    # 2 (remainder)
print(2 ** 5)    # 32 (power)
```

- Single slash `/` **always** returns a `float`, even when the numbers divide evenly (`10 / 2` gives `5.0`).
- Double slash `//` is **floor division**. It rounds down to the next lower whole number, which is why `-7 // 2` gives `-4`.
- Percent `%` gives the remainder, which pairs nicely with `//` for converting minutes into hours and minutes.
- Double star `**` raises a number to a power.

## Rounding and formatting numbers

Use `round(number, digits)` to round a float to a chosen number of decimal places:

```
average = round(1000 / 3, 1)  # 333.3
```

Inside an f-string, you can format an integer with leading zeros using `:02d`. That tells Python to print at least 2 digits and pad with `0` on the left:

```
hours = 125 // 60   # 2
mins = 125 % 60     # 5
clock = f"{hours}:{mins:02d}"  # "2:05"
```

## Try it: pass the Level 2 code challenges

Scroll down to **Code challenges** and solve all three challenges:

1. **Stream clock**: write `minutes_to_clock(m)` to return `"H:MM"` using `//`, `%`, and `:02d`.
2. **Average viewers**: write `avg_viewers(total, streams)` to return the average rounded to 1 decimal place.
3. **Bits to dollars**: write `bits_to_dollars(bits)` where 100 bits equal 1 dollar.

Press **Run tests** to check your answers.

## Common mistakes

- **Using lowercase `true`, `false`, or `null`.** Python requires `True`, `False`, and `None`.
- **Using `/` instead of `//` for whole hours.** `125 / 60` gives `2.0833...`, whereas `125 // 60` gives `2`.
- **Expecting `-7 // 2` to be `-3`.** Python's `//` floors downward to `-4`, unlike truncation toward zero in Rust or C++.
- **Forgetting `:02d` for minutes.** Without `:02d`, `minutes_to_clock(60)` returns `"1:0"` instead of `"1:00"`.
