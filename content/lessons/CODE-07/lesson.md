# Level 7: Arrays: lists of things

An array is a list stored in one variable: a list of scores, games, or chat messages.

## Make a list

```
const games = ["Minecraft", "Fortnite", "Roblox"];
const scores = [12, 40, 7];
```

Square brackets, items separated by commas. An array can hold any values.

## Index starts at 0

Each item has a position called its **index**. The first item is index `0`.

```
console.log(games[0]);       // Minecraft
console.log(games.length);   // 3
console.log(games[games.length - 1]); // Roblox (the last one)
```

## Add items and loop over them

```
const list = [];
list.push("first");   // add to the end
list.push("second");

for (const item of list) {
  console.log(item);
}
```

`for (const item of list)` visits every item in order. It is the easiest way to loop over an array.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
