# Hit loudness targets for YouTube, Twitch, Spotify, and podcasts

Peak meters only tell you how loud your single loudest spike is. They do not tell you how loud your video or podcast actually feels to human ears. This lesson teaches you how modern loudness measurement works, which targets are **official platform specs** versus **community guidelines**, and how to verify every export with free tools.

## Understand LUFS and True Peak (official standards)

Modern audio loudness is measured using the global **ITU-R BS.1770** standard (current revision **BS.1770-5**). It defines:

- **LUFS / LKFS:** Identical units measuring perceived average loudness over time, using K-weighting filters that match human hearing and gating that ignores silent gaps.
- **True Peak (dBTP):** Detects **inter-sample peaks** — tiny hidden spikes between digital samples that can clip when converted to analog speakers or compressed into AAC/MP3.

**EBU R 128** (European Broadcasting Union) builds on ITU-R BS.1770 for broadcast delivery (**official spec**):

- **Integrated Loudness Target:** **-23.0 LUFS** (+/- 0.5 LU for pre-recorded programs; +/- 1.0 LU for live broadcasts).
- **Maximum True Peak:** **-1.0 dBTP**.
- **Loudness Range (LRA):** Measures the overall dynamic span between quiet and loud sections.

## Official specs vs. community guidelines by platform

Not every platform publishes an official upload LUFS rule. Always separate official requirements from creator rules of thumb:

- **Spotify (Official Spec):** Normal playback target is **-14 dB LUFS** (Loud setting = **-11**, Quiet setting = **-19**), with Maximum True Peak at **-1.0 dBTP** (or **-2.0 dBTP** for loud masters). Spotify uses ITU-R BS.1770, turns louder tracks down, and applies positive gain to quiet tracks while preserving headroom.
- **Apple Podcasts (Official Spec):** Target **-16 dB LKFS** (+/- 1 dB, meaning **-15 to -17 LKFS**) with Maximum True Peak at **-1.0 dBFS / dBTP**, measured per ITU-R BS.1770. Condition loudness before lossy MP3 or AAC encoding.
- **YouTube (Official Upload Spec + Community LUFS Guideline):** YouTube's official upload spec (Help Article 1722171) lists **AAC-LC, Opus, or Eclipsa Audio**, **48 kHz** sample rate, and **384 kbps stereo** (512 kbps for 5.1). YouTube does **not** publish a mandatory upload LUFS spec. As a widely verified **community guideline**, YouTube playback normalization turns down audio louder than about **-14 LUFS** (you can inspect this by right-clicking any video -> **Stats for nerds** -> `content loudness`), and it does **not** turn up quiet uploads. Aim for about **-14 LUFS** and **-1.0 dBTP**. Note that YouTube's client-side **Stable Volume** feature dynamically compresses playback unless viewers disable it.
- **Twitch (Official Codec/Bitrate Spec + No Official LUFS Spec):** Twitch's official [Broadcasting Guidelines](https://help.twitch.tv/s/article/broadcasting-guidelines) specify **AAC-LC**, Stereo or Mono, **96 kbps recommended** for compatibility (up to **160 kbps** supported), and any AAC sample rate (**48 kHz** recommended to match video). Twitch has **no official LUFS spec**. As a **community guideline**, streamers commonly aim around **-16 to -14 LUFS** with a safety ceiling of **-1.0 to -2.0 dBTP**.

![Comparison chart of loudness targets distinguishing official specs for EBU R 128, Apple Podcasts, and Spotify from community guidelines for YouTube and Twitch](media/loudness-targets-chart.svg)

## Verify your exports with three free tools

Never guess your loudness by ear. Check it with one of these free tools:

1. **DaVinci Resolve Fairlight Loudness Meter (Free):** Built right into the Fairlight page. It displays Momentary, Short-Term, Integrated LUFS, LRA, and True Peak with presets for EBU R 128 and YouTube.
2. **Youlean Loudness Meter 2 (Free Edition):** A free VST2/VST3/AU/AAX plugin that works inside OBS Studio (VST2), Audacity (VST3), and DaVinci Resolve. It measures Momentary, Short-Term, Integrated LUFS, True Peak, and LRA in real time. Note the free vs. paid boundary: the paid Pro edition adds standalone drag-and-drop file scanning and CLI.
3. **FFmpeg `ebur128` Filter (Free CLI):** Measures exact ITU-R BS.1770 / EBU R 128 Integrated Loudness (`I`), Loudness Range (`LRA`), and `True Peak` on any audio or video file from a terminal:

```bash
ffmpeg -i input.mp4 -af ebur128=peak=true -f null -
```

## Common mistakes

- **Confusing peak dBFS with LUFS:** A track peaking at -1 dBFS can still sound whisper-quiet at -24 LUFS if only one loud clap hits the top. Always check Integrated LUFS.
- **Uploading super-quiet audio to YouTube expecting auto-boost:** YouTube turns loud videos down, but it leaves quiet videos quiet. Measure before you upload.
- **Crushing a video to -7 LUFS to sound louder:** Platforms like YouTube and Spotify simply turn overly loud masters right back down to around -14 LUFS, leaving you with squashed, tiring audio and zero loudness advantage.

## Try it

Measure a real audio or video export right now using a free loudness meter.

1. Pick one finished video or voiceover file you recorded earlier.
2. Measure it with **DaVinci Resolve Fairlight Loudness Meter (Free)**, **Youlean Loudness Meter 2 (Free)** inside Audacity/OBS, or run `ffmpeg -i yourfile.mp4 -af ebur128=peak=true -f null -`.
3. Write down two numbers: **Integrated Loudness (LUFS)** and **True Peak (dBTP)**.
4. Compare your numbers to your destination (for example, **-16 LKFS** official target for Apple Podcasts, **-14 LUFS** official target for Spotify, or around **-14 LUFS** community guideline for YouTube, all with True Peak at or below **-1.0 dBTP**).
5. If your True Peak is above **-1.0 dBTP** or your Integrated Loudness is far off, adjust your Loudness Normalization and Limiter and re-measure.

Complete the checklist under **Try it** below, then mark this lesson done.
