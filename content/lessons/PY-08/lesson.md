# Level 8: Comprehensions

In JavaScript you often chain `.filter()` and `.map()` to transform arrays. In Python, the preferred tool is a **comprehension**: a compact, readable expression that builds a new list or dictionary in one step.

## Anatomy of a list comprehension

A list comprehension has up to three parts inside square brackets `[ ]`:

1. What expression to put in the new list.
2. What sequence to loop over (`for x in items`).
3. An optional `if` filter at the end.

![Comparison of JavaScript .filter().map() and Python list comprehension syntax](media/python-comprehension-flow.svg)

```
# JavaScript: nums.filter(x => x % 2 === 0).map(x => x * 2)
# Python:
doubled_evens = [x * 2 for x in nums if x % 2 == 0]
```

To build all even numbers from `0` up to and including `n`:

```
evens = [i for i in range(n + 1) if i % 2 == 0]
```

## Comprehensions with strings

Strings in Python are immutable (just like in JavaScript), and `.split()` with no arguments splits on any whitespace and drops extra spaces automatically:

```
words = "best clutch ever".split()   # ["best", "clutch", "ever"]
"".split()                           # []
```

Combine `.split()`, a comprehension with `.capitalize()`, and `"".join(...)` to build hashtags:

```
parts = [w.capitalize() for w in title.split()]
tag = "#" + "".join(parts)
```

Notice that in Python, `join` is called on the separator string (`"".join(parts)`), not on the list (`parts.join("")` in JavaScript).

## Dictionary comprehensions

You can build a dictionary the same way using curly braces `{key: value for item in items}`:

```
words = ["stream", "gg", "raid"]
lengths = {w: len(w) for w in words}
# {"stream": 6, "gg": 2, "raid": 4}
```

## When to stick with a normal loop

Comprehensions are great when the logic fits cleanly on one line. If you need multiple `if/elif/else` branches or side effects like logging, a normal `for` loop is clearer and easier to debug.

## Try it: pass the Level 8 code challenges

Scroll down to **Code challenges** and solve all three challenges:

1. **Even minutes**: write `even_minutes(n)` using a list comprehension to return all even integers from `0` to `n` inclusive.
2. **Hashtag maker**: write `hashtagify(title)` returning `"#"` plus each word capitalized and joined with no spaces (`""` returns `"#"`).
3. **Word lengths**: write `word_lengths(words)` using a dictionary comprehension to map each word in `words` to its character length.

Press **Run tests** to verify your solutions.

## Common mistakes

- **Using `range(n)` instead of `range(n + 1)`.** `range(6)` stops at `5`, so `even_minutes(6)` would miss `6`.
- **Writing `parts.join("")` like JavaScript.** Python calls the separator's `.join()` method: `"".join(parts)`.
- **Using `title.split(" ")` on an empty string.** `"".split(" ")` returns `[""]`, whereas `"".split()` cleanly returns `[]`.
