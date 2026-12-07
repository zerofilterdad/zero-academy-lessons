# Write captions people can read

Good captions help deaf and hard-of-hearing viewers, people watching on mute, and anyone trying to follow fast gaming or tutorial talk. Sloppy captions—tiny text, three-line walls, or words buried under TikTok buttons—drive people away. In this lesson you will learn the proven readability rules from Netflix, DCMP, and W3C WCAG 2.2.

## Open vs closed captions

People often mix up **captions** and **subtitles**, and **open** vs **closed** tracks:

- **Captions vs subtitles:** Per W3C WAI, captions are same-language text that also describe meaningful sounds (such as `[door slams]` or `[crowd cheering]`) and identify speakers. Subtitles usually translate speech into another language.
- **Closed captions:** Stored in a separate text file (like SRT or WebVTT). Viewers can turn them on or off, and many players let viewers resize or restyle them.
- **Open captions:** Burned directly into the video pixels so they are always visible and cannot be switched off.

Under **WCAG 2.2**, captions for prerecorded video are a **Level A** requirement (SC 1.2.2) and captions for live video are **Level AA** (SC 1.2.4). Whenever a platform lets you upload a closed caption file, upload one—even if you also burn in stylized open captions on a Short.

## Line length and pyramid line breaks

Keep every caption compact so viewers can read it in one glance without losing the video.

![Comparison of a top-heavy awkward line break versus a clean bottom-heavy pyramid line break under 42 characters](media/pyramid-line-break.svg)

Follow the **Netflix English Timed Text Style Guide** and **DCMP** line rules:

1. **Maximum 2 lines** per caption. Prefer **1 line** whenever the text fits comfortably.
2. **Maximum 42 characters per line** (Netflix standard for widescreen; vertical videos often need even shorter lines to fit cleanly).
3. **Use a bottom-heavy pyramid shape:** when you need two lines, make the top line shorter than the bottom line so the block feels grounded and covers less of the center action.
4. **Break at natural phrases:** break after punctuation and before conjunctions (`and`, `but`) or prepositions (`in`, `on`, `for`). Never split an article from its noun (`the` / `jump`), a first name from a last name, or a verb from its helper or negation (`did` / `not`).

## Reading speed and time on screen

Even short lines fail if they flash past too fast or linger after the scene changes.

- **Reading speed (Netflix):** Keep pace at or below **20 characters per second (cps)** for adult content and **17 cps** for kids content. (For educational media, **DCMP** targets **130 wpm** lower, **140 wpm** middle, and **160 wpm** upper.)
- **Time on screen (DCMP):** Keep every caption up for at least **40 frames** (about 1.3 seconds at 30 fps) and no longer than **6 seconds**.
- **Borrowing time:** DCMP allows captions to start up to **15 frames** before speech or stay up to **15 frames** after speech to give viewers comfortable reading time.
- **Count everything:** Speaker IDs and `[sound]` tags count toward your reading speed.

## Contrast, font, and backing boxes

Text must stay readable over both dark gameplay and bright white screens.

- **WCAG 2.2 contrast:** Normal text needs at least **4.5:1** contrast (Level AA), and large text (18 pt or larger, or 14 pt bold or larger) needs at least **3:1**. Level AAA raises those to **7:1** and **4.5:1**. Pure white on pure black scores **21:1**.
- **Font and case (DCMP):** Use **white, medium-weight, proportional sans-serif** text in **mixed case**. Reserve ALL CAPS for shouting (or short 1 to 3 word hooks).
- **Shadow or box:** Add a crisp drop shadow or rim outline, and prefer a **translucent dark box** whenever the video has light or busy backgrounds. Without a box, check your text against the brightest pixels behind it.

## Safe areas for TikTok, Reels, and Shorts

On vertical **9:16** video (`1080 × 1920`), platform buttons, channel names, and descriptions cover the edges of the screen.

![1080 by 1920 vertical phone frame showing approximate community-measured UI danger zones and a conservative central caption box](media/caption-safe-zone-9x16.svg)

Be honest about what is official and what is not: **TikTok, Instagram, and YouTube do not publish official safe-zone pixel numbers for organic posts.** The most widely cited reference comes from Meta's Reels ad guidance: roughly **14 percent** off the top, **35 percent** off the bottom, and **6 percent** off the sides (about **269 px** top, **672 px** bottom, and **65 px** sides on a `1080 × 1920` frame).

To stay safe across all three apps:

1. Aim for a conservative central box on `1080 × 1920`: **x from about 65 to 940 px** and **y from about 300 to 1250 px**.
2. Use the lower-third sweet spot around **y 1050 to 1250 px**—high enough to clear the bottom description and low enough not to cover your face.
3. Move captions higher whenever they would cover a speaker's mouth, an on-screen name, or an important game HUD element.
4. Always watch an unlisted or draft preview on your actual phone before publishing.

## Try it

Test these rules right now in the **Captions Lab** below.

1. Start with the sample text: `Wait for it... this jump actually worked on the first try!`
2. Break it into two clean lines with a bottom-heavy pyramid shape and 42 characters or fewer per line.
3. Try placing white text with no box over a bright background, then add a dark shadow or translucent box and watch the contrast score pass **4.5:1**.
4. Turn on the **9:16 safe-area overlay** (labeled approximate, community-measured) and position the caption clear of the bottom and right buttons.

You should see an instant difference in how fast your eyes can read the caption without squinting.

## Common mistakes

- **Trusting auto-captions without editing:** W3C WAI warns that automatic captions need significant editing—always fix names, numbers, homophones, and punctuation.
- **Using 3 or more lines:** Tall caption blocks cover the action and slow readers down.
- **Bare yellow text over bright scenes:** Yellow on white fails contrast badly; add a dark translucent box or strong dark outline.
- **Putting captions at the bottom of a 9:16 Short:** The platform's own title and buttons will sit right on top of your words.
