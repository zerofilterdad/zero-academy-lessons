# Level 3: Numbers and math

Computers are very fast calculators. Here you learn the math operators and how to round answers.

## The math operators

- `+` add, `-` subtract, `*` multiply, `/` divide
- `%` gives the **remainder** after dividing: `17 % 5` is `2`, because 17 = 5 × 3 + **2**.

```
console.log(6 * 4);   // 24
console.log(10 / 4);  // 2.5
console.log(10 % 4);  // 2
```

## Order of operations

JavaScript does `*` and `/` before `+` and `-`, just like in math class.

```
console.log(2 + 3 * 4);   // 14
console.log((2 + 3) * 4); // 20
```

Use brackets whenever you want to be sure.

## Rounding numbers

- `Math.round(8.6)` gives `9` (nearest whole number)
- `Math.floor(8.6)` gives `8` (always rounds down)
- `Math.ceil(8.1)` gives `9` (always rounds up)

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
