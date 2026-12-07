# Level 1: Print, strings, and f-strings

Welcome to Python. Because you already completed the JavaScript track, you can move straight into writing real Python right inside Zero Academy. In this level you will print output, build text with f-strings, and write your first Python functions.

## Python runs right inside the Academy

You do not need to install anything for the Python levels. Zero Academy runs Python 3.14 inside a browser worker using **Pyodide**, which is the regular CPython interpreter compiled to WebAssembly.

Because your code runs in an isolated worker, `input()` is not available. Instead, challenges either check what your code prints with `print()` or call your function directly with test arguments.

## Print and no semicolons

In JavaScript you printed with `console.log(...)` and ended statements with semicolons. In Python you use `print(...)` and leave off the semicolons:

```
print("Stream starting soon!")
print("Welcome to the channel")
```

![Side-by-side comparison of JavaScript and Python print, f-strings, and functions](media/py-vs-js-print.svg)

Each `print()` call writes one line to the output panel. You can use either double quotes `"hello"` or single quotes `'hello'` for strings.

## Build text with f-strings

In JavaScript you used backticks and `${value}` to insert variables into text. In Python you put the letter `f` right before the opening quote and put expressions inside `{ }`. These are called **f-strings** (formatted string literals).

```
viewer = "PixelPanda"
count = 42
print(f"Welcome, {viewer}! You are viewer #{count}.")
```

You can also call string methods right inside an f-string or before returning a string:

```
msg = "gg"
print(f"{msg.upper()}!!!")
```

Notice that `.upper()` is Python's version of JavaScript's `.toUpperCase()`, and `.lower()` replaces `.toLowerCase()`.

## Functions use def and indentation

Python does not use curly braces `{ }` to group lines of code. Instead, a header line ends with a colon `:`, and every line inside that block is indented by **4 spaces** (the standard in **PEP 8**, Python's official style guide).

```
def greet(name):
    return f"Welcome to the stream, {name}!"
```

Compare that with JavaScript:

- `def` replaces `function`.
- Function and variable names use `snake_case` (lowercase words separated by underscores), not `camelCase`.
- A colon `:` plus 4-space indentation replaces `{` and `}`.

## Try it: pass the Level 1 code challenges

Scroll down to **Code challenges** and solve all three challenges in the editor:

1. **Live banner**: set `game = "Minecraft"` and print two exact lines using `print()` and an f-string.
2. **Welcome message**: write `greet(name)` so it returns `"Welcome to the stream, <name>!"`.
3. **Stream title**: write `stream_title(game, day)` so it returns `"<game> | Day <day>"`.

Press **Run tests** after each edit. A green check means that test passed; a red mark shows what your code returned versus what was expected.

## Common mistakes

- **Forgetting the `f` before the quote.** Writing `"Hello {name}"` prints `{name}` literally instead of the variable's value. Always write `f"Hello {name}"`.
- **Mixing tabs and spaces.** Python cares about whitespace. Stick to 4 spaces per indent level so you do not trigger an `IndentationError`.
- **Printing instead of returning.** In Challenge 1 (`Live banner`), use `print()`. In Challenges 2 and 3 (`greet` and `stream_title`), use `return` so the test checker receives the string.
- **Using JavaScript names.** `console.log`, `function`, and `.toUpperCase()` do not exist in Python. Use `print`, `def`, and `.upper()`.
