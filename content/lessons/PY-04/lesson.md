# Level 4: Loops and range

In JavaScript you often wrote `for (let i = 0; i < n; i++)`. Python does not have C-style `for` loops. Instead, Python loops directly over sequences with `for x in items` and uses `range()` whenever you need a sequence of numbers.

## Loop directly over items

To visit every value in a list, write `for item in items:` with an indented body:

```
donations = [5, 10, 2.5]
total = 0
for amount in donations:
    total += amount
```

This matches JavaScript's `for (const amount of donations)`, and it is the standard loop in Python.

## Count with range(start, stop, step)

When you need numbers, call `range()`. The stop number is **never** included:

![Diagram of range(5), range(0, 10, 3), and range(3, 0, -1) showing the excluded stop value](media/python-range-steps.svg)

- `range(5)` produces `0, 1, 2, 3, 4`.
- `range(0, 10, 3)` produces `0, 3, 6, 9`.
- `range(3, 0, -1)` counts down: `3, 2, 1`.

```
steps = []
for n in range(3, 0, -1):
    steps.append(n)
steps.append("LIVE")
# [3, 2, 1, "LIVE"]
```

If `n` is `0`, `range(0, 0, -1)` produces zero steps, so the loop body does not run at all and `steps` ends up as `["LIVE"]`.

## Track index and value with enumerate()

When you need both the position (index) and the value of each element, use `enumerate()`:

```
views = [10, 50, 120, 300]
for i, count in enumerate(views):
    if count >= 100:
        return i
return -1
```

Returning inside the loop stops the function immediately and hands back the first matching index. If the loop finishes without finding a match, the line after the loop returns `-1`.

## While loops and infinite-loop safety

Python also has `while` loops for repeating until a condition turns false:

```
retries = 3
while retries > 0:
    retries -= 1
```

If you accidentally write a `while True:` loop that never stops, Zero Academy's worker timeout will stop the runner so the page does not freeze. Always make sure your loop variable moves toward the exit condition.

## Try it: pass the Level 4 code challenges

Scroll down to **Code challenges** and solve all three challenges:

1. **Stream countdown**: write `countdown(n)` returning `[n, ..., 1, "LIVE"]` (or `["LIVE"]` when `n` is `0`).
2. **Sum donations**: write `sum_donations(amounts)` using a loop to add up all numbers in `amounts` (return `0` for an empty list).
3. **First over goal**: write `first_over(views, goal)` returning the index of the first number that is greater than or equal to `goal`, or `-1` if none reach it.

Press **Run tests** to check your work.

## Common mistakes

- **Forgetting that `range` excludes its stop value.** `range(3, 0, -1)` stops at `1`, not `0`, which is why it gives `3, 2, 1`.
- **Leaving out the `-1` step when counting down.** `range(3, 0)` is empty because the default step is `+1`.
- **Putting `return -1` inside the `for` loop.** That exits on the very first item that is below `goal`. Always place `return -1` after the loop ends.
