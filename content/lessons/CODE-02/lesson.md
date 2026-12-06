# Level 2: Variables: give values a name

A variable is a labelled box that holds a value. You can put something in it, look at it later and change it.

## Make a variable with let

```
let score = 10;
console.log(score);
```

`let` makes a new box called `score` and puts `10` inside. Later lines can use the name instead of the value.

You can change what is in the box:

```
score = score + 5;
console.log(score); // 15
```

Anything after `//` is a **comment**: a note for people that the computer ignores.

## Use const when it never changes

`const` also makes a variable, but its value can never be replaced.

```
const game = "Minecraft";
```

Use `const` by default. Use `let` only when you know the value will change, like a score.

## Join text together

The `+` sign joins strings:

```
const name = "Zero";
console.log("Hello, " + name);
```

A **template string** uses backticks and `${...}` to drop values into text:

```
const viewers = 42;
console.log(`${name} has ${viewers} viewers`);
```

The backtick key is usually just left of the 1 key.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
