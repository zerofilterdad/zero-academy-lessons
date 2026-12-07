# Design overlays, emotes, and badges that read at tiny sizes

An emote that looks awesome zoomed in on your monitor often turns into an unreadable smudge inside Twitch chat. Heavy stream borders can also block health bars, minimaps, and subtitles. In this lesson, you will follow Twitch's exact official file specs and use simple miniaturization rules to design crisp emotes, badges, and clean overlays.

## Official Twitch upload specs (verified technical rules)

The file dimensions, formats, and limits below are **official Twitch requirements** from the [Twitch Emote Formatting Guide](https://help.twitch.tv/s/article/emote-formatting-requirements), [Animated Emotes Guide](https://help.twitch.tv/s/article/animated-emotes), and [Subscriber Badge Guide](https://help.twitch.tv/s/article/subscriber-badge-guide).

### Static emotes

- **Format:** `.png` with a **fully transparent background**, exact `1:1` square.
- **Auto-Resize mode (recommended):** Upload 1 file between `112x112px` and `4096x4096px`, max **1 MB**. Twitch automatically creates the `28x28px`, `56x56px`, and `112x112px` versions.
- **Manual mode:** Upload 3 separate files at `28x28px`, `56x56px`, and `112x112px` (use Manual mode mainly if you hand-hint pixel art at `28px`; Manual mode has smaller per-file size caps than Auto-Resize).
- **Content policy:** All emotes must follow the [Twitch Emote Guidelines](https://safety.twitch.tv/s/article/Emote-Guidelines) (no hate speech, harassment, or prohibited imagery).

### Animated emotes

- **Format:** `.gif`, `1:1` square (transparency supported).
- **Auto-Resize mode:** 1 file between `112x112px` and `4096x4096px`, max **1 MB**.
- **Manual mode:** 3 files at `28x28px`, `56x56px`, and `112x112px`, max **512 KB** per file.
- **Safety and frame limits:** Maximum **60 frames**, and the animation **must not flash or flicker more than 3 times in a 1-second period** for photosensitivity safety.

### Subscriber badges

- **Format:** `.png` with a **fully transparent background**, `1:1` square.
- **Manual mode only (no Auto-Resize):** You must upload all 3 exact sizes: **`18x18px`**, **`36x36px`**, and **`72x72px`**.
- **Max file size:** **25 KB** per file, uploaded for each tenure milestone (Base, 2-Month, 3-Month, 6-Month, and higher).

![Diagram showing Twitch upload sizes and actual chat display scale for emotes and subscriber badges](media/emote-badge-sizes.svg)

## Design for extreme miniaturization (`28x28px` and `18x18px`)

The rules below are **design craft guidance** for keeping small graphics readable in live chat. In Twitch chat, emotes appear at **`28x28px`** and subscriber badges appear next to usernames at **`18x18px`**.

1. **Run the zoom-out test while drawing:** Keep a `1:1` actual-size preview window open at `28x28px` or `18x18px` as you work.
2. **Start with a bold silhouette:** Fill **85% to 95%** of the square canvas. Empty transparent margins around the outside shrink your art even further.
3. **Use thick lines and exaggerated shapes:** Simplify facial expressions and use chunky outlines. Thin `1px` details blur into gray mush when scaled down.
4. **Keep text ultra-short:** On emotes, use **1 to 4 bold letters max** (such as `GG`, `NO`, `HYPE`, or `RIP`) in a heavy condensed font with a thick outline or drop shadow. Never put text inside an `18x18px` subscriber badge.

## Test dark mode and light mode backgrounds

Viewers read chat in both dark mode (`#18181B`) and light mode (`#FFFFFF`). A dark-haired character or black outline can disappear completely in dark mode, while a pale glow vanishes in light mode.

1. Place your transparent PNG on a test layer filled with `#18181B`.
2. Switch the test layer to `#FFFFFF` and inspect the edges again.
3. Add a subtle mid-tone or contrasting outer stroke around the shape if any edge blends into either background.

## Keep stream overlays and alerts clean

Your gameplay, teaching, or face camera is the star of the stream, not a heavy neon border covering 35% of the screen.

1. **Check game HUD zones first:** Look at screenshots of your main games to see where minimaps, health bars, ammo counters, and subtitles sit. Never place your webcam or alert box over critical game UI.
2. **Keep your webcam frame minimal:** Use a clean `16:9` or `4:3` frame (or subtle rounded corners) with a thin **2px to 4px border** in your brand accent color or a soft drop shadow.
3. **Keep alerts short and clear:** Set alert animations to **3 to 5 seconds**, use high-contrast text on a clean pill or scrim, and balance alert audio so it never drowns out your voice.
4. **Match your full scene suite:** Reuse the same two fonts, five-color palette, and corner style across **Starting Soon**, **Gameplay or Main**, **Just Chatting**, **BRB**, and **Stream Ending** scenes.

![Diagram showing a minimalist 16:9 stream overlay that protects game HUD zones and keeps webcam and alerts compact](media/clean-overlay-layout.svg)

## Common mistakes

- **Drawing intricate art at `1000x1000px` without checking `28x28px`:** Fine shading and small accessories vanish in chat. Always preview at actual size.
- **Leaving wide transparent margins around an emote:** Wasted empty padding makes a `28x28px` emote look like an `18x18px` speck. Fill 85% to 95% of the square.
- **Using Canva Free for overlays or emotes:** Canva Free blocks transparent PNG export as of December 2026; export from Inkscape, Figma Free, Photopea, or GIMP instead.
- **Flashing animated emotes too fast:** Exceeding 3 flashes per second violates Twitch's photosensitivity rule and can trigger rejection or harm viewers.

## Try it

Design and test one bold chat badge or emote at $0 cost.

1. Open **Inkscape**, **Figma Starter (Free)**, **Photopea**, or **GIMP 3.0+** and create a `1:1` square canvas (for example, `512x512px` for an emote or `72x72px` for a badge) with a transparent background.
2. Draw one simple, bold silhouette (or a 2-to-4-letter word like `GG` for an emote) filling **85% to 95%** of the square.
3. Export as a transparent `.png` (and for a badge, export `72x72px`, `36x36px`, and `18x18px`, each under **25 KB**).
4. Place the exported PNG over both `#18181B` (dark) and `#FFFFFF` (light) test rectangles and view it at `100%` actual size (`28x28px` or `18x18px`).
5. Open a screenshot of a game you stream and verify your planned webcam and alert spots do not block any HUD elements.

Check off each item in the **Try it** list when every check passes.
