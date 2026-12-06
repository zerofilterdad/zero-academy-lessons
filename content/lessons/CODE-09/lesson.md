# Level 9: Array power tools: map, filter, reduce

Arrays come with built-in tools that replace most hand-written loops. Professional code uses them everywhere.

## Arrow functions

An arrow function is a short way to write a small function:

```
const double = n => n * 2;
const add = (a, b) => a + b;
console.log(double(4)); // 8
```

Arrow functions are perfect for the array tools below.

## map changes every item

`map` runs a function on every item and gives back a **new** array of the results.

```
const prices = [1, 2, 3];
const doubled = prices.map(p => p * 2); // [2, 4, 6]
```

## filter keeps some items

`filter` keeps only the items where the function returns `true`.

```
const scores = [30, 80, 55];
const passed = scores.filter(s => s >= 50); // [80, 55]
```

## reduce boils a list down to one value

```
const total = [5, 10, 20].reduce((sum, n) => sum + n, 0); // 35
```

`sum` starts at `0` (the last argument), and each item is added to it in turn.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
