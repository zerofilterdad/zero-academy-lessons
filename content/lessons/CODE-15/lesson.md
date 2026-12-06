# Level 15: Handling errors: try, catch and throw

Real programs meet bad input: broken save files, typos, numbers that are too big. Good code expects that and handles it instead of crashing.

## Errors stop your program

When an error happens and nothing handles it, JavaScript stops right there. Nothing after that line runs.

```
JSON.parse("oops");        // SyntaxError: the program stops here
console.log("never runs");
```

## try and catch

Put code that might fail inside `try`. If it fails, the `catch` block runs instead of crashing:

```
try {
  const data = JSON.parse(text);
  console.log("Loaded!", data);
} catch (error) {
  console.log("That save file is broken: " + error.message);
}
```

`error.message` holds the explanation.

## throw your own errors

Your own functions can refuse bad input with `throw`:

```
function setVolume(level) {
  if (level < 0 || level > 100) {
    throw new Error("Volume must be from 0 to 100");
  }
  return level;
}
```

Throwing stops the function at once. Whoever called it can catch the error. This is better than quietly doing the wrong thing.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
