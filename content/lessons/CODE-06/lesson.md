# Level 6: Loops: repeat without copying

A loop runs the same code many times. Instead of writing console.log 100 times, you write it once and loop.

## The for loop

```
for (let i = 1; i <= 3; i++) {
  console.log(i);
}
```

prints `1`, `2`, `3`. The three parts are:

1. `let i = 1` start here
2. `i <= 3` keep going while this is true
3. `i++` add 1 after each round

To count down, start high and use `i--`.

## Add things up in a loop

Keep a running total in a variable outside the loop:

```
let total = 0;
for (let i = 1; i <= 4; i++) {
  total = total + i;
}
console.log(total); // 10
```

`total += i` is a shorter way to write `total = total + i`.

## Loop over text

A string has a `.length`, and `text[0]` is its first character.

```
const word = "hey";
for (let i = 0; i < word.length; i++) {
  console.log(word[i]); // h, e, y
}
```

Useful helpers: `text.toLowerCase()` and `"aeiou".includes(letter)`.

## Watch out for endless loops

A `while` loop repeats while its condition is true:

```
let n = 3;
while (n > 0) {
  console.log(n);
  n--;
}
```

If the condition never becomes false, the loop never ends. The Academy stops your code after a few seconds and tells you, so you cannot break anything.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
