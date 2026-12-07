# Export for YouTube and vertical video in Resolve

A great edit still looks blurry if you export with the wrong bitrate, frame rate, or shape. Resolve's **Deliver** page lets you match YouTube's official upload recommendations in a few clicks. This lesson covers the exact settings for 1080p, 4K, and 1080x1920 vertical exports.

## Match YouTube's recommended upload specs

YouTube re-encodes every uploaded video, so giving it a clean file that matches its published guidelines keeps your picture sharp.

- **Container:** **MP4** with the moov atom at the front (**Fast Start**).
- **Video codec:** **H.264** High Profile, progressive scan, 4:2:0 color, closed GOP of half the frame rate.
- **Color space:** **BT.709** for standard dynamic range (SDR) video.
- **Frame rate:** Upload at the same frame rate you recorded (such as 30 fps or 60 fps).
- **Audio:** **AAC-LC** (or Opus) at **48 kHz** stereo.
- **Aspect ratio:** **16:9** is standard for long-form, and YouTube's player adapts automatically to **9:16** vertical and square videos.

## Choose the right bitrate for 1080p, 4K, and vertical

Bitrate controls how much data goes into every second of video. Too low makes fast gameplay blocky; far too high wastes disk space and upload time.

![Three Deliver page preset cards comparing settings for YouTube 1080p60, YouTube 4K, and Vertical 1080x1920](media/deliver-preset-cards.svg)

YouTube's published **SDR bitrate** recommendations are:

- **1080p (1920x1080):** **8 Mbps** at 24/25/30 fps, and **12 Mbps** at 48/50/60 fps. (In Resolve, 12 Mbps equals 12,000 Kb/s; many creators use 12,000 to 16,000 Kb/s for 1080p60.)
- **4K UHD (3840x2160):** **35 to 45 Mbps** at 24/25/30 fps, and **53 to 68 Mbps** at 48/50/60 fps.
- **Vertical 1080x1920:** Use the same H.264/AAC codec settings and 1080p bitrate targets as horizontal 1080p, exported from a true 1080x1920 timeline.

Remember that DaVinci Resolve Free caps exports at **UHD (3840x2160) at 60 fps** and uses software or limited hardware encoding for H.264, so renders may take longer than in Studio.

## Set up and run your export on the Deliver page

If a menu label looks slightly different in your Resolve 21.x build, check the Help menu or official manual.

1. Click the **Deliver** page (rocket icon) at the bottom right.
2. In **Render Settings** (top left), pick the **YouTube** preset or choose **Custom Export**.
3. Give your file a clear name and choose your `06_Exports` folder under **Location**.
4. Under **Video**, set **Format** to **MP4**, **Codec** to **H.264**, **Resolution** to **1920x1080** (or **3840x2160**), and **Frame Rate** to match your timeline.
5. Under **Quality**, choose **Restrict to** and enter **12000** to **16000** Kb/s for 1080p60 (or **8000** Kb/s for 1080p30).
6. Switch to the **Audio** tab and confirm **Codec** is **AAC**, **Sample Rate** is **48000** (48 kHz), and bitrate is **320 Kb/s** stereo.
7. Above the timeline, verify **Render** is set to **Entire Timeline** (not In/Out Range).
8. Click **Add to Render Queue**, then click **Render All** on the right.

## Export a vertical 1080x1920 Short cleanly

Never export a vertical clip from a 16:9 timeline, or your video will have thick black bars on both sides.

1. Open your **1080x1920** vertical timeline (created with **Use Project Settings** unticked, or with **Use vertical resolution** enabled).
2. Switch to the **Deliver** page and confirm the resolution reads **1080 x 1920**.
3. Keep Format as **MP4**, Codec as **H.264**, Audio as **AAC 48 kHz**, and match your timeline frame rate.
4. Add to Render Queue and click **Render All**, then open the exported MP4 to confirm it fills a vertical frame edge to edge.

## Try it

See how bitrate changes file size and picture sharpness on your own footage.

1. Open a 30-second edited clip on the **Deliver** page.
2. Export three copies of the exact same clip with **Restrict to** set to **4000 Kb/s**, **12000 Kb/s**, and **30000 Kb/s**.
3. Check the file size of each MP4 in your folder.
4. Watch all three files full screen and look closely at moving edges, text, and shadows to see why 12 Mbps is a strong 1080p60 baseline.

## Common mistakes

- **Exporting only an In/Out range:** Leaving stray In/Out markers on the timeline exports just a short slice. Always check **Entire Timeline**.
- **Exporting vertical from a 16:9 timeline:** Produces black sidebars that ruin phone viewing.
- **Mismatched frame rates:** Exporting a 60 fps timeline at 30 fps (or vice versa) makes motion look jerky.
- **Using 44.1 kHz audio:** YouTube recommends **48 kHz** stereo AAC.
