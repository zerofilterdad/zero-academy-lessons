# Publish your podcast via RSS to Spotify, Apple Podcasts, and YouTube

You do not upload your audio podcast separately to every listening app. Instead, you upload once to a free podcast host, and an **RSS feed** delivers every new episode to Apple Podcasts, Spotify, YouTube Music, and other directories automatically. In this lesson, you will set up free hosting on **Spotify for Creators**, submit your feed to **Apple Podcasts Connect**, and publish cleanly on **YouTube**.

## 1. How podcast RSS feeds work

A podcast host stores your media files and generates a public **RSS 2.0 XML** link. Podcast apps check that link regularly and pull new episodes automatically.

Every healthy podcast RSS feed includes:

- **XML namespaces:** Standard RSS 2.0 with `xmlns:itunes` and `xmlns:content`.
- **Show metadata:** Show title, description, `<itunes:image>` (cover art), category, language, and owner `<itunes:email>`.
- **Episode tags:** A permanent unique `<guid>` (must never change), an RFC 2822 publication date, and an `<enclosure>` tag pointing to your audio file URL, file size, and type (`audio/mpeg` or AAC).
- **Server support:** Public ASCII URLs plus **HTTP HEAD** and **byte-range requests** so listeners can stream and scrub smoothly.
- **Portability:** You always own your audience connection. If you ever switch hosts later, an **HTTP 301 redirect** and `<itunes:new-feed-url>` move your subscribers automatically.

![Diagram showing one upload to Spotify for Creators feeding Apple Podcasts and other apps via RSS, while YouTube uses either direct video upload or audio RSS ingestion](media/rss-distribution-hub.svg)

## 2. Host for free on Spotify for Creators (as of December 2026)

As of December 2026, **Spotify for Creators** (formerly Spotify for Podcasters / Anchor) at [creators.spotify.com](https://creators.spotify.com) offers **$0 free, unlimited** audio and video podcast hosting with no storage or episode caps, plus an open RSS feed you can submit anywhere.

1. Create your show on [creators.spotify.com](https://creators.spotify.com), fill in your show title, description, category, and cover art, and publish your first episode (or a short trailer).
2. Enable and copy your public RSS feed link from your show settings, and ensure your owner email (`<itunes:email>`) is active in the feed.
3. Follow Spotify's official **video podcast specs** (as of December 2026) when uploading video:
- **Container and codec:** **MP4** (recommended) or **MOV** (**H.264 High Profile** recommended, or H.265/HEVC; avoid FLV and AVI).
- **Resolution and framing:** **1080p or higher** recommended (180p minimum), **16:9 widescreen** with **no baked-in black bars**.
- **Bitrate and framerate:** Up to **25 Mbps CBR** (1080p) or **35 Mbps CBR** (4K) recommended; **24, 25, 30, 50, or 60 FPS**.
- **Tracks and audio:** Exactly **1 video track and 1 audio track** of **identical duration**, no edit lists (EDLs), no surround sound, **AAC-LC** at **192 kbps or higher**, stereo.
- **Size and length:** Under **10 GB** and **4 hours** recommended (hard maximums up to **60 GB** and **12 hours**).
4. For **audio-only uploads**, upload **MP3, M4A, or WAV** (mono or stereo; keep embedded ID3v2 tags and artwork small).

Keep this cross-platform rule in mind: native video uploaded to Spotify for Creators plays as video **on Spotify only**. External apps subscribed to your RSS feed automatically receive the **audio-only** version.

## 3. Meet Apple Podcasts specs and submit your RSS feed

Apple Podcasts is a directory, not a file host. You submit your RSS URL once at [podcastsconnect.apple.com](https://podcastsconnect.apple.com).

1. Prepare your **Show Cover Art** to match official Apple Podcasts artwork requirements (as of December 2026):
- **Shape and size:** Square (**1:1**), minimum **1400 x 1400 px**, maximum and preferred **3000 x 3000 px**.
- **Format and color:** **JPEG or PNG**, **RGB** color space, **72 dpi**.
- **Strict bans:** **No transparency (alpha channel)** — use a solid background. No Apple logos or hardware, and no blurry upscaling.
2. Confirm your audio files match Apple Podcasts RSS audio requirements (as of December 2026): **MP3** or **AAC** (Apple strongly recommends AAC). Recommended bitrates are **40 to 80 kbps** (22.05/24 kHz) or **64 to 128 kbps** (44.1/48 kHz) for mono, and **80 to 160 kbps** (22.05/24 kHz) or **128 to 256 kbps** (44.1/48 kHz) for stereo.
3. Make sure your RSS feed already has **at least 1 published episode** before submitting.
4. Sign in to [podcastsconnect.apple.com](https://podcastsconnect.apple.com), click **+** to add a show via RSS feed, paste your Spotify for Creators RSS URL, validate the feed, and submit it for review.

## 4. Publish to YouTube Podcasts without creating duplicates

On YouTube, a **podcast is a designated Podcast Playlist**, and each episode is a video inside that playlist that also surfaces in **YouTube Music**. Choose **one** of these two paths as of December 2026:

1. **Path A — Video Podcasts (best if you record video):** In YouTube Studio, click **Create > New podcast** (or mark an existing playlist as a podcast) and upload your 16:9 MP4 video directly. Do **not** also connect an audio RSS feed to that same playlist, or YouTube will create duplicate episodes.
2. **Path B — Audio-Only Podcasts via RSS Ingestion:** In YouTube Studio, go to **Create > New podcast > Submit RSS feed**, accept the RSS Ingestion Terms, paste your RSS URL, and verify ownership using the code sent to your RSS feed's `<itunes:email>`. YouTube pairs each audio file with your square cover art to generate a static-image video automatically.

Check these YouTube RSS requirements (as of December 2026):

- Your channel must have **Advanced Features** enabled in YouTube Studio (verified via phone, ID, or channel history) and be in a supported country or region.
- Titles and descriptions in your RSS feed cannot contain HTML tags or `<` and `>` characters.
- Initial RSS-ingested episodes upload as **Private** so you can inspect them before clicking **Publish** under **Content > Podcasts**.
- If an RSS episode includes host-read or dynamic sponsorships, check the **Paid promotion / branded content** disclosure box to follow YouTube Terms of Service.

## 5. Try it: Build your launch-ready artwork and distribution sheet

Before publishing Episode 1, prepare every asset so submission takes less than 15 minutes.

1. Design a square **3000 x 3000 px** show cover image in RGB at 72 dpi using any free design tool, with a solid background (no transparency) and bold text readable at tiny phone thumbnail sizes.
2. Export it as a **JPEG** or **PNG** (no alpha channel).
3. Write down your show title, 2-sentence description, primary category, and the public contact email you will place in `<itunes:email>`.
4. Decide whether your YouTube Podcast playlist will use **Path A (direct 16:9 MP4 upload)** or **Path B (audio-only RSS ingestion)** and note your choice so you never connect both to the same playlist.

## 6. Common mistakes

- **Connecting YouTube RSS on top of video uploads:** Combining both on one playlist creates duplicate episodes. Pick direct MP4 uploads for video podcasts or RSS ingestion for audio-only shows.
- **Submitting an empty RSS feed to Apple Podcasts:** Apple requires at least 1 published episode in the feed before it will validate.
- **Using transparent PNG artwork:** Apple Podcasts rejects cover art with an alpha channel; flatten your image onto a solid background.
- **Uploading multi-track video to Spotify for Creators:** Spotify requires exactly 1 video track and 1 stereo audio track of identical length, so always export a final mixed stereo video master (PD-03) rather than uploading your raw 6-track OBS recording.
- **Skipping sponsorship disclosures on YouTube RSS imports:** Host-read or dynamic ads inside RSS episodes still require checking YouTube's Paid promotion box.
