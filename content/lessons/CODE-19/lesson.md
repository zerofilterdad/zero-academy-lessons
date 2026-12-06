# Level 19: Waiting for things: async and await

Loading a web page, reading a file, asking a server for viewer counts: these take time. JavaScript does not freeze while it waits. It uses promises, and async and await make them easy to write.

## Promises: a value that comes later

A **promise** is a placeholder for a result that is not ready yet. Later it either **resolves** (succeeds, with a value) or **rejects** (fails, with an error).

In these challenges, `fetchChannel(name)` pretends to ask a server about a channel. It returns a promise, not the data itself.

## async and await

Mark a function `async`, then use `await` to wait for a promise:

```
async function showViewers(name) {
  const channel = await fetchChannel(name); // waits here
  return channel.viewers;
}
```

- `await` only works inside an `async` function.
- An `async` function always returns a promise. Whoever calls it uses `await` too.
- To wait for several at once: `const results = await Promise.all([fetchChannel("a"), fetchChannel("b")]);`

## When a promise fails

If the promise rejects, `await` throws the error. Catch it with the `try`/`catch` you learned in Level 15:

```
try {
  const channel = await fetchChannel("nobody");
} catch (error) {
  console.log(error.message); // No channel called nobody
}
```

## Pass the code challenges

Scroll down to **Code challenges**. Type your code in the editor and press **Run tests**.

- A green ✓ means that test passed. A red ✗ shows what your code gave and what was expected.
- Wrong answers cost nothing. Change your code and run the tests again as many times as you like.
- Stuck? Open **Hint** under the challenge.

Pass every challenge, tick every step and get every quiz question right to finish this level and unlock the next one.
