# Level 3: if, elif, else, and truthiness

Branching in Python reads almost like plain English. Instead of parentheses, braces, and symbol operators, Python uses `if`, `elif`, `else`, and the words `and`, `or`, and `not`. In this level you will write clean decision chains and learn one of the biggest traps when moving from JavaScript: truthiness.

## if, elif, and else

In JavaScript you wrote `else if (cond) { ... }`. In Python you write `elif cond:` and indent the block by 4 spaces:

```
def tier(viewers):
    if viewers < 10:
        return "Small"
    elif viewers < 100:
        return "Growing"
    else:
        return "Busy"
```

Notice there are no parentheses around the condition and no curly braces around the body. Python checks each branch from top to bottom and runs the **first** one that matches.

## Words replace symbols: and, or, not, and ==

Python uses English words for boolean logic and only one equality operator:

- `and` replaces `&&`.
- `or` replaces `||`.
- `not` replaces `!`.
- `==` compares values. There is no `===` in Python because Python does not silently convert `"5"` to `5`.

```
if mic and internet and not muted:
    return "Go live"
```

## Truthiness: the JavaScript surprise

When you put a non-boolean value inside an `if`, Python decides whether it counts as true or false.

![Truthiness comparison showing empty list and empty dict are false in Python but true in JavaScript](media/python-truthiness.svg)

In Python, these values are **false**:

- `False` and `None`
- Zero numbers: `0`, `0.0`
- Empty collections and empty text: `""`, `[]`, `{}`

Everything else (non-zero numbers, non-empty strings, non-empty lists) is **true**.

This is a major difference from JavaScript, where `[]` and `{}` are truthy. In Python, writing `if chat_messages:` is the normal, idiomatic way to check whether a list has at least one item.

## Order matters in if/elif chains

When two conditions can both be true at the same time, put the **more specific** check first. For example, `15` is divisible by `3`, by `5`, and by both `3` and `5`.

```
if n % 3 == 0 and n % 5 == 0:
    return "RaidHype"
elif n % 3 == 0:
    return "Raid"
elif n % 5 == 0:
    return "Hype"
else:
    return str(n)
```

If you put `n % 3 == 0` first, `15` would return `"Raid"` and never reach `"RaidHype"`.

## Try it: pass the Level 3 code challenges

Scroll down to **Code challenges** and solve all three challenges:

1. **Creator rank**: write `rank(followers)` returning `"Rookie"`, `"Rising"`, `"Partner-track"`, or `"Legend"`.
2. **Fizz raid**: write `fizz_raid(n)` returning `"RaidHype"`, `"Raid"`, `"Hype"`, or `str(n)`.
3. **Pre-stream check**: write `ready_to_stream(mic, cam, internet)` returning `"Go live"` when both `mic` and `internet` are true (camera is optional), otherwise `"Fix setup"`.

Press **Run tests** to verify each function.

## Common mistakes

- **Writing `else if` instead of `elif`.** Python raises a `SyntaxError` on `else if`.
- **Using `&&` or `||` instead of `and` or `or`.** Python only accepts the words `and`, `or`, and `not`.
- **Returning an integer instead of a string in `fizz_raid`.** Remember to convert `n` with `str(n)` in the `else` branch.
- **Forgetting boundary values.** If `followers` is `100`, `followers < 100` is false, so `100` falls into `"Rising"`. Check `<` vs `<=` carefully.
