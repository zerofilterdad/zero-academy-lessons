# Channel art and overlay sizes

Your channel banner, profile picture, panels, and stream overlays are the storefront of your channel. Because viewers open your page on phones, laptops, and living-room TVs, platforms crop banners heavily depending on the screen. In this lesson, you will build a YouTube banner using the official safe area, check official profile and watermark limits, and handle Twitch's changing image sizes honestly.

## YouTube banner size and the safe area

One YouTube banner image serves every device, from a narrow phone screen to a full-screen TV. Only the center strip is guaranteed to show everywhere. Here are YouTube's official banner specifications **as of December 2026** ([YouTube Help: Manage your channel branding](https://support.google.com/youtube/answer/10456525?hl=en)):

![YouTube channel banner layout grid showing 2560x1440 TV canvas, desktop strip, and centered safe area](media/youtube-banner-safe-area.svg)

- **Minimum size:** **2048x1152** pixels (16:9).
- **Recommended size:** **2560x1440** pixels (looks crisp on TVs).
- **Safe area for text and logos:** **1235x338** pixels at the minimum 2048x1152 size. When you design on the recommended 2560x1440 canvas, third-party guides scale that same safe zone proportionally to about **1546x423** pixels centered on the canvas (YouTube's help page states only 1235x338).
- **Maximum file size:** **6 MB**.
- **Style rule:** YouTube asks for **no shadows, borders, or frames** around your banner.

Let your background color, texture, or artwork fill the entire 2560x1440 canvas, and place your channel name, tagline, and logo strictly inside the centered safe area.

## YouTube profile picture and video watermark

While you are in YouTube Studio's Branding tab, set up two smaller assets using YouTube's official specs **as of December 2026**:

- **Profile picture:** Upload a **JPG, GIF, BMP, or PNG** file (no animated GIFs) up to **15 MB**. YouTube displays it small at **98x98** pixels (and crops it into a circle on most screens), so use a bold face or simple icon with zero tiny text.
- **Video watermark:** Upload a **square** image at least **150x150** pixels and under **1 MB**. Simple, high-contrast logos work best because the watermark sits small in the corner of your video player.

## Twitch channel art: what is consistent and what conflicts

No official Twitch dimension page was confirmed during our research pass, and third-party guides disagree on several sizes. Use the consistent numbers as a starting point, and **always check Twitch's Creator Dashboard upload screen** for the exact current limits before exporting.

![Layout grid comparing YouTube profile, watermark, Twitch 320 px panel, and 16:9 stream overlay zones](media/channel-branding-grid.svg)

- **Twitch panels (consistent width):** Every guide agrees on **320 px wide** (images wider than 320 px are scaled down by Twitch). Heights vary across guides (commonly 100, 160, 300, or up to 600 px), and cited file limits conflict (1 MB vs 2.9 MB).
- **Profile banner (conflicting guides):** Third-party guides usually list **1200x480**, while some recommend **1920x480** for sharper display.
- **Offline video player banner (third-party consensus):** Most guides list **1920x1080** (16:9), up to **10 MB**.
- **Profile picture (conflicting guides):** Cited sizes range from **256x256** to **800x800**, up to **10 MB**.

When in doubt on Twitch, read the helper text directly next to each upload box in your Creator Dashboard.

## Keep stream overlays clean and consistent

Exact overlay pixel dimensions depend on your OBS canvas resolution (commonly 16:9 widescreen, such as 1920x1080), so treat overlay layout as clean visual design rather than rigid rules:

1. **Match your channel palette and fonts:** Reuse the same two fonts and two or three brand colors from your thumbnails and banner so viewers recognize you immediately.
2. **Keep the center clear:** Place your webcam box and any small labels near the outer corners so your game or demo stays easy to watch.
3. **Export with transparency:** Save overlay graphics as **PNG** files with transparent backgrounds so you can drop them straight into OBS Studio as Image sources.
4. **Less is more:** A clean webcam frame and a simple label bar look sharper than heavy animated borders that distract from your face and gameplay.

## Try it: build and preview a safe-area banner

Build a clean test banner and verify how it crops across devices.

1. Open **Canva (free)**, **Photopea**, **GIMP**, or **Krita** and create a **2560x1440** (16:9) canvas.
2. Fill the entire canvas with a clean background color, gradient, or subtle game screenshot.
3. Draw a temporary centered guide rectangle of about **1546x423** pixels (the scaled version of YouTube's 1235x338 safe area).
4. Place your channel name and a short tagline strictly inside that guide box using a bold Google Font, then hide or delete the guide box.
5. Export as JPG or PNG under **6 MB**, then open YouTube Studio's banner upload screen to inspect the mobile, desktop, and TV previews before saving.

## Common mistakes

- **Putting text near the left or right edges of a YouTube banner:** Phones crop the outer sides completely, slicing off anything outside the safe area.
- **Adding thin borders or drop shadows to a banner:** YouTube recommends no shadows, borders, or frames because different screens crop the image at different heights.
- **Writing tiny words inside a profile picture:** At 98x98 display size, small text turns into an unreadable blur.
- **Designing Twitch panels wider than 320 px without checking scaling:** Twitch scales wider panel graphics down to 320 px wide, which can make thin text fuzzy.
- **Ignoring platform upload hints:** Platform limits change; checking the upload screen takes five seconds and prevents rejected files.
