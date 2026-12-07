# Build a chat command and cooldown engine

Every livestream chat bot handles commands like `!discord`, `!lurk`, or `!shoutout PixelPanda`. Without cooldowns, chat turns into spam in seconds; without input cleanup, a clever viewer can trick a bot into echoing `/ban` or `/timeout`. In this JavaScript capstone, you will build a deterministic command parser and cooldown engine using `Map` and injected timestamps (`nowMs`).

## Why chat bots use Map and injected time

Two design habits separate reliable bots from fragile ones:

1. **Use `new Map()` instead of plain objects `{}` for dynamic keys.** Usernames and command names come from strangers on the internet. A plain object inherits keys like `constructor`, `toString`, and `__proto__` from `Object.prototype`, which causes strange bugs when a viewer picks one of those names. `Map` has no prototype key collisions.
2. **Pass `nowMs` as an argument instead of calling `Date.now()`.** When time is passed in, you can test a 15-second cooldown in less than a millisecond with 100 percent repeatable results.

## Parse commands and block slash-command injection

When a chat message arrives, `parseCommand(message, prefix = "!")` extracts the command and cleans every argument:

1. Trim leading and trailing whitespace with `.trim()`.
2. Return `null` if the trimmed message does not start with `prefix`, or if nothing follows `prefix` (like `"!"` or `"!   "`).
3. Split the message on one or more whitespace characters using `.split(/\s+/)`.
4. Pull the command name from the first token by removing `prefix` and converting to lowercase (`"!DiScOrD"` becomes `"discord"`).
5. Sanitize each remaining argument: strip ASCII control characters (`[\x00-\x1f\x7f]`), strip leading `/` or `.` characters (so `!echo /timeout @viewer` cannot inject a chat slash command), truncate to 100 characters, and drop empty results.
6. Return `{ command, args, rawArgs: args.join(" ") }`.

```javascript
const cleanArg = token
  .replace(/[\x00-\x1f\x7f]/g, "")
  .replace(/^[/.]+/, "")
  .slice(0, 100);
```

## Check global and per-user cooldowns cleanly

A chat command usually has two timers:

- **Global cooldown**: prevents **anyone** from firing `!discord` again for 5,000 ms.
- **Per-user cooldown**: prevents the **same viewer** from firing `!dice` again for 15,000 ms.

![Flowchart showing message parsing, mod bypass check, global Map cooldown check, per-user Map cooldown check, and execution](media/command-cooldown-flow.svg)

Always check cooldowns in this exact order:

1. If `isModBypass` is `true`, allow immediately (`{ allowed: true, reason: "OK", retryAfterMs: 0 }`).
2. Check global cooldown: if `lastGlobalMs !== null && lastGlobalMs !== undefined`, compute `elapsed = nowMs - lastGlobalMs`. If `elapsed < globalCooldownMs`, block with `reason: "GLOBAL_COOLDOWN"` and `retryAfterMs: globalCooldownMs - elapsed`.
3. Check per-user cooldown the same way: if `elapsed < userCooldownMs`, block with `reason: "USER_COOLDOWN"` and `retryAfterMs: userCooldownMs - elapsed`.
4. Otherwise, allow. Notice that when `elapsed === cooldownMs`, the cooldown has finished and the command is allowed.

![Timeline showing User A at t=1000, User B blocked at t=3000 by global cooldown, User B allowed at t=6000, and User A blocked at t=12000 by user cooldown](media/cooldown-timeline.svg)

## Wire the full session runner with Map

In `runChatSession(commandsConfig, events)`, store registered commands in a `Map`, global timestamps in `new Map()` keyed by `command`, and per-user timestamps in `new Map()` keyed by `` `${command}:${userId}` ``.

For each event `{ userId, role, message, nowMs }`:

1. Call `parseCommand(message)`. If `null`, push `{ ok: false, reason: "NOT_A_COMMAND", retryAfterMs: 0 }`.
2. Look up the command in your commands `Map`. If missing, push `{ ok: false, reason: "UNKNOWN_COMMAND", retryAfterMs: 0 }`.
3. Check if `cmd.modBypass && (role === "mod" || role === "broadcaster")`.
4. Evaluate cooldowns. If blocked, push `{ ok: false, reason, retryAfterMs }` and do **not** update any timestamps.
5. If allowed, build the response by replacing `{user}` with `userId` and `{args}` with `parsed.rawArgs`. Update both `globalLast` and `userLast` to `nowMs` (when not using mod bypass), and push `{ ok: true, response }`.

## Try it: build the chat command engine

Scroll down to **Code challenges** and solve all three JavaScript challenges:

1. **Parse chat commands**: write `parseCommand(message, prefix = "!")` with case-insensitive command names and slash-command argument cleanup.
2. **Evaluate cooldowns**: write `evaluateCooldown(lastGlobalMs, lastUserMs, nowMs, globalCooldownMs, userCooldownMs, isModBypass)` handling `0` timestamps and exact boundaries.
3. **Run a chat session**: write `runChatSession(commandsConfig, events)` using `Map` for commands, global timers, and per-user timers.

Press **Run tests** after each challenge until every check passes.

## Common mistakes

- **Using `if (lastUsed)` instead of `if (lastUsed !== undefined && lastUsed !== null)`.** In JavaScript, `0` is falsy, so a command run at `nowMs = 0` gets ignored if you write `if (lastUsed)`.
- **Storing timers on a plain `{}` object.** A viewer named `"constructor"` or `"__proto__"` can break plain-object lookups. Always use `new Map()`.
- **Updating cooldown timestamps on rejected messages.** Only record `nowMs` in your maps when the command actually succeeds.
- **Using `<=` instead of `<` for cooldown checks.** If a 5,000 ms cooldown started at `t = 1000`, calling it at `t = 6000` (`6000 - 1000 === 5000`) must succeed.
