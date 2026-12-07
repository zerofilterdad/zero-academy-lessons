# Style and export captions in free tools

Short-form creators love animated captions, but flashy styles can backfire if they flash too fast, lose contrast, or lock out viewers who rely on accessible text. In this lesson you will compare the three main caption styles, build them in CapCut and DaVinci Resolve (free), and learn how SRT and WebVTT files work.

## Caption styles and when they hurt accessibility

Not every trendy caption style reads equally well.

![Comparison of Standard 2-Line, Karaoke Highlight, and Word-by-Word Pop caption styles with accessibility trade-offs](media/caption-styles-compare.svg)

- **Standard 2-line captions:** The most accessible choice. Viewers can read whole phrases calmly and still watch the action.
- **Karaoke highlight:** Keeps the full phrase on screen while highlighting each spoken word in time. It reads much better than word-by-word pop, and you can even build it accessibly inside WebVTT with inline timestamps. Just make sure the **highlight color also passes 4.5:1 contrast**.
- **Word-by-word pop:** Flashes one or two words at a time. It adds heavy motion and can easily push past **20 cps**, making it hard to read for many viewers. Use it only as **open-caption styling** on short clips, and still upload a clean standard SRT or VTT closed caption track whenever the platform supports it.

Watch out for **flashing animations**: avoid rapid strobing effects so you stay safely under WCAG's three-flashes guidance (SC 2.3.1).

## Speaker labels, colors, and emphasis

When two people talk or a big moment hits, keep cues clear without clutter:

- **Speaker IDs and sounds:** Per Netflix SDH rules, put speaker names and meaningful sound effects in **lowercase `[brackets]`** (such as `[alex]` or `[door slams]`). When two speakers share one subtitle block, put each on its own line starting with a dash and no space (`-Ready?` / `-Go now.`).
- **Speaker colors:** Give each speaker one consistent color, but **never rely on color alone**—colorblind viewers need `[Name]` labels or consistent placement too.
- **Keyword emphasis:** Emphasize **at most one keyword per caption** so the viewer's eye knows where to land. Reserve ALL CAPS for shouting or short 1 to 3 word hooks.
- **Emoji:** Keep emoji **out of closed captions** (SRT/VTT), because screen readers may read them aloud awkwardly or players may show empty boxes.

## Make captions in CapCut Desktop and DaVinci Resolve (free)

### CapCut Desktop (free)

1. Go to **Text > Auto captions**, choose the language and audio source, and click **Generate** (menu location can vary by version).
2. Batch-edit the transcript against your audio: fix proper nouns, numbers, homophones, speaker changes, and `[sound]` tags.
3. Optional toggles in CapCut include **Auto highlight keywords** and **Identify filler words**; transcription, timing, and word highlighting are separate controls.
4. Set a clean base style: sans-serif font, roughly 6 to 7 percent of frame height, white text, and a dark translucent box (around 60 percent opacity).
5. Apply a **Highlight** or **Karaoke** preset (exact label names vary by version—check the preview). CapCut's own guidance recommends keeping entrances and exits subtle and using few per-word effects.
6. Move the captions into your 9:16 safe area, and export an SRT if your version allows it.

### DaVinci Resolve (free)

1. Note the edition limit first: **Timeline > AI Tools > Create Subtitles from Audio** is **Studio-only**. The free version does not include AI auto-transcription.
2. In Resolve free, either add a subtitle track manually (right-click a track header to add a subtitle track; exact menu wording varies by version) or **import an `.srt` file**.
3. Style the track in the **Inspector** (font, size, drop shadow, or background box).
4. For animated open captions in Resolve free, use a **Text+** title from **Effects > Titles** (which opens in Fusion).
5. To export subtitles, right-click the subtitle track and choose **Export Subtitle** (note that free-version SRT export availability can vary by build—check your build before relying on it).

## SRT vs WebVTT formats

**SRT** (SubRip Text) is a simple, widely supported de facto format with no formal specification. **WebVTT** (`text/vtt`) is the W3C web standard.

![Side-by-side comparison of SRT and WebVTT file structure highlighting header, timestamp punctuation, and speaker tags](media/srt-vs-vtt-anatomy.svg)

Here is a small **SRT** example (notice the **comma** before milliseconds):

```text
1
00:00:01,000 --> 00:00:03,500
[crowd cheering]
Three seconds left on the clock!

2
00:00:03,600 --> 00:00:06,200
Watch this final play.
```

Here is the same clip in **WebVTT** (notice the `WEBVTT` header, **full stop** before exactly 3 millisecond digits, `<v Name>` speaker tag, `<c.yellow>` built-in color class, and inline karaoke timestamp `<00:00:04.500>`):

```text
WEBVTT

00:00:01.000 --> 00:00:03.500
[crowd cheering]
<v PixelPanda>Three seconds left on the clock!

00:00:03.600 --> 00:00:06.200
<v PixelPanda><c.yellow>Watch</c> <00:00:04.500>this final play.
```

Key WebVTT rules from the W3C specification:

- Always start with `WEBVTT` followed by a blank line, saved as **UTF-8**.
- Use `[hh:]mm:ss.mmm` with a **full stop** (never a comma), and make sure cue start times never decrease.
- Built-in color classes include `white`, `lime`, `cyan`, `red`, `yellow`, `magenta`, `blue`, and `black`, plus `bg_` background versions, and you can add a `STYLE` block with `::cue` CSS.

## Try it

Compare styles and write a clean WebVTT file yourself.

1. Open the **Captions Lab** below with the sample `[crowd cheering] Three seconds left - watch this final play!`
2. Switch between **standard**, **karaoke highlight**, and **word-by-word pop** styles and watch how each affects readability and contrast.
3. Open **Notepad** and type a 3-cue **SRT** file using comma timestamps (`00:00:01,000 --> 00:00:03,500`).
4. Save a second copy as `.vtt`: add `WEBVTT` and a blank line at the top, change every timestamp comma to a full stop, and add `<v NightOwlGG>` before the speaker's line.

You should now be able to style open captions cleanly AND ship an accessible closed-caption file alongside them.

## Common mistakes

- **Leaving SRT commas inside a `.vtt` file:** WebVTT requires a full stop before milliseconds; commas make the cue invalid.
- **Animating every single word with bounces and flashes:** Heavy per-word effects tire viewers out and risk breaking accessibility guidance.
- **Identifying speakers by color alone:** Always pair color with `[bracket]` labels or consistent screen position.
- **Skipping the mute test:** Always watch your finished clip on mute from start to finish before uploading.
