# Level 5: Making decisions with if

Programs get smart when they choose what to do. Here you compare values and run different code depending on the answer.

## Compare values

A comparison gives `true` or `false` (called a **boolean**).

- `===` equal, `!==` not equal
- `>` greater than, `<` less than, `>=` at least, `<=` at most

```
console.log(5 > 3);    // true
console.log(4 === 5);  // false
```

One `=` **stores** a value. Three `===` **compare** values. Mixing them up is the most common beginner bug.

## if and else

```
function checkAge(age) {
  if (age >= 13) {
    return "You can join";
  } else {
    return "Ask a parent";
  }
}
```

The code in the first `{ }` runs only when the condition is `true`. Otherwise the `else` part runs.

## More choices: else if, && and ||

```
if (score >= 90) {
  return "Gold";
} else if (score >= 50) {
  return "Silver";
} else {
  return "Bronze";
}
```

Checks run from top to bottom, and the first true one wins.

- `a && b` is true only when **both** are true.
- `a || b` is true when **either** is true.
- `!a` flips true and false.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
