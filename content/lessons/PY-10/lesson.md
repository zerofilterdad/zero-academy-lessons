# Level 10: Classes, modules, and stream stats

This is the Python boss level. You will combine everything you learned so far by writing Python **classes** with explicit `self`, importing standard-library **modules**, and building a mini stream-stats toolkit. At the end, you will also learn the modern 2026 way to install Python locally on Windows when you are ready to run scripts outside the Academy.

## Classes: __init__ and explicit self

In JavaScript a class uses `constructor(...)` and an implicit `this`, and you create an object with `new Stream("Speedrun")`.

In Python:

- Class names use `CapWords` (PEP 8), such as `Stream` or `Chat`.
- The constructor is named `__init__`.
- Every instance method takes `self` explicitly as its first parameter.
- There is **no** `new` keyword when creating an instance.

![Side-by-side diagram of JavaScript class constructor and this versus Python __init__ and self](media/python-class-vs-js.svg)

```
class Stream:
    def __init__(self, title):
        self.title = title
        self.viewers = 0

    def join(self, n):
        self.viewers += n

    def leave(self, n):
        self.viewers = max(0, self.viewers - n)

s = Stream("Speedrun")
s.join(5)
s.leave(2)
```

Using `max(0, self.viewers - n)` guarantees the viewer count never drops below `0`.

## Standard-library modules with import

Python ships with a rich standard library that works offline inside Zero Academy. Load a module with `import`:

```
import statistics

def clip_mean(lengths):
    return statistics.mean(lengths)
```

`statistics.mean([30, 60, 90])` returns `60`, and `statistics.mean([1, 2])` returns `1.5`.

## Storing per-user data inside a class

A class can hold a dictionary on `self` to organize records cleanly. For example, a `Chat` class can map each username to a list of their messages:

```
class Chat:
    def __init__(self):
        self.messages = {}

    def post(self, user, msg):
        if user not in self.messages:
            self.messages[user] = []
        self.messages[user].append(msg)

    def history_for(self, user):
        return self.messages.get(user, [])
```

Notice how `history_for` uses `.get(user, [])` so asking for a user who has not posted yet safely returns an empty list `[]`.

## Installing Python on Windows (optional, for local projects)

When you want to run Python scripts on your own Windows 10 or Windows 11 PC outside the Academy, use the **Python install manager** (the recommended Windows install as of December 2026; the legacy full `.exe` installer and old `py.exe` launcher are deprecated since Python 3.14):

1. Install the Python install manager from the Microsoft Store, as an MSIX from python.org, or in a terminal with `winget install 9NQ7512CXL7T -e --accept-package-agreements --disable-interactivity`.
2. Run `py list` to see installed runtimes, or `py install 3.15` to install a version.
3. For each project folder, create an isolated virtual environment: `python -m venv .venv`.
4. Activate it with `.venv\Scripts\Activate`, then install packages inside it with `python -m pip install <package>`.

## Try it: beat the Level 10 boss challenges

Scroll down to **Code challenges** and complete all three boss challenges:

1. **Stream viewer tracker**: implement `Stream` (`__init__`, `join`, `leave` never below 0). The test helper `simulate_stream` is already provided in the starter.
2. **Clip average**: write `clip_mean(lengths)` using `import statistics` and `statistics.mean(lengths)`.
3. **Chat history**: implement `Chat` (`__init__`, `post`, `history_for`). The test helper `run_chat` is already provided in the starter.

Press **Run tests** until every check turns green.

## Common mistakes

- **Omitting `self` in a method definition.** Every method inside a class must accept `self` as its first parameter, even when you call it with zero arguments like `s.reset()`.
- **Using `new Stream(...)`.** Python has no `new` keyword; call `Stream("Speedrun")` like a function.
- **Forgetting to clamp `leave(n)` at `0`.** If 10 viewers leave when only 3 are watching, `self.viewers` must become `0`, not `-7`.
- **Leaving an old `py.exe` launcher installed on Windows.** If you install the new Python install manager locally, uninstall any legacy `py.exe` launcher so it does not shadow the new `py` command.
