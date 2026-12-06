# Level 16: Modern shortcuts: defaults, spread and destructuring

Modern JavaScript has short ways to write common things. You will see them in almost every real project, so you need to read them and use them.

## Default values

A parameter can have a default, used when nothing is passed:

```
function greet(name = "friend") {
  return `Hi, ${name}!`;
}
greet();       // "Hi, friend!"
greet("Sam");  // "Hi, Sam!"
```

## Rest and spread: ...

The three dots do two jobs.

**Rest** collects any number of arguments into an array:

```
function total(...nums) {   // total(1, 2, 3) gives nums = [1, 2, 3]
  return nums.reduce((sum, n) => sum + n, 0);
}
```

**Spread** copies the items out of an array or object:

```
const all = [...[1, 2], 3];                 // [1, 2, 3]
const settings = { ...defaults, ...changes }; // later values win
```

## Destructuring

Unpack values into variables in one line:

```
const stream = { title: "Speedrun", viewers: 30 };
const { title, viewers } = stream;   // title = "Speedrun", viewers = 30

const [first, second] = ["gold", "silver", "bronze"]; // first = "gold"
```

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
