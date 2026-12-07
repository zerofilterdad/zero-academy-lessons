# Fix laggy editing timelines, codecs, VFR, and proxies

A small video file from your phone or camera can make a fast editing PC stutter, while a much larger editing file scrubs smoothly. That happens because recording codecs are built to save space, not to jump backward and forward on a timeline. In this lesson, you will learn how editing codecs work, how to fix Variable Frame Rate audio drift, and how to set up a clean proxy workflow in DaVinci Resolve.

## Inter-frame versus intra-frame codecs

A **codec** is the method used to compress and unpack video. Two codec families behave very differently in an editor.

- **Inter-frame codecs (`Long-GOP`), such as `H.264 (AVC)`, `H.265 (HEVC)`, and `AV1`:** These store a complete picture (called an **I-frame**) only once in a while. Between keyframes, they only save the **changes** (`P-frames` and `B-frames`). This keeps file sizes tiny for streaming and camera SD cards, but it is hard to edit. When you scrub backward or jump to a cut, your CPU or GPU must decode an entire group of pictures on the fly, causing stutter and frozen previews.
- **Intra-frame codecs (`All-I`), such as `Avid DNxHR` (`LB`, `SQ`, `HQ`) and `Apple ProRes` (`Proxy`, `422`):** These store every single frame as a complete, independent image. Your editor can jump to any frame instantly with very little CPU decode work. The trade-off is larger file sizes and higher disk bandwidth needs.

![Diagram comparing Inter-frame Long-GOP H.264 and HEVC frames against Intra-frame All-I DNxHR and ProRes frames](media/inter-frame-vs-intra-frame.svg)

## Spot and fix the Variable Frame Rate (VFR) trap

Smartphones, screen recorders, and video call captures (such as Zoom or Teams) often record in **Variable Frame Rate (`VFR`)**. To save space, they lower or raise the frame rate on the fly depending on how much motion is on screen.

Professional video editors expect **Constant Frame Rate (`CFR`)** math, such as an exact `29.97` or `60.00` frames per second. When you drop a `VFR` clip onto a timeline, you can get progressive audio and video drift, stuttery playback, and crashes. That happens even on a fast PC and even after you create proxies.

Follow these steps whenever phone or screen footage drifts out of sync:

1. Inspect the clip with **MediaInfo** (free) if you suspect audio drift and check whether the frame rate mode is variable.
2. Open a free transcoder such as **HandBrake**, **FFmpeg**, or **Shutter Encoder**.
3. Convert the clip to **Constant Frame Rate (`CFR`)** before importing it into DaVinci Resolve.
4. Import the new `CFR` file into your project instead of the original `VFR` file.

## Know DaVinci Resolve Free versus Studio codec limits on Windows

Windows creators upgrading from phones to mirrorless cameras often hit an unexpected wall with 10-bit files. Know the difference between the two Windows editions:

- **DaVinci Resolve (Free) on Windows:** Supports `H.264` and `H.265` decoding and encoding through Windows OS and hardware profiles, capped at **UHD (`3840x2160`) and 60 FPS**.
- **10-bit HEVC caveat in Free:** Decoding 10-bit `H.265` on Windows in the Free version depends on OS codecs, specifically Microsoft's **HEVC Video Extensions**. Some PC makers pre-install it; if yours did not, it is a small Microsoft Store add-on (around $0.99 as of December 2026, subject to Microsoft pricing—check the Microsoft Store on your PC). Complex **10-bit 4:2:2** camera files may still fail to decode or appear as `Media Offline` in the Free version.
- **DaVinci Resolve Studio (Paid) on Windows:** Unlocks full GPU-accelerated decoding and encoding across 8-bit, 10-bit, and 12-bit profiles (including `4:2:2` and `4:4:4` chroma subsampling), removes the 4K/60fps cap, and adds more delivery options. Check Blackmagic Design's official Supported Codecs list in the docs hub for your exact camera format.

## Set up a DaVinci Resolve proxy media workflow

**Proxies** are lightweight, edit-friendly duplicate files linked by metadata to your full-quality camera originals. You edit smoothly on the proxies, and DaVinci Resolve automatically switches back to the original camera files when you export.

1. Open **Project Settings**, go to **Master Settings**, and scroll to **Proxy Generation**.
2. Set the proxy codec to **`DNxHR LB`**. It works reliably across Windows, Mac, and Linux in both DaVinci Resolve Free and Studio. (Mac or supported setups can also use `ProRes Proxy`.)
3. Import your clips into the **Media Pool**, select them, right-click, and click **Generate Proxy Media**. You can also use the bundled **Blackmagic Proxy Generator** app to watch an ingest folder and build proxies automatically.
4. In the top menu, click **Playback**, select **Proxy Handling**, and choose **Prefer Proxies**.
5. Remember the hardware limit: proxies slash CPU decoding load and disk read demands, but they cannot bypass hard VRAM limits during heavy Fusion visual effects or dense 4K color grading nodes.

![Workflow diagram from VFR clip conversion in HandBrake to DNxHR LB proxy editing and full-resolution export in DaVinci Resolve](media/vfr-and-proxy-workflow.svg)

## Try it: generate DNxHR LB proxies on a test clip

Test the proxy workflow on one compressed clip at home with zero cost.

1. Open **DaVinci Resolve** and create a new test project.
2. Click the gear icon in the bottom-right corner to open **Project Settings**, go to **Master Settings**, find **Proxy Generation**, set Proxy Media Format to **`DNxHR LB`**, and click **Save**.
3. Drag one 1-minute `H.264` or `H.265` recording into the **Media Pool**.
4. Right-click the clip in the Media Pool and choose **Generate Proxy Media**. Wait for the progress bar to finish.
5. Click **Playback** in the top menu, choose **Proxy Handling**, and select **Prefer Proxies**.
6. Drag the clip onto a timeline and scrub quickly forward and backward with the playhead.

You should see instant, responsive scrubbing even when dragging backward across the timeline.

## Common mistakes

- **Skipping the `VFR` to `CFR` step:** Generating proxies from a `VFR` phone clip copies the timing problem into your edit. Always convert `VFR` footage to `CFR` first.
- **Generating proxies and forgetting to turn them on:** If **Playback**, **Proxy Handling** is not set to **Prefer Proxies**, DaVinci Resolve keeps playing the heavy original files.
- **Panicking when `DNxHR` proxy files look larger or softer in preview:** Proxies are temporary editing helpers. DaVinci Resolve automatically uses your sharp, full-resolution originals during final export.
- **Leaving old proxy folders forever:** Once a project is exported and backed up, delete its temporary proxy files so they do not fill your active NVMe drive.
