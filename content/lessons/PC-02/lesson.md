# Pick the right video encoder: NVENC, Quick Sync, AMF, or x264

Every time you go live or hit record in OBS Studio, a video encoder compresses raw frames into a stream or file. Picking the wrong encoder can drop your game frame rate, overheat your CPU, or make recordings look blurry. In this lesson, you will learn how hardware and software encoders differ, which encoder fits your PC, and which rate control to use for streaming versus recording.

## Hardware encoders versus software encoding (x264)

A **video encoder** turns raw screen and camera frames into compressed video. OBS Studio gives you two main families of encoders.

- **Hardware encoders (`NVENC`, `Quick Sync`, `AMF`):** These run on a dedicated silicon block built into your graphics card or Intel integrated graphics. Because that block works separately from your main CPU and 3D game cores, it encodes video with very little impact on CPU usage or game frame rates. A hardware encoder is the recommended default for almost every single-PC creator.
- **Software encoding (`x264`):** This runs directly on your main CPU. On slower presets, `x264` can deliver strong compression at tight streaming bitrates, but it puts heavy load on your CPU, raises temperatures, and causes frame-time spikes in games. Reserve `x264` for a dedicated streaming PC in a dual-PC setup, or for older PCs that lack a modern hardware encoder.

## Choose the right encoder for your PC

Match your OBS encoder to the graphics hardware you identified in `PC-01`.

1. **NVIDIA NVENC (First choice on modern NVIDIA GPUs):** Runs on dedicated silicon on NVIDIA GTX 750 Ti, 900-series, and newer cards. **Turing (RTX 20-series) and newer** cards match or beat the `x264` medium preset in quality. **RTX 40-series and newer** cards also add hardware **AV1** encoding.
2. **Intel Quick Sync (QSV):** Runs on Intel integrated graphics (iGPU) built into Intel Core CPUs (Sandy Bridge 2xxx and newer, with Haswell 4xxx and newer recommended; modern Intel Arc and Core Ultra chips add AV1). Make sure the Intel iGPU is active and connected properly. Quick Sync is a strong choice if you do not have a discrete graphics card or want to offload encoding to your Intel iGPU.
3. **AMD AMF:** Runs on the dedicated encoder block on AMD Radeon GPUs on Windows and Linux. Keep your **AMD Adrenalin** drivers updated to avoid compression artifacts. Note that encoding quality and B-frame or AV1 support vary by AMD RDNA generation.
4. **x264 (CPU software):** Works on any PC with no GPU encoder required. Use it only on a dedicated second streaming PC with plenty of CPU headroom, or when no usable hardware encoder is present.

![Decision diagram showing how to pick NVIDIA NVENC, Intel Quick Sync, AMD AMF, or x264 based on your PC hardware](media/encoder-selection-decision.svg)

## Set up live streaming with CBR

Live streaming platforms require a steady flow of data so ingest servers do not stall. In OBS Studio, open **Settings**, click **Output**, change **Output Mode** to **Advanced**, and open the **Streaming** tab.

1. **Select your encoder:** Pick your hardware encoder (`NVENC`, `Quick Sync`, or `AMF`) or `x264` if on a dedicated streaming PC.
2. **Set Rate Control to `CBR`:** **Constant Bitrate (`CBR`)** sends the same number of kilobits every second. Streaming servers require `CBR` for stable delivery.
3. **Set Keyframe Interval to `2` seconds:** A keyframe is a full reference frame. Two seconds is the standard platform requirement.
4. **Set Bitrate:** Match your bitrate to your platform ceiling and tested upload headroom (you will calculate exact numbers in `PC-04`).
5. **Apply NVENC streaming baseline:** Set Preset to `P5` through `P7` (drop to `P4` if overloaded), Tuning to `High Quality`, Multipass Mode to `Two Passes (Quarter Resolution)` or `Two Passes (Full Resolution)` (drop to `Single Pass` if your GPU is maxed out), and Max B-frames to `2`.
6. **Apply x264 streaming baseline (if using CPU encoding):** Set CPU Usage Preset to `veryfast`. Move to `faster` only after confirming you have plenty of spare CPU headroom.

## Set up local recording with quality-based rate control

For local recording, you are writing to your own drive instead of sending data over the internet. Official OBS guidance recommends **quality-based rate controls** instead of `CBR`. That lets the encoder use fewer bits on still screens and more bits during fast motion, giving you smaller files and sharper video.

Open the **Recording** tab inside **Settings** and **Output** (with **Output Mode** set to **Advanced**), then apply the baseline for your encoder:

- **NVIDIA NVENC:** Rate Control `CQP` (Constant QP), CQ Level `16` to `23` (lower numbers mean higher quality and larger files), Preset `P5`, Tuning `High Quality`, Profile `High`.
- **AMD AMF:** Rate Control `CQP`, CQ Level `16` to `23`, Preset `Quality`, Profile `High`.
- **Intel Quick Sync (QSV):** Rate Control `ICQ`, ICQ Quality `16` to `23`, Target Usage `TU4`, Profile `High`.
- **x264:** Rate Control `CRF`, CRF `16` to `23`, CPU Usage Preset `veryfast`.

![Comparison diagram of CBR steady bitrate for live streaming versus CQP, ICQ, and CRF quality-based recording](media/cbr-vs-cqp-rate-control.svg)

## Try it: run the OBS baseline and test a recording

You can safely test your encoder settings at home without going live.

1. Open **OBS Studio**.
2. Click **Tools** in the top menu and select **Auto-Configuration Wizard**. This built-in tool benchmarks your PC and applies safe starting settings.
3. After the wizard finishes, open **Settings**, click **Output**, and switch **Output Mode** to **Advanced**.
4. On the **Streaming** tab, verify your hardware encoder is selected, Rate Control is `CBR`, and Keyframe Interval is `2`.
5. On the **Recording** tab, select your hardware encoder, switch Rate Control to `CQP` (NVENC/AMF), `ICQ` (Quick Sync), or `CRF` (x264), and set the quality level to `20`.
6. Click **OK**, start a 30-second local recording while moving a window or running a game, and stop the recording.
7. Play back the clip to confirm smooth motion and clear text. If the file looks slightly soft, lower the quality number toward `16`. If the file is too large, raise it toward `23`.

You should now have a clean, repeatable OBS setup with separate rate controls for streaming and recording.

## Common mistakes

- **Using `x264` on a single gaming PC:** Running both a modern game and CPU encoding causes high heat, stutter, and `Encoding overloaded` warnings. Use your hardware encoder instead.
- **Recording locally with `CBR`:** `CBR` wastes drive space during quiet moments and can starve fast-action scenes of detail. Always switch local recordings to `CQP`, `ICQ`, or `CRF`.
- **Cranking NVENC to `P7` on a struggling GPU:** Higher presets look only slightly sharper while costing extra GPU work. If OBS struggles, `P4` or `P5` with `Single Pass` keeps frames smooth.
- **Forgetting to update AMD Adrenalin drivers:** Older AMD drivers can introduce visual artifacts in AMF recordings. Keep your driver current before tweaking advanced settings.
