# Build a creator analytics CSV summary calculator

YouTube Studio lets you export video stats as a CSV file with columns like `video_id`, `title`, `impressions`, `clicks`, `views`, `watch_time_sec`, and `duration_sec`. Raw exports often include zero-impression drafts, blank or broken cells, and video titles that contain commas. In this capstone, you will use Python's `csv` and `io.StringIO` standard library modules to turn raw CSV text into accurate channel KPIs without ever crashing on divide-by-zero.

## Read CSV text safely with csv.DictReader and io.StringIO

Never parse CSV files with `line.split(",")`. If a video is titled `"OBS, Mic, & Lights"`, splitting on commas breaks the title into three separate columns and shifts every number to the wrong field.

Instead, wrap the CSV text in `io.StringIO` so `csv.DictReader` can read it right in memory:

```python
import csv
import io

reader = csv.DictReader(io.StringIO(csv_text.strip()))
for row in reader:
    print(row["title"], row["views"])
```

Remember that `csv.DictReader` always gives you **strings**. You must convert numeric fields with `int(...)` before adding or dividing, or `"100" + "50"` will produce `"10050"`.

![Pipeline diagram showing CSV text flowing through io.StringIO, csv.DictReader, safe integer casting, safe_div, and weighted channel totals](media/csv-analytics-pipeline.svg)

## Guard every division with safe_div

Brand-new uploads and corrupted rows often have `0` impressions, `0` views, or `0` duration. A single `clicks / impressions` crashes your entire report with `ZeroDivisionError`.

Start by writing a tiny guard helper:

```python
def safe_div(numerator, denominator, default=0.0):
    if denominator <= 0:
        return default
    return numerator / denominator
```

Now every metric stays safe even when a row has zeros.

## Calculate per-video CTR, AVD, and retention

As of December 2026, YouTube Help defines three core performance metrics:

1. **CTR (Click-Through Rate)**: `(clicks / impressions) * 100`. An impression counts when a thumbnail is shown for more than 1 second with at least 50 percent visible on YouTube surfaces, and typical channel CTR ranges around 2 to 10 percent.
2. **AVD (Average View Duration)**: `watch_time_sec / views`.
3. **Retention percentage (Average Percentage Viewed)**: `(avd_sec / duration_sec) * 100`. Notice that retention can **exceed 100 percent** when viewers replay sections or loop a Short, so do not cap it at 100.

In `score_video_row(row)`, validate that all required fields exist and that `impressions`, `clicks`, `views`, `watch_time_sec`, and `duration_sec` parse to non-negative integers. If any field is missing or non-numeric, raise `ValueError("Invalid row")`. Round `ctr_pct`, `avd_sec`, and `retention_pct` to 2 decimal places.

## Compute weighted channel totals

One of the most common analytics bugs is averaging each video's CTR to find the channel CTR.

Suppose Video A has 100 impressions and 10 clicks (10 percent CTR), while Video B has 10,000 impressions and 200 clicks (2 percent CTR):

- The **unweighted** average `(10 + 2) / 2` reports **6.0 percent**, which is misleading.
- The **weighted** total `(10 + 200) / (100 + 10,000) * 100` reports **2.08 percent**, which reflects real viewer behavior.

![Comparison chart showing why weighted CTR (210 / 10100 = 2.08%) is accurate while unweighted average ((10% + 2%) / 2 = 6.0%) misleads](media/weighted-vs-unweighted-ctr.svg)

In `analyze_creator_csv(csv_text)`, track `total_impressions`, `total_clicks`, `total_views`, and `total_watch_time` across all valid rows. Skip any row where `score_video_row` raises `ValueError` and append its 1-based data row number to `skipped_rows`.

## Try it: build the CSV analytics calculator

Scroll down to **Code challenges** and complete all three Python challenges:

1. **Safe division**: write `safe_div(numerator, denominator, default=0.0)` to return `default` whenever `denominator <= 0`.
2. **Score one video row**: write `score_video_row(row)` to validate, convert strings to integers, and return the scored video dictionary.
3. **Analyze a full CSV**: write `analyze_creator_csv(csv_text)` using `csv.DictReader` and `io.StringIO` to skip bad rows, compute weighted channel totals, and find `top_by_ctr`.

Press **Run tests** after each challenge until every test passes.

## Common mistakes

- **Using `line.split(",")`.** Quoted titles like `"OBS, Mic, & Lights"` will break your columns. Always use `csv.DictReader`.
- **Averaging per-video CTRs for channel totals.** Always sum raw clicks and raw impressions first, then divide once.
- **Forgetting to convert CSV strings to `int`.** Every value from `csv.DictReader` starts as a `str`, so cast before doing math.
- **Capping retention at 100 percent.** Looped Shorts legitimately reach over 100 percent retention; keep the true calculated value.
