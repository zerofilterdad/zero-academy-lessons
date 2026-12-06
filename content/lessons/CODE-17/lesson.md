# Level 17: Functions that make functions

In JavaScript a function is a value, just like a number or a string. You can store it, pass it around, and even return it from another function. This is how many libraries work.

## Functions are values

```
const shout = text => text.toUpperCase() + "!";
const tools = [shout];
console.log(tools[0]("gg")); // "GG!"
```

You already passed functions into `map` and `filter`. A function passed in like that is called a **callback**.

## Returning a function

A function can build and return a new function:

```
function makeMultiplier(n) {
  return x => x * n;
}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log(double(5)); // 10
console.log(triple(5)); // 15
```

## Closures remember

The returned function still remembers the variables from where it was made. This is called a **closure**:

```
function makeCounter() {
  let count = 0;
  return () => {
    count++;
    return count;
  };
}
const clicks = makeCounter();
clicks(); // 1
clicks(); // 2
```

Each call to `makeCounter()` makes a new, separate `count`.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
