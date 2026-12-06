# Level 8: Objects: things with properties

An object groups facts about one thing: a player has a name, a level and an online status. Real programs are mostly objects and arrays of objects.

## Make an object

```
const player = {
  name: "Ace",
  level: 3,
  online: true
};
```

Curly braces, then `key: value` pairs separated by commas. Each pair is a **property**.

## Read and change properties

```
console.log(player.name);  // Ace
player.level = player.level + 1;
console.log(player.level); // 4
```

You can also use brackets with the name as text: `player["name"]`.

## Arrays of objects

```
const streams = [
  { title: "Speedrun", viewers: 30 },
  { title: "Chill chat", viewers: 9 }
];

for (const s of streams) {
  console.log(s.title + ": " + s.viewers);
}
```

This pattern, a list of objects, is how apps store users, videos and messages.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
