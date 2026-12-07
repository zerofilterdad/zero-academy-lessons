# Which language for what?

Now that you have finished the 20 JavaScript levels, you already know how programming works. Variables, loops, conditions, functions, and debugging carry over to every major language. This lesson maps six popular languages to the jobs they do best so you can pick the right tool for any creator or software project.

## No single language is best

Every programming language makes trade-offs between speed, safety, and how fast you can write code. A browser needs JavaScript, while a 3D game engine needs tight control over memory and frame time.

![Map showing six programming languages and their main uses](media/language-map.svg)

Here is the practical map of six major languages:

- **JavaScript and TypeScript**: web front ends, interactive websites, browser extensions, and web-based tools. TypeScript adds static types on top of JavaScript.
- **Python**: automation scripts, AI tools, and data analysis. It reads cleanly and has huge libraries for charts and media workflows.
- **Rust**: safe systems software and performance-critical tools where memory bugs must be caught before the program runs.
- **C++**: game engines, Unreal Engine gameplay and engine code, and high-performance native desktop software.
- **C#**: Unity game scripting and many Windows desktop applications.
- **Go**: networked cloud servers and fast command-line (CLI) tools.

## What developers use in 2026

According to the Stack Overflow 2026 Developer Survey blog post (published October 6, 2026, covering about 31,000 responses from 169 countries collected from June to August 2026), JavaScript still leads overall usage at 62 percent, down from 66 percent in 2025. Python, SQL, and HTML/CSS sit right behind at 58 percent each.

Survey popularity does not mean one language is better than another. It shows that JavaScript and Python together cover a huge share of real-world coding work, which is why this track builds on your JavaScript skills with Python first, then introduces Rust and C++.

## Same task in four languages

To see how much your JavaScript knowledge already transfers, look at the same tiny task in four languages: add up a list of viewer counts (`3`, `5`, and `8`).

In **JavaScript**:

```
const viewers = [3, 5, 8];
const total = viewers.reduce((a, b) => a + b, 0);
```

In **Python**:

```
viewers = [3, 5, 8]
total = sum(viewers)
```

In **Rust**:

```
let viewers = vec![3, 5, 8];
let total: i32 = viewers.iter().sum();
```

In **C++**:

```
std::vector<int> viewers{3, 5, 8};
int total = 0;
for (int v : viewers) total += v;
```

Notice what stays the same: every version stores a list of numbers and adds them into `total`. What changes is the syntax and how much detail you tell the computer about types and memory.

## How to choose for a real project

Follow three simple rules when starting a new project:

1. **Check the platform first.** If you are building a Unity game, Unity uses C#. If you are writing Unreal Engine code, Unreal uses C++. If it runs in a browser, use JavaScript or TypeScript.
2. **Match the speed vs. effort trade-off.** If you want to automate a folder of stream clips or chart your viewer history in 20 lines of code, Python gets you there fast. If you are building a fast CLI tool or systems utility, Rust or Go shines.
3. **Reuse what you already know.** You do not need to learn a new language for every idea. If JavaScript or Python already solves the problem cleanly, use it.

## Try it: match the project to the language

Before checking the answer key below, pick a language for each of these five projects and write down one sentence explaining why:

1. A chat bot that responds to commands in your livestream chat.
2. A custom gameplay mod for an Unreal Engine game.
3. A script that charts your monthly stream stats from a data file.
4. A fast command-line tool that scans a folder of recordings.
5. A 2D indie game built in Unity.

**Answer key:**

- **Livestream chat bot**: JavaScript/TypeScript or Python (both have fast iteration and strong web/API tooling).
- **Unreal Engine mod**: C++ (Unreal Engine gameplay and engine code use C++).
- **Stream stats chart**: Python (built for data and automation).
- **Fast CLI tool**: Rust or Go (both compile to fast standalone native tools).
- **Unity game**: C# (Unity uses C# for scripting).

## Common mistakes

- **Choosing by hype.** Online arguments about the "best" language ignore the project's actual requirements. Pick the language that fits the platform and task.
- **Waiting to master one language before reading another.** You do not need to know every corner of JavaScript to start learning Python, Rust, or C++. Reading other languages actually deepens your understanding of JavaScript.
- **Confusing syntax with concepts.** Curly braces, semicolons, and colons are surface details. Loops, functions, data structures, and debugging habits are the real skills.
