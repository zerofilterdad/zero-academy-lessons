# Turn one recorded episode into a podcast, YouTube video, and Shorts

Recording a 45-minute interview once should never give you only one upload. In this lesson, you will use **DaVinci Resolve Free** ($0, no watermark) to edit one multi-track recording into three finished assets: a full 16:9 video podcast, an audio podcast file for RSS, and 3 to 5 vertical 9:16 Shorts.

## 1. Understand the record-once, publish-three-ways pipeline

From a single 45-minute recording, you will export three formats without re-recording anything:

1. **Full Video Podcast (16:9, 1080p or 4K MP4):** Upload to YouTube inside a Podcast playlist and to Spotify for Creators as native video.
2. **Audio Podcast (MP3 or AAC):** Distribute via RSS feed to Apple Podcasts, Spotify audio listeners, and other podcast apps.
3. **3 to 5 Vertical Clips (9:16, 1080x1920, 30 to 60 seconds):** Publish to YouTube Shorts, TikTok, Instagram Reels, and Facebook Reels to help new viewers discover the full episode.

![Pipeline diagram turning one 45-minute multi-track recording in DaVinci Resolve Free into a 16:9 video, an RSS audio file, and 3 to 5 vertical 9:16 Shorts](media/record-once-three-outputs.svg)

## 2. Know what is free in DaVinci Resolve (as of December 2026)

DaVinci Resolve Free includes everything you need for a podcast pipeline. As of December 2026, it exports up to **4K UHD (3840x2160)** with no watermarks and includes **Multicam editing**, **9:16 vertical timelines**, and **Fairlight LUFS normalization**.

Do not click **Studio-only ($295)** AI buttons by accident. Use these free-tier approaches instead:

- **AI Voice Isolation (Studio only):** Record cleanly with headphones and a local double-ender (PD-01), then use Fairlight Gate, Expander, and EQ.
- **AI Smart Reframe (Studio only):** Manually keyframe X/Y Position and Zoom in the Inspector, or use a fixed 2-up vertical stack.
- **10-bit camera hardware decode (limited by OS in Free):** Record 8-bit H.264 in OBS Studio, or right-click clips and generate **Proxy Media**.

## 3. Ingest, sync, and cut your main episode

1. Remux your OBS `.mkv` file to `.mp4` via **File > Remux Recordings** if needed (modern versions of Resolve also read MKV directly; check your version). Import the video and any local 48 kHz double-ender WAV files into the Media Pool.
2. Align host and guest tracks using your **3-2-1 clap spike**, or select the clips and run **Auto Align Clips > Based on Waveform**.
3. Mute the guest's backup WebRTC audio track as soon as their clean local WAV is locked in sync.
4. Build a **Multicam Clip** (or stack isolated VDO.Ninja video tracks) so you can switch smoothly between **Host Cam**, **Guest Cam**, and a **2-Up Split Screen** during reactions and crosstalk.
5. Make your content and pacing cut first. Trim pre-roll chatter, long dead air, and technical restarts.
6. Press the `M` key to drop **Timeline Markers** on strong 30 to 60 second moments while you edit. Marking moments now saves hours when you build Shorts later.

## 4. Polish audio and normalize loudness in Fairlight

Switch to the **Fairlight** page to clean up each speaker's isolated track and match platform loudness standards.

1. Apply a **High-Pass Filter** around **80 Hz** on each voice track to cut desk rumble and air-conditioning hum.
2. Add light **Dynamics** (Gate or Expander to quiet room noise between sentences, plus a gentle Compressor to even out loud laughs and quiet lines) and light **EQ** per speaker.
3. Open the **Loudness Meter** or use **Normalize Audio Levels** with a **-1.0 dBTP** true peak ceiling.
4. Target these loudness levels as of December 2026:
- **-16 LUFS (Stereo):** Standard stereo podcast target for Apple Podcasts (mono podcasts often target **-19 LUFS**).
- **-14 LUFS:** Reference loudness for YouTube and Spotify.
- **Practical $0 tip:** Mastering once at **-15 to -16 LUFS** with a **-1.0 dBTP** ceiling works cleanly across both podcast apps and YouTube without harsh limiting.

## 5. Export the full video master and audio podcast

Open the **Deliver** page to render your first two outputs.

1. **Full Video Master (YouTube and Spotify video):** Choose **MP4**, codec **H.264**, resolution **1920x1080** (or **3840x2160**), matching your native framerate (**24, 30, or 60 fps**). Set audio to **AAC**, **192 to 320 kbps stereo**, **48 kHz**.
2. **Audio Podcast Master (RSS feed):** Choose **Audio Only** and export **MP3** (**128 to 192 kbps stereo** or **64 to 96 kbps mono**) or **AAC/M4A**. You can also export **WAV** if you plan to let Spotify for Creators transcode it for you.

You should now have two finished master files ready for distribution in PD-04.

## 6. Turn your markers into 9:16 vertical Shorts

1. Right-click in the Media Pool and choose **Timelines > Create New Timeline**.
2. Uncheck **Use Project Settings**, open the **Format** tab, and set **Timeline Resolution** to **1080 x 1920 (9:16)**.
3. Copy **3 to 5 marked segments** (**30 to 60 seconds** each) from your edited 45-minute timeline into the vertical timeline.
4. Frame each clip cleanly using free Transform controls: either stack **Host (top half)** and **Guest (bottom half)** for banter, or zoom and keyframe X/Y Position to follow the active speaker.
5. Trim slow setups so each Short opens on the punchiest sentence, add readable burned-in captions (typed manually or with a free caption tool), and export as **H.264 MP4**.

## 7. Try it: Run a mini 3-output export test

Practice the workflow on a 2-minute test clip from PD-01 before editing a full 45-minute show.

1. Import your PD-01 test recording into DaVinci Resolve Free and drop 1 Timeline Marker (`M` key) on your best 30-second sentence.
2. In Fairlight, add an 80 Hz High-Pass Filter and normalize the timeline to **-15 to -16 LUFS** with **-1.0 dBTP** true peak.
3. Export a 16:9 **H.264 MP4** video and an **Audio Only MP3** (128 to 192 kbps stereo).
4. Create a custom **1080 x 1920** timeline, paste your 30-second segment, frame the speaker, and export one vertical **H.264 MP4**.

## 8. Common mistakes

- **Paying for Studio before testing Free:** Multicam, 9:16 timelines, 4K export, and Fairlight LUFS normalization are all included in DaVinci Resolve Free.
- **Forgetting to mute the WebRTC backup track:** Leaving both the local WAV and the WebRTC track unmuted creates a hollow phase echo.
- **Starting Shorts with slow context:** Vertical viewers scroll past long setups; start on the sharpest line or conflict.
- **Ignoring true peak ceiling:** Pushing loudness without a **-1.0 dBTP** ceiling can cause crackling after YouTube or podcast apps re-encode your file.
