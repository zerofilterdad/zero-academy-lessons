# Level 11: Working with text

Part 2 starts here. Text (strings) is everywhere: names, chat messages, stream titles. Strings come with tools that clean up, cut and combine text.

## Strings have tools

Every string knows its own `length` and has methods (built-in functions) you call with a dot:

```
const title = "  Late Night Stream  ";
console.log(title.length);         // 21
console.log(title.trim());         // "Late Night Stream" (spaces removed from the ends)
console.log("gg".toUpperCase());   // "GG"
console.log("HYPE".toLowerCase()); // "hype"
console.log("good game".includes("game")); // true
console.log("!points".startsWith("!"));     // true
```

String methods never change the original string. They give back a new one.

## Cut, split and join

```
const word = "Minecraft";
console.log(word.slice(0, 4));   // "Mine" (from position 0 up to, not including, 4)
console.log(word[0]);            // "M" (one letter)

const parts = "zero filter dad".split(" "); // ["zero", "filter", "dad"]
console.log(parts.join("-"));               // "zero-filter-dad"
```

`split` turns text into an array, so you can use everything you learned about arrays. `join` turns an array back into text.

If the text has double spaces, `split(" ")` gives empty strings `""` in the array. Remove them with `.filter(w => w !== "")`.

## Template literals

Use backticks (`` ` ``) instead of quote marks, and put any value inside `${ }`:

```
const name = "Sam";
const count = 12;
console.log(`Welcome, ${name}! You are follower #${count}.`);
// Welcome, Sam! You are follower #12.
```

This is much easier to read than `"Welcome, " + name + "! ..."`.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
