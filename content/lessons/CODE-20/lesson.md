# Level 20: Boss level 2: build a chat bot

Final boss of Part 2. You will build the brain of a stream chat bot: it reads chat messages, understands commands, and keeps track of points. Everything from both parts comes together here.

## Plan before you code

A chat bot sounds big. Break it into small helpers:

1. Read one message and work out if it is a command (`parseCommand`).
2. Count who chats the most (`topChatters`).
3. Run the commands and keep score (`pointsBot`).

Each challenge builds one piece. Test each piece before moving on.

## Keep state in an object

The bot remembers points per user in an object, using the user name as the key:

```
const points = {};
points["sam"] = (points["sam"] || 0) + 1; // start at 0 if sam is new
```

`Object.keys(points)` gives you every user name as an array, ready to sort.

## Think about edge cases

Before you run the tests, ask yourself:

- What if a message has extra spaces?
- What if someone gives away more points than they have?
- What if a command is missing a value, like `!give sam`?
- What if there are no messages at all?

Good code has an answer for each one.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
