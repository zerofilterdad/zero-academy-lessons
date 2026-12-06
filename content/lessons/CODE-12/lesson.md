# Level 12: Finding and fixing bugs

Every programmer writes bugs, every day. The skill is finding them quickly. In this level the code is already written, and it is broken. Your job is to fix it.

## Read the error message

When JavaScript cannot run your code, it tells you why. The first word names the kind of problem:

- **SyntaxError**: the code is not written correctly. Look for a missing bracket, quote mark or comma.
- **ReferenceError**: you used a name that does not exist. Usually a spelling or capital-letter mistake: `consol.log`, `Total` instead of `total`.
- **TypeError**: you used a value the wrong way, for example calling something that is not a function, or changing a `const`.

Read the whole message. It usually names the exact thing that went wrong.

## Bugs with no error message

The worst bugs give no error, just a wrong answer. The test results show **Expected** and **Your code gave**: compare them and ask "why would my code produce that?"

Common causes:

- **Off by one**: `i < n` when you meant `i <= n`.
- **Wrong comparison**: `>` when you meant `>=`.
- **= instead of ===**: `=` *changes* a value, `===` *compares* values.
- **Capital letters**: `"GG" === "gg"` is `false`.

## A debugging routine

1. Run the tests and read the first failing one.
2. Make a guess about what is wrong.
3. Add `console.log(...)` inside your code to print values in the middle. They appear under **What your code printed**.
4. Change **one** thing and run the tests again.
5. Remove the extra `console.log` lines when it works.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
