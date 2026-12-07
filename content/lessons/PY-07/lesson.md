# Level 7: Functions, defaults, and keyword arguments

Python functions have two features that make everyday code much cleaner than in JavaScript: **keyword arguments** (passing arguments by name) and **tuple returns** (handing back multiple values at once without wrapping them in an object). In this level you will build flexible creator helpers using defaults, keywords, and tuples.

## Default parameter values

Just like JavaScript, Python lets you give parameters default values right in the `def` line:

```
def make_overlay(text, color="purple"):
    return f"[{color}] {text}"

make_overlay("Live!")          # "[purple] Live!"
make_overlay("BRB", "red")     # "[red] BRB"
```

Required parameters must always come **before** parameters with defaults.

## Keyword arguments

In Python you can name any argument at the call site. Named arguments are called **keyword arguments**, and they let you skip defaults or pass arguments in any order:

![Diagram showing positional arguments, keyword arguments, and default parameter fallbacks](media/python-func-args.svg)

```
def format_alert(user, amount=5, currency="USD"):
    return f"{user} tipped {amount} {currency}"

format_alert("PixelPanda")                       # "PixelPanda tipped 5 USD"
format_alert("Ava", currency="EUR")              # "Ava tipped 10 EUR" if amount=10, or 5 EUR here
format_alert(currency="CAD", amount=15, user="Bo")
```

Notice that in the second call, `format_alert("Ava", currency="EUR")` skips `amount` and overrides only `currency`. In JavaScript you would normally wrap options in an object `{ currency: "EUR" }`, whereas Python supports this natively.

## Returning multiple values with tuples

A **tuple** is an ordered, immutable sequence written with parentheses like `(10, 30, 20.0)`. Functions often return a tuple when you want to hand back several related results together:

```
def stream_stats(viewers):
    low = min(viewers)
    high = max(viewers)
    avg = round(sum(viewers) / len(viewers), 1)
    return (low, high, avg)

lo, hi, average = stream_stats([10, 20, 30])
```

You can unpack a returned tuple directly into separate variables (`lo, hi, average`), and in Zero Academy's test runner, a Python tuple compares equal to a JSON list.

## Avoid mutable default arguments

In Python, a default value is created **once** when the function is defined, not each time the function is called. Never use `[]` or `{}` as a default parameter:

```
# Bad: every call shares the same list!
def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags

# Good: use None and create a fresh list inside
def add_tag(tag, tags=None):
    if tags is None:
        tags = []
    tags.append(tag)
    return tags
```

## Try it: pass the Level 7 code challenges

Scroll down to **Code challenges** and solve all three challenges:

1. **Overlay banner**: write `make_overlay(text, color="purple")` returning `"[color] text"`.
2. **Stream stats tuple**: write `stream_stats(viewers)` returning `(min, max, avg)` with the average rounded to 1 decimal place.
3. **Tip alert**: write `format_alert(user, amount=5, currency="USD")` returning `"<user> tipped <amount> <currency>"`.

Press **Run tests** to check your answers.

## Common mistakes

- **Putting a required parameter after a default parameter.** `def f(color="purple", text):` is a `SyntaxError`.
- **Putting spaces around `=` in default/keyword args.** PEP 8 style omits spaces around `=` in function headers and keyword calls: `color="purple"`, not `color = "purple"`.
- **Using `[]` as a default argument.** Use `None` instead so separate function calls do not accidentally share the same list.
