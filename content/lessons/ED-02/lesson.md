# Record in OBS so editing is easy

Good editing starts before you press Record. If you record with the wrong container, frame rate, or audio layout, you will fight crashes, sync drift, and music baked under your voice. This lesson sets up OBS Studio so your recordings drop straight into your editor ready to cut.

## Pick Hybrid MP4 (or MKV plus remux)

Standard MP4 files can become unreadable if your computer crashes or loses power mid-recording. **Hybrid MP4**, added in **OBS 30.2**, fixes this problem.

- Hybrid MP4 writes as a fragmented file while you record and soft-remuxes when you stop. Even an unfinished file stays playable after a crash.
- It opens directly in editors like DaVinci Resolve without an extra remux step, and it supports chapter markers.
- **Hybrid MOV** (added in **OBS 32.0**) works the same way and is safer if you ever need uncompressed PCM audio.
- On older OBS versions without Hybrid MP4, record in **MKV** and convert afterward with `File > Remux Recordings`. Remuxing copies the streams into an MP4 without re-encoding the video.

## Set up separate audio tracks before recording

You cannot split a mixed audio track after the recording is finished. Remuxing does not separate tracks either. You must route your audio into separate stems before you record.

![Diagram showing OBS audio sources routed to tracks 1 through 4, saved as Hybrid MP4, and opened as separate audio lanes in an editor](media/obs-to-editor-flow.svg)

If your OBS version uses slightly different menu names, check the Help menu or the official [OBS Knowledge Base](https://obsproject.com/kb/hybrid-mp4).

1. Open `Settings > Output` and change **Output Mode** to **Advanced**.
2. Open the **Recording** tab and set **Type** to **Standard**.
3. Set **Recording Format** to **Hybrid MP4** (or **MKV** on older OBS).
4. Tick **Audio Track** boxes **1, 2, 3, and 4**.
5. Open `Edit > Advanced Audio Properties` and route your sources:
6. Put **Mic** on Tracks **1 and 2**, **Game** on Tracks **1 and 3**, and **Music or alerts** on Tracks **1 and 4**. Track 1 stays a full mix for quick previewing, while Tracks 2, 3, and 4 are clean stems for editing.

## Use AAC at 48 kHz, not PCM

Using PCM audio inside an MKV and remuxing to MP4 can cause some apps to lose extra audio tracks. PCM-in-MP4 is also not supported by every video editor.

1. Open `Settings > Audio` and set **Sample Rate** to **48 kHz**. This matches YouTube's recommended audio sample rate.
2. In `Settings > Output > Recording`, set the **Audio Encoder** to **AAC** (such as FFmpeg AAC).
3. If you specifically need PCM audio for another workflow, choose **Hybrid MOV** instead of MP4.

## Match frame rate and recording quality

Your recording frame rate should match the timeline frame rate you plan to edit in. Mixing 60 fps footage into a 30 fps timeline without planning can make motion look uneven.

1. Open `Settings > Video` and set **Common FPS Values** to **30** or **60**.
2. In `Settings > Output > Recording`, pick your hardware video encoder (**NVENC**, **AMF**, or **QSV** for H.264 or HEVC).
3. Set **Rate Control** to **CQP** (or **CQ**) around **18 to 23**. Lower numbers give higher quality and larger files.
4. Set **Keyframe Interval** to **2 s**.

Note: OBS records at the constant frame rate you choose, but dropped frames or variable-frame-rate capture sources can still cause audio drift in editors. Remuxing keeps variable frame rate as it is. If a clip drifts out of sync, common creator practice is to transcode that clip to a constant-frame-rate copy using a free tool like HandBrake or Shutter Encoder before editing.

## Try it

Test your setup with a short recording before you record a full stream or video.

1. Start a 2-minute recording in OBS while speaking into your mic, playing a game sound, and playing a short music track.
2. Stop the recording and drag the Hybrid MP4 file into DaVinci Resolve (or another multi-track editor).
3. Drop the clip onto a timeline and confirm you see four audio tracks (A1 through A4).
4. Mute Track 4 (Music) and play the timeline. You should hear your voice and game without the music.

## Common mistakes

- **Recording plain MP4 on older OBS:** One crash can ruin hours of footage. Always use Hybrid MP4 or MKV.
- **Enabling only Track 1:** You will not be able to lower loud game audio or remove background music later.
- **Recording at streaming bitrates (such as 6 Mbps CBR):** Streaming bitrates look blocky when you zoom or re-encode during editing. Use CQP/CQ for local recordings.
- **Using PCM with MP4 remux:** Switching to AAC 48 kHz avoids missing tracks in editors.
