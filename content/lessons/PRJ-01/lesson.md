# Build a stream timestamp and YouTube chapter logger

During a long livestream, you drop quick notes like `01:05:12 Boss clutch` or `0:45 Gear setup` so you can find highlights later. Before uploading the replay to YouTube, those messy notes need to be parsed, sorted, formatted cleanly, and checked against YouTube's chapter rules. In this capstone, you will build a three-part Python tool that turns raw stream markers into a paste-ready YouTube chapter block.

## Why YouTube chapters fail silently

YouTube lets manual timestamps in your video description override automatic chapters. However, if your list breaks even one official rule, YouTube ignores the whole chapter bar without showing a loud error.

As of December 2026, YouTube's official Video Chapters rules require all three of these conditions:

1. The first timestamp must start at `00:00` (zero seconds).
2. The video must have at least **3 timestamps** listed in ascending order.
3. Every individual chapter must be at least **10 seconds** long, including the gap between the last chapter and the end of the video when you know the video length.

![Timeline showing the three YouTube Video Chapters rules: 00:00 start, minimum 3 chapters, and minimum 10 second gap](media/chapter-rules.svg)

Checking these rules in Python before you paste into YouTube Studio catches missing intros, duplicate timestamps, and sub-10-second gaps immediately.

## Parse timestamps into integer seconds

Raw notes are unpredictable. One marker might say `"0:45"`, another `"02:30"`, and a third `"1:05:09"`. If you try to sort those as text, `"10:00"` sorts before `"2:00"` because `"1"` comes before `"2"` alphabetically.

Converting every timestamp to total integer seconds solves sorting and duration math at the same time:

1. Strip leading and trailing spaces from the string and split on `":"`.
2. Accept only 2 parts (`MM:SS`) or 3 parts (`HH:MM:SS`).
3. Convert each part to an integer inside a `try` / `except ValueError` block.
4. Reject negative numbers, and reject `minutes >= 60` or `seconds >= 60`.
5. Compute `hours * 3600 + minutes * 60 + seconds`.

```python
def parse_timestamp(ts):
    parts = ts.strip().split(":")
    if len(parts) not in (2, 3):
        raise ValueError("Invalid timestamp")
```

When a creator types `"01:75"` or `"abc"` by accident, raising `ValueError("Invalid timestamp")` stops bad data right at the door.

## Format seconds with zero-padded f-strings

Once your math is done in integer seconds, you turn numbers back into clean clock labels. Python's format specification mini-language makes zero-padding one short expression:

- `f"{minutes:02d}:{seconds:02d}"` formats `5` as `05` and `45` as `45`.
- `f"{hours:02d}:{minutes:02d}:{seconds:02d}"` handles streams that run an hour or longer.

Use integer division `//` and remainder `%` to split total seconds:

```python
hours = total_seconds // 3600
minutes = (total_seconds % 3600) // 60
seconds = total_seconds % 60
```

If `total_seconds < 0`, raise `ValueError("Seconds cannot be negative")`. When `total_seconds >= 3600` or `force_hours` is `True`, return `HH:MM:SS`; otherwise return `MM:SS`.

## Combine parsing, sorting, and rule checks

Your final function `build_youtube_chapters(markers, video_duration=None)` ties everything together into a clean pipeline.

![Pipeline diagram showing raw markers parsed to seconds, sorted, validated against YouTube rules, and formatted into text](media/chapter-pipeline.svg)

Follow these steps in order:

1. Loop over each `[ts, label]` pair in `markers`, strip whitespace from `label`, and skip pairs whose label is empty.
2. Parse `ts` with `parse_timestamp(ts)` and store `(seconds, clean_label)`.
3. Sort the list by `seconds` ascending.
4. Run the YouTube rule checks and collect any error messages in a list.
5. Check whether any chapter (or `video_duration`) is `>= 3600` seconds so every line uses a consistent format (`HH:MM:SS` for long VODs, `MM:SS` for shorter videos).
6. Return a dictionary with `"valid"`, `"errors"`, and `"text"`.

## Try it: build the chapter logger

Scroll down to **Code challenges** and complete all three Python challenges in order:

1. **Parse timestamps**: write `parse_timestamp(ts)` to convert `"MM:SS"` and `"HH:MM:SS"` strings into integer seconds and raise `ValueError("Invalid timestamp")` on bad input.
2. **Format timestamps**: write `format_timestamp(total_seconds, force_hours=False)` to output zero-padded clock strings and reject negative numbers.
3. **Build YouTube chapters**: write `build_youtube_chapters(markers, video_duration=None)` to sort markers, check all YouTube rules, and return the validated chapter dictionary.

Press **Run tests** after each challenge until every test turns green.

## Common mistakes

- **Sorting timestamp strings alphabetically.** `"10:00"` comes before `"2:00"` in string order. Always convert to integer seconds before calling `sorted()`.
- **Forgetting to check for duplicate timestamps.** Two markers both at `"00:00"` have a 0-second gap, which breaks the 10-second minimum rule.
- **Skipping the range check on minutes and seconds.** `int("75")` succeeds without error unless you explicitly check `0 <= seconds < 60` and `0 <= minutes < 60`.
- **Mixing `MM:SS` and `HH:MM:SS` in a long VOD.** Decide `force_hours` once for the whole chapter list so every line aligns cleanly.
