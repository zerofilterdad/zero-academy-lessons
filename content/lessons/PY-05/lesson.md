# Level 5: Lists

Python **lists** work much like JavaScript arrays, with a few ergonomic upgrades: negative indexing, slicing, and built-in helpers like `len()`, `max()`, and `sorted()`. In this level you will slice, filter, and sort lists of scores, chat messages, and clip lengths.

## Length, indexing, and slicing

In JavaScript you checked `items.length`. In Python you call the built-in function `len(items)`.

Python also lets you count from the end with negative indexes (`-1` is the last item) and take sub-lists with `items[start:stop]`:

![Diagram showing positive indexes, negative indexes, and slicing on a Python list](media/python-list-slicing.svg)

```
scores = [5, 1, 9, 7, 3]
len(scores)     # 5
scores[0]       # 5  (first item)
scores[-1]      # 3  (last item)
scores[:3]      # [5, 1, 9] (first three items)
scores[::-1]    # [3, 7, 9, 1, 5] (reversed copy)
```

Slicing is safe even when the list is shorter than the slice: `[2][:3]` cleanly returns `[2]` without an error.

## Adding items and checking membership

Use `.append(value)` to add to the end of a list (replacing JavaScript's `.push()`), and `in` / `not in` to check whether a value is inside a list (replacing `.includes()`):

```
clean = []
for msg in ["hi", "spam", "gg"]:
    if msg not in ["spam"]:
        clean.append(msg)
# ["hi", "gg"]
```

## sorted() vs. list.sort()

Python gives you two ways to sort a list, and mixing them up is a classic beginner bug:

- `sorted(scores, reverse=True)` returns a **new** sorted list from highest to lowest and leaves `scores` unchanged.
- `scores.sort()` sorts the list **in place** and returns `None`.

In functions that return a result, prefer `sorted(...)`:

```
def top_three(scores):
    return sorted(scores, reverse=True)[:3]
```

## Guarding empty lists before max()

Python has built-in `max()` and `min()` functions for finding the largest or smallest number in a list. However, calling `max([])` on an empty list raises a `ValueError`.

Because an empty list `[]` is falsy in Python, guard it with `if not lengths:` first:

```
def longest_clip(lengths):
    if not lengths:
        return None
    return max(lengths)
```

## Try it: pass the Level 5 code challenges

Scroll down to **Code challenges** and solve all three challenges:

1. **Top three scores**: write `top_three(scores)` returning up to 3 highest scores in descending order.
2. **Remove banned messages**: write `remove_banned(chat, banned)` returning a list of messages not in `banned`, keeping the original order.
3. **Longest clip**: write `longest_clip(lengths)` returning the longest clip length, or `None` if `lengths` is empty.

Press **Run tests** to verify all three functions.

## Common mistakes

- **Writing `items.length` or `items.push(x)`.** Python uses `len(items)` and `items.append(x)`.
- **Returning `scores.sort()`.** That returns `None` instead of the sorted list. Use `sorted(scores, reverse=True)`.
- **Mutating a list while looping over it.** Removing items from `chat` inside `for msg in chat:` skips elements. Build a new list instead.
- **Forgetting the empty-list check.** Always handle `[]` before calling `max()`.
