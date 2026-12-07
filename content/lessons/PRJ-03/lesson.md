# Build a safe video filename and folder organizer

Game titles and stream names are full of colons, slashes, question marks, and extra spaces. If a script tries to save a recording as `Halo: Part 1/2?.mp4` or `CON.mp4` on Windows, the export crashes or breaks folder sync. In this capstone, you will build a Python filename sanitizer and folder path planner that follows Microsoft's official Windows naming rules in memory without touching your disk.

## Learn the five Windows filename rules

As of December 2026, Microsoft Learn documents five strict rules for Windows filenames and folder names:

1. **Nine forbidden printable characters**: `<`, `>`, `:`, `"`, `/`, `\`, `|`, `?`, and `*`.
2. **Forbidden control characters**: ASCII codes `0` through `31` (`\x00` through `\x1f`), including tabs and newlines.
3. **Reserved device names (case-insensitive)**: `CON`, `PRN`, `AUX`, `NUL`, `COM1` through `COM9`, `LPT1` through `LPT9`, plus the superscript forms `COM¹`, `COM²`, `COM³`, `LPT¹`, `LPT²`, and `LPT³`. Adding an extension does **not** bypass this rule, so `con.mp4` and `NUL.tar.gz` are both invalid.
4. **No trailing spaces or periods**: a file or folder name must never end with a space or `.` (a leading dot like `.temp` is allowed).
5. **Path length limit (`MAX_PATH`)**: standard Windows paths cap at **260 characters** unless long-path support is enabled, so keeping each filename under 120 characters prevents deep folder trees from overflowing.

![Visual reference card showing the 5 Windows filename rules: 9 forbidden symbols, control chars, reserved device names, no trailing space or dot, and 260-char MAX_PATH](media/windows-filename-rules.svg)

## Detect Windows reserved names accurately

Checking reserved names trips up many developers in two opposite ways:

- Comparing the full filename `"con.mp4"` against `{"CON", "NUL", ...}` misses the bug because `".mp4"` is still attached.
- Using `.startswith("CON")` falsely blocks safe filenames like `"Console_Review.mp4"`.

To check accurately in `is_reserved_name(name)`:

1. Strip leading and trailing spaces and periods from `name`.
2. Take the base stem **before the first dot**: `base = cleaned.split(".", 1)[0].strip(" .").upper()`.
3. Return `base in RESERVED_NAMES`.

That catches `"con.mp4"`, `"NUL.tar.gz"`, and `"LPT1"` while leaving `"Console_Review.mp4"` and `"auxiliary.mkv"` untouched.

## Sanitize filenames step by step

When cleaning a raw filename in `sanitize_filename(name, replacement="_", max_length=120)`, the order of operations matters:

1. Trim trailing spaces and periods from `name`.
2. Split off the extension after the last `.` (only when `.` is present and not at index 0) and clean the extension characters.
3. Replace every forbidden printable character and every ASCII control character (`ord(ch) < 32`) in the stem with `replacement`.
4. Collapse repeated `replacement` characters (for example `"___"` becomes `"_"`).
5. Strip leading and trailing spaces, trailing periods, and leading or trailing `replacement` characters from the stem.
6. If the stem is now empty (such as from `"***???.mp4"`), fall back to `"untitled"`.
7. If `is_reserved_name(stem)` is `True`, prefix the stem with `"_"` (so `"con.mp4"` becomes `"_con.mp4"`).
8. Truncate the stem so `len(stem) + len(ext) <= max_length`, then strip trailing spaces and periods again in case slicing landed on a dot.

```python
max_stem = max(1, max_length - len(ext))
stem = stem[:max_stem].rstrip(" .")
if not stem:
    stem = "untitled"
```

## Plan consistent archive folder paths

Clean filenames are even better when paired with a predictable folder tree. Your third function `plan_video_path(date_str, game, title, ext=".mp4")` turns a recording date, game name, and clip title into a forward-slash relative path:

```
2026/2026-12/Space_Quest/2026-12-06_Boss_Clutch.mp4
```

![Folder tree diagram showing how date, sanitized game folder, and sanitized clip filename combine into a normalized archive path](media/video-folder-tree.svg)

Validate `date_str` first: it must match `YYYY-MM-DD` with a 4-digit year, month `01` to `12`, and day `01` to `31`. If it does not, raise `ValueError("Invalid date")`. Then sanitize `game` and `title` with your Windows-safe rules so neither folder names nor filenames can crash an export script.

## Try it: build the filename and folder organizer

Scroll down to **Code challenges** and complete all three Python challenges:

1. **Check reserved names**: write `is_reserved_name(name)` to detect Windows reserved device names before the first dot without flagging normal words.
2. **Sanitize filenames**: write `sanitize_filename(name, replacement="_", max_length=120)` to clean forbidden chars, control chars, reserved names, trailing dots, and overlong stems.
3. **Plan video paths**: write `plan_video_path(date_str, game, title, ext=".mp4")` to validate the date and return `{YYYY}/{YYYY-MM}/{safe_game}/{date_str}_{safe_title}{ext}`.

Run tests after each step until all checks pass.

## Common mistakes

- **Skipping the dot split on reserved names.** `"NUL.tar.gz"` is illegal on Windows even though it has two dots. Always check the part before the first dot.
- **Not handling ASCII control characters.** Copied stream titles often contain stray `\n` or `\t` characters (`ord(ch) < 32`), which Windows rejects.
- **Forgetting to re-strip after truncation.** Cutting `"my.vi.clip"` to 6 characters leaves `"my.vi."`, which ends with a forbidden trailing period unless you call `.rstrip(" .")` afterward.
- **Accepting invalid dates like `"2026-13-40"`.** Check that month is `1..12` and day is `1..31` before building the archive path.
