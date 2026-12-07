# Build a YouTube title, description, and hashtag checker

Before every upload, creators paste titles, links, and hashtags into YouTube Studio. One stray `<` or `>` character can break a YouTube Data API upload, a description over 5,000 characters fails validation, and adding more than 60 hashtags causes YouTube to ignore every hashtag on the video. In this capstone, you will build a Python tool that cleans text, formats hashtags, and checks an upload package before it goes live.

## Know YouTube's official metadata limits

As of December 2026, the YouTube Data API v3 `videos` resource and YouTube Help enforce these limits:

- **Title (`snippet.title`)**: maximum **100 characters**, valid UTF-8 except `<` and `>`.
- **Description (`snippet.description`)**: maximum **5,000 characters** (be mindful of multi-byte UTF-8 characters like emoji), valid UTF-8 except `<` and `>`.
- **Tags list (`snippet.tags`)**: maximum **500 characters** combined, including commas and quotes around multi-word tags.
- **Hashtags**: no spaces allowed inside a hashtag, up to the **first 3** hashtags in the description may show above the video title, and **more than 60 hashtags** causes YouTube to ignore all hashtags on that video.
- **Above-the-fold preview**: roughly the first **150 to 160 characters** of your description appear before the viewer clicks **Show more**.

![Diagram of YouTube upload limits: 100 char title, 155 char fold, 5000 char description, 60 hashtag ceiling, and no angle brackets](media/youtube-limits-card.svg)

## Sanitize text without destroying paragraphs

A common bug when cleaning descriptions is calling `" ".join(text.split())`. That removes extra spaces, but it also flattens every newline into one giant paragraph.

Instead, clean the text line by line:

1. Replace `<` and `>` with empty strings `""`.
2. Split the text into lines using `splitlines()`.
3. On each line, collapse repeated spaces and tabs with `" ".join(line.split())`.
4. Join the cleaned lines back with `"\n"` and strip leading and trailing whitespace from the final result.

```python
def sanitize_youtube_text(text):
    cleaned = text.replace("<", "").replace(">", "")
    lines = [" ".join(line.split()) for line in cleaned.splitlines()]
    return "\n".join(lines).strip()
```

This keeps intentional paragraph breaks while stripping forbidden angle brackets and stray double spaces.

## Clean and deduplicate hashtags

YouTube hashtags break as soon as they hit a space. Writing `#two words` only links `#two` and leaves `words` as plain text.

To clean a list of raw tags in `format_hashtags(raw_tags, max_tags=3)`:

1. Loop through each string in `raw_tags`.
2. Keep only letters, digits, and underscores (`ch.isalnum() or ch == "_"`) so spaces, `#`, and punctuation are removed cleanly.
3. Skip the item if nothing is left after cleaning.
4. Lowercase the cleaned word and prepend `"#"`.
5. Track seen tags in a `set` so `"gaming setup"` and `"#GamingSetup"` produce only one `"#gamingsetup"`, keeping the first-seen order.
6. Clamp the final list length to `min(max_tags, 60)` (or return `[]` if `max_tags <= 0`).

## Assemble and validate the full metadata package

Your third function `build_metadata_package(title, hook, links, hashtags)` combines sanitization, hashtag formatting, and rule validation into one dictionary.

![Flow diagram showing title, hook, links, and hashtags passing through sanitize, hashtag cleanup, and limit checks into a validated package](media/metadata-pipeline.svg)

Follow these steps:

1. Sanitize `title` and `hook` with `sanitize_youtube_text`.
2. Format each `[label, url]` pair in `links` as `f"{clean_label}: {clean_url}"`, skipping pairs where both are empty, and join them with `"\n"`.
3. Clean and deduplicate all hashtags without clamping to 60 yet so you can detect when the creator passed more than 60 unique tags.
4. Join the non-empty sections (`clean_hook`, `links_block`, and `" ".join(clean_tags)`) with `"\n\n"` to form `description`.
5. Collect warnings for empty title, title over 100 characters, opening hook over 155 characters, description over 5,000 characters, over 60 hashtags, or 4 to 60 hashtags (noting only the first 3 show above the title).
6. Mark `"valid"` as `True` only when the title is 1 to 100 characters, description is at most 5,000 characters, and unique hashtags are at most 60.

## Try it: build the metadata checker

Scroll down to **Code challenges** and complete all three Python challenges:

1. **Sanitize YouTube text**: write `sanitize_youtube_text(text)` to strip `<` and `>` and collapse spaces per line while preserving newlines.
2. **Format hashtags**: write `format_hashtags(raw_tags, max_tags=3)` to strip spaces/punctuation, deduplicate case-insensitively, and enforce the 60-tag hard cap.
3. **Build metadata package**: write `build_metadata_package(title, hook, links, hashtags)` to assemble the upload text, lengths, warnings, and validity flag.

Run tests after each edit until all checks pass.

## Common mistakes

- **Flattening newlines with `text.split()`.** Always split by lines first so your description keeps its paragraphs and link list.
- **Keeping both `#OBS` and `#obs`.** Lowercase tags before checking your `seen` set so duplicates never slip through.
- **Checking raw list length for the 60-hashtag rule.** Blank strings like `"   "` and duplicates should be removed before counting tags.
- **Forgetting to check the opening hook length.** A 200-character intro hides your main point below YouTube's Show more fold.
