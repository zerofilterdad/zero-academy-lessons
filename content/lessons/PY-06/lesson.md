# Level 6: Dictionaries

Python **dictionaries** (`dict`) store key-value pairs, much like JavaScript objects. They are ideal for stream schedules, emote counters, and chat stats. One big difference from JavaScript catches almost every beginner: looking up a missing key with brackets crashes with a `KeyError` instead of returning `undefined`.

## Creating and reading dictionaries

Write dictionaries with curly braces `{ }` and quoted string keys:

```
schedule = {"Mon": "Minecraft", "Wed": "Chess"}
print(schedule["Mon"])  # "Minecraft"
```

Unlike JavaScript objects, you cannot write `schedule.Mon`. Always use brackets `schedule["Mon"]` or the `.get()` method.

## Bracket lookup vs. .get()

When a key might be missing, `schedule["Tue"]` raises `KeyError: 'Tue'`. Use `.get(key, default)` instead:

![Comparison of bracket lookup raising KeyError versus .get() returning a safe default](media/python-dict-get.svg)

```
schedule.get("Mon", "Off day")  # "Minecraft"
schedule.get("Tue", "Off day")  # "Off day"
```

If you omit the second argument, `schedule.get("Tue")` returns `None`.

## The counting pattern with .get()

Counting how many times each emote appears in chat takes only four lines when you combine a `for` loop with `.get(word, 0)`:

```
counts = {}
for word in words:
    counts[word] = counts.get(word, 0) + 1
```

On the first time Python sees `"PogChamp"`, `counts.get("PogChamp", 0)` returns `0`, adds `1`, and stores `1`. On the second time, it returns `1`, adds `1`, and stores `2`.

## Looping with .items() and finding the top key

Looping directly over a dict (`for key in counts:`) gives you only the keys. To get both key and value at once, call `.items()`:

```
best_name = None
best_count = -1
for name, total in counts.items():
    if total > best_count:
        best_count = total
        best_name = name
```

Remember that an empty dictionary `{}` is falsy in Python, so `if not counts: return None` cleanly handles an empty chat log.

## Try it: pass the Level 6 code challenges

Scroll down to **Code challenges** and solve all three challenges:

1. **Count emotes**: write `count_emotes(words)` returning a dictionary mapping each word to how many times it appeared.
2. **Top chatter**: write `top_chatter(counts)` returning the username with the highest count, or `None` if `counts` is empty.
3. **Schedule lookup**: write `schedule_lookup(schedule, day)` returning the scheduled game for `day`, or `"Off day"` if `day` is not in `schedule`.

Press **Run tests** to check your solutions.

## Common mistakes

- **Reading a missing key with `d[k]`.** Use `d.get(k, default)` whenever a key might not exist yet.
- **Using dot notation (`schedule.Mon`).** Python dictionaries do not support dot access for keys.
- **Returning the highest count instead of the username in `top_chatter`.** Return the key (the chatter's name), not the number.
