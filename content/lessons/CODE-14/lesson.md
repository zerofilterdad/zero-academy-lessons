# Level 14: Sorting and searching

Leaderboards, top chatters, the newest videos: putting things in order and finding the right item are two of the most common jobs in code.

## sort needs a compare function

`sort` puts an array in order, but by default it compares items **as text**:

```
console.log([10, 9, 1].sort()); // [1, 10, 9]  ("10" comes before "9" in the dictionary)
```

For numbers, give `sort` a compare function:

```
[10, 9, 1].sort((a, b) => a - b); // [1, 9, 10]  smallest first
[10, 9, 1].sort((a, b) => b - a); // [10, 9, 1]  biggest first
```

For objects, compare a property: `streamers.sort((a, b) => b.followers - a.followers)`.

`sort` changes the original array. To keep the original, sort a copy: `[...nums].sort(...)` (you learn `...` properly in Level 16).

## find returns the first match

```
const users = [{ name: "sam" }, { name: "riley" }];
const riley = users.find(u => u.name === "riley"); // { name: "riley" }
const nobody = users.find(u => u.name === "kai");  // undefined
```

`find` gives `undefined` when nothing matches. Write `?? null` after it to give `null` instead: `users.find(...) ?? null`.

`findIndex` works the same way but returns the position, or `-1`.

## some and every

```
const scores = [50, 80, 100];
console.log(scores.some(s => s === 100)); // true:  at least one item passes
console.log(scores.every(s => s >= 50));  // true:  every item passes
```

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
