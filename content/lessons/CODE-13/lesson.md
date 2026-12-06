# Level 13: Saving data as text: JSON

Programs need to save data and send it to other programs. Almost all of them use the same text format: JSON. Even the lessons in this Academy are stored as JSON files.

## What JSON is

JSON (JavaScript Object Notation) is text that looks like JavaScript objects and arrays:

```
{"title": "Speedrun", "viewers": 30, "live": true, "tags": ["fps", "chill"]}
```

The rules are strict:

- Keys must be in **double** quote marks.
- Text values use double quote marks too.
- No trailing comma after the last item, and no comments.

## JSON.stringify: object to text

```
const settings = { volume: 80, muted: false };
const text = JSON.stringify(settings);
console.log(text); // {"volume":80,"muted":false}
```

Now `text` is a plain string you could save in a file or send over the internet.

## JSON.parse: text to object

```
const text = '{"volume":80,"muted":false}';
const settings = JSON.parse(text);
console.log(settings.volume); // 80
```

If the text is not valid JSON, `JSON.parse` throws a **SyntaxError**. Level 15 shows how to catch that.

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
