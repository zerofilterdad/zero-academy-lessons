# Record remote guests cleanly for free with VDO.Ninja and OBS

You do not need a paid podcast studio subscription to record sharp remote interviews. In this lesson, you will use **VDO.Ninja** and **OBS Studio** to capture every guest on their own isolated video and audio track at $0. You will also learn how to prevent echo and record a clean local backup when internet connections wobble.

## 1. Set up a VDO.Ninja group room and Solo Links

**VDO.Ninja** is a free, browser-based **WebRTC** tool. WebRTC sends audio and video directly between computers with very low delay, no account, and no watermark.

Instead of recording one flat grid of all guests, you will pull each guest's individual **Solo Link** into OBS Studio. A Solo Link gives you one guest's clean feed by itself so you can frame, crop, and mix each speaker separately.

1. Open `https://vdo.ninja` in your desktop browser and create a **Group Room** (for example, `https://vdo.ninja/?room=yourroomname`).
2. Enter the **Director's Control Room** to manage guests, check audio levels, and mute or hide feeds.
3. Copy the guest invite link and send it to your guest. They join in a desktop or mobile browser with zero installs.
4. Once your guest joins, copy their individual **Solo View Link** (`&solo` or `&view=...`) from the Director panel.
5. In OBS Studio, click **+** under **Sources**, choose **Browser**, name it `Guest 1`, paste the Solo Link, and set the resolution to `1920x1080`.
6. Repeat for each additional guest so every person has their own OBS Browser Source.

Check the **mesh scaling limit** as of December 2026: standard VDO.Ninja group rooms connect every guest to every other guest. Going past **6 to 7 active video participants** can strain CPU and upload bandwidth. For larger panels, add `&broadcast` or `&novideo` (or lower group-view quality) so guests use less bandwidth while OBS still pulls full-quality solo feeds.

![Flow diagram showing VDO.Ninja Solo Links feeding isolated OBS Browser Sources into a crash-safe MKV multi-track recording](media/vdo-obs-multitrack.svg)

## 2. Dial in VDO.Ninja audio parameters and headphones

By default, browser WebRTC turns on **Acoustic Echo Cancellation (AEC)**, noise suppression, and auto-gain control at roughly **32 kbps mono**. That protects against feedback, but it sounds compressed for a podcast.

To capture clean podcast audio, use the `&proaudio` parameter (also written as `&stereo`). As of December 2026, `&proaudio` raises audio bitrate up to **256 kbps stereo** and turns **off** built-in AEC, noise reduction, and auto-gain control.

1. Require every participant to wear **closed-back headphones** or **wired earbuds**. Open speakers leak audio back into microphones and cause echo loops, especially when `&proaudio` turns AEC off.
2. Add `&proaudio` to **both** the guest's invite link and the OBS receiver link (for example, `https://vdo.ninja/?room=SHOWNAME&proaudio`).
3. Do not add `&proaudio` only to the Director link. In a group room, Director settings do not automatically pass `&proaudio` to guests.
4. If a guest has slight headphone bleed or must use speakers, force AEC back on by adding `&proaudio&aec=1` (or `&echocancellation=1`).
5. If you want to turn off AEC without full pro-audio, use `&aec=0` or `&echocancellation=0`.

You should hear a fuller, cleaner voice in OBS with zero echo when you speak a test line.

## 3. Configure crash-safe multi-track recording in OBS Studio

OBS Studio can record up to **6 independent audio tracks** inside one video file. Keeping each speaker on their own track lets you cut coughs, fix volume, and remove background noise in editing without touching the other speaker.

1. Open **Settings > Output** and set **Output Mode** to **Advanced**.
2. Click the **Recording** tab and set **Recording Format** to **Matroska (`.mkv`)**. MKV is crash-safe: if OBS or your computer crashes mid-interview, your video remains playable up to the moment it stopped.
3. Under **Audio Track**, check the boxes for every track you need (for example, Tracks **1, 2, 3, and 4**).
4. Close Settings and open **Edit > Advanced Audio Properties**.
5. Map your audio sources like this:
- **Track 1 (Master Mix):** Check Track 1 for **all** sources. Standard video players only play Track 1, so this gives you a full mix for quick previews.
- **Track 2:** Check only your **Host microphone**.
- **Track 3:** Check only **Guest 1** (VDO.Ninja Browser Source).
- **Track 4:** Check only **Guest 2** (VDO.Ninja Browser Source), continuing up to Track 6 as needed.
6. After the interview ends, go to **File > Remux Recordings** in OBS to convert the `.mkv` file losslessly into `.mp4`. Remuxing keeps all audio tracks intact without re-encoding video.

## 4. Record a local double-ender backup and clap sync

Internet jitter or brief packet loss can still create robotic glitches on a live WebRTC call. A **double-ender** solves this at $0 by having each participant record their own microphone locally while talking over VDO.Ninja.

1. Ask your guest to open **Audacity** (free and open-source) or **OBS Studio** on their own computer and select their main microphone.
2. Set the sample rate to **48 kHz** on both ends. Using 48 kHz matches standard video timing and prevents audio-video drift during long episodes (44.1 kHz is acceptable for audio-only shows if both sides match).
3. Start recording in OBS Studio and start both local recorders.
4. Perform a visible and audible **3-2-1 clap** on camera (or have each person clap once in sequence). The clap creates a sharp spike in every waveform so you can line up tracks in seconds during editing.
5. After the call, have the guest export an uncompressed **WAV (16-bit or 24-bit)** file and send it to you via a free transfer service such as Google Drive or WeTransfer.
6. Treat the VDO.Ninja track in OBS as your **safety backup** and sync reference. Replace the guest's WebRTC audio with their clean local WAV in post whenever available.

![Diagram showing how a 48 kHz local double-ender WAV and 3-2-1 clap sync replace glitchy WebRTC audio in editing](media/double-ender-sync.svg)

## 5. Try it: Run a two-device test recording at home

Test this entire setup before you invite a real guest. You only need your computer, a phone (or a second browser tab), and a pair of headphones.

1. Create a VDO.Ninja group room on your computer and open the Director's Control Room.
2. Open the guest invite link with `&proaudio` on your phone while wearing wired earbuds or headphones.
3. Copy the phone's Solo Link from the Director panel, append `&proaudio`, and add it as a `1920x1080` Browser Source in OBS Studio.
4. Confirm OBS is set to record `.mkv` with Tracks 1, 2, and 3 enabled, and assign Host Mic to Tracks 1 and 2 and Guest 1 to Tracks 1 and 3.
5. Click **Start Recording**, do a clear **3-2-1 clap**, speak one sentence into each mic, and stop after 30 seconds.
6. Run **File > Remux Recordings** to create an `.mp4`, then verify you have clean, echo-free audio.

## 6. Common mistakes

- **Skipping headphones:** Open speakers ruin isolated tracks with bleed and create instant feedback loops when `&proaudio` is active.
- **Double-capturing guest audio in OBS:** Setting a VDO.Ninja Browser Source to **Monitor and Output** while OBS is also capturing **Desktop Audio** records your guest twice and creates an echo in the file.
- **Forgetting `&proaudio` on both ends:** Adding it only to the Director link leaves guests on default ~32 kbps mono audio.
- **Ignoring firewall blocks on OBS Browser Sources:** If VDO.Ninja loads in Chrome but stays blank inside OBS, add a Windows Firewall exception for OBS, try running OBS as administrator, or use VDO.Ninja's **Electron Capture** app as a fallback.
- **Recording straight to MP4:** A single power blip or app crash can corrupt an unfinished `.mp4`. Always record `.mkv` and remux afterward.
