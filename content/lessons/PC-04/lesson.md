# Diagnose dropped frames with the OBS Stats dock

When a livestream turns choppy, most creators guess randomly: they drop their bitrate, reboot their router, or lower game graphics without knowing what actually failed. OBS Studio already tells you the exact cause inside its built-in Stats dock. In this lesson, you will learn why wired Ethernet beats Wi-Fi, how to calculate safe upload headroom, and how to diagnose rendering lag, encoding lag, and network dropped frames in seconds.

## Why wired Ethernet beats Wi-Fi for live streaming

A fast Wi-Fi speed test can still produce a choppy livestream.

- **Wi-Fi is half-duplex and noisy:** Wi-Fi cannot send and receive at the exact same instant, and it suffers from radio interference, neighbor network congestion, wall loss, and brief jitter spikes. Even if a speed test shows 100 Mbps upload, a split-second packet loss spike forces OBS to drop frames and makes viewers buffer.
- **Wired Ethernet (`Cat5e` or `Cat6`) is full-duplex and steady:** A direct Ethernet cable to your router delivers low-jitter, consistent upload throughput. Switching from Wi-Fi to wired Ethernet is OBS Studio's number-one network troubleshooting fix.

## Calculate safe stream bitrate with upload headroom math

Platform ingest limits evolve over time, so check the official Twitch and YouTube links below for the latest ceilings. As of December 2026, here are the standard baseline ranges:

- **Twitch (strict ingest caps; viewers receive your exact source stream unless transcoding is active):** `1080p at 60 fps` targets **6,000 kbps** (with a soft ceiling up to roughly 8,000 kbps depending on account status and Enhanced Broadcasting; check your account's ingest behavior). `1080p at 30 fps` and `720p at 60 fps` target **4,500 to 6,000 kbps**. `720p at 30 fps` targets **3,000 to 4,500 kbps**. Audio targets **96 to 160 kbps** (`AAC-LC`).
- **YouTube Live (transcodes all streams and accepts higher bitrates):** `1080p at 60 fps` standard SDR `H.264` targets **4,500 to 9,000 kbps** (higher for high-motion, HDR, or alternate codecs up to roughly 17 Mbps). `1440p at 60 fps` targets **9,000 to 18,000+ kbps** (up to roughly 34 Mbps for high-bitrate `H.264`). `2160p (4K) at 60 fps` targets **20,000 to 51,000 kbps**. Audio targets **128 kbps** stereo. Exact ranges vary by codec (`H.264` versus `HEVC` or `AV1`) and SDR versus HDR.

As a practical rule of thumb (not a single vendor standard), leave **30 to 50 percent upload headroom** using this formula:

```
Required Stable Upload Speed >= (Video Bitrate + Audio Bitrate) x 1.5
```

That buffer leaves room for evening ISP congestion, online game traffic, voice chat, and other devices on your home network. For example, a Twitch `1080p60` stream at about `6.1 Mbps` total needs **10 to 12+ Mbps** of stable upload. If you multistream directly from OBS (such as Twitch at `6 Mbps` plus YouTube at `12 Mbps`, totaling `18 Mbps` outbound), add all outbound bitrates together first, then multiply by `1.5` (targeting **27+ Mbps** upload).

![Bar diagram illustrating upload headroom math for a single Twitch stream and a multistream setup](media/upload-headroom-math.svg)

## Read the three counters in the OBS Stats dock

In OBS Studio, click **View**, open **Docks**, and click **Stats**. Keep this panel docked on your screen whenever you test or go live. OBS separates failures into three distinct counters because each one has a different fix:

1. **Frames missed due to rendering lag (GPU maxed out at 100 percent):** Happens during both streaming and local recording when your graphics card cannot composite OBS scenes in time. Fix it by capping your in-game FPS or turning on V-Sync, lowering in-game graphics, running OBS as **Administrator**, disabling **HAGS** in Windows (covered in `PC-05`), and simplifying heavy scenes or turning off the OBS preview when unused.
2. **Skipped frames due to encoding lag (`Encoding overloaded!`):** Happens during both streaming and local recording when your encoder (`x264`, `NVENC`, `AMF`, or `Quick Sync`) cannot compress frames fast enough for your target FPS. Fix it by switching from CPU (`x264`) to a hardware encoder, lowering the encoder preset (such as `NVENC` `P7` down to `P4` and `Single Pass`, or `x264` to `veryfast`), lowering output resolution or FPS (such as `1080p60` to `720p60` or `1080p30`), and running OBS as **Administrator**.
3. **Dropped frames (Network):** Happens during **live streaming only** (it stays at `0` during local recording) when your upload connection, router, or ingest server cannot sustain your bitrate. Fix it by switching from Wi-Fi to wired Ethernet, lowering video bitrate in **500 kbps** steps, enabling **Dynamic Bitrate** under **Settings**, **Advanced**, **Network**, and testing a closer or healthier ingest server.

![Simplified OBS Stats dock diagram mapping Rendering Lag, Encoding Lag, and Dropped Frames to their root causes and fixes](media/obs-stats-dock-triage.svg)

## Use the official OBS Log Analyzer for deeper checks

If you still cannot tell what caused a stutter, let OBS diagnose itself.

1. Run a short stream or recording where the issue occurs, then stop it.
2. In OBS Studio, click **Help**, select **Log Files**, and click **Upload Current Log File** (or **Upload Last Log File**).
3. Copy the log URL that OBS generates.
4. Paste that URL into the official [OBS Log Analyzer](https://obsproject.com/analyzer/).
5. Read the automated checklist it returns, which flags GPU overload, encoder lag, network drops, HAGS warnings, and audio mismatches in one report.

## Try it: dock Stats and run a local stress test

You can practice reading the OBS Stats dock right now without going live to viewers.

1. Open **OBS Studio**, click **View**, **Docks**, **Stats**, and drag the Stats window onto the side of your OBS layout.
2. Open your normal game or heaviest camera-and-overlay scene.
3. Click **Start Recording** and run your normal activity for two minutes while watching the Stats dock.
4. Check **Frames missed due to rendering lag** and **Skipped frames due to encoding lag**. Both should stay at `0` (or well under `0.5` percent). Note that **Dropped frames (Network)** will remain `0` because you are recording locally.
5. Click **Stop Recording**, then click **Help**, **Log Files**, **Upload Current Log File** and inspect the report in the OBS Log Analyzer.

You now have a fast, repeatable checklist to catch performance issues before you ever press Start Streaming.

## Common mistakes

- **Blaming your internet when rendering lag is the problem:** If Dropped Frames (Network) is `0` while Rendering Lag is climbing, your internet is fine—cap your game FPS to free up your GPU.
- **Using 100 percent of your tested upload speed for video bitrate:** Leaving no headroom causes sudden frame drops the moment a game update, voice call, or evening ISP dip happens.
- **Leaving the OBS Stats dock closed during live streams:** Without the Stats dock visible, you will not notice dropped frames until viewers complain in chat.
- **Ignoring the OBS Log Analyzer:** Guessing settings wastes hours when a 30-second log upload points directly to the misconfigured setting.
