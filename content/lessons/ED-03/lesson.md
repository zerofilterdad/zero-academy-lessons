# Set up DaVinci Resolve and learn the seven pages

DaVinci Resolve 21 puts video editing, color, audio mixing, and export inside one free program with no watermark. Opening it for the first time can feel overwhelming because it has multiple workspaces. This lesson shows you what each workspace does, how to lock in your project settings before importing clips, and how to use proxies for smooth playback.

## Check your Windows requirements first

The current line is **DaVinci Resolve 21** (21.0 launched in June 2026, followed by 21.1 and 21.2). Check the readme that ships with your installer because exact driver numbers can shift slightly between point releases.

- **Operating system:** Windows 10 Creators Update or later. (macOS 21 minimums were not confirmed in our notes; check the installer readme on Mac or Linux.)
- **Memory (RAM):** At least **16 GB RAM**, or **32 GB RAM** if you plan to use the Fusion page.
- **Graphics (GPU):** An integrated GPU or discrete GPU with at least **4 GB VRAM** supporting OpenCL 1.2 or CUDA 12.8.
- **Drivers:** Install official AMD or Intel drivers, or NVIDIA Studio driver 581.57 or newer (check your installer readme for the exact version).
- **Free limits:** Free exports up to **UHD (3840x2160) at 60 fps** in 8-bit, adds no watermark, and uses a single processing GPU on Windows and Linux.

## Meet the seven pages

Resolve organizes editing from left to right along the bottom bar. Resolve 21 also added a **Photo** page, while the seven classic video pages stay in the same left-to-right order.

![Diagram of DaVinci Resolve's seven pages arranged left to right as a production pipeline, highlighting Media, Edit, Fairlight, and Deliver for daily beginner work](media/resolve-seven-pages.svg)

- **Media:** Import and organize your video, audio, and image files into bins.
- **Cut:** Fast assembly edits, useful for quick short-form cuts.
- **Edit:** The classic timeline editor where you will spend most of your time.
- **Fusion:** Node-based motion graphics and visual effects (skip this on day one).
- **Color:** Color correction and creative looks.
- **Fairlight:** Audio mixing, leveling, and loudness meters.
- **Deliver:** Final video export.

## Set Project Settings before you import

In DaVinci Resolve, **the project timeline frame rate cannot be changed once a timeline exists**. Always set resolution and frame rate first. If your version differs slightly from the menu names below, check the Help menu or official manual.

1. Open the **Project Manager** and click **New Project**. Give it a clear name such as `Long_1080p30`.
2. Open `File > Project Settings` (or click the gear icon at the bottom right) and select **Master Settings**.
3. Set **Timeline resolution** to **1920x1080 HD** (or **3840x2160 UHD**).
4. Set **Timeline frame rate** to match your recording, usually **30** or **60** fps.
5. Set **Playback frame rate** to the same number, then click **Save**.

To make a **vertical Short (9:16)** inside a project, create a new timeline, untick **Use Project Settings**, and set the resolution to **1080x1920** (recent versions also offer a **Use vertical resolution** checkbox).

## Import media and generate proxies

Hardware-accelerated H.264 and H.265 decoding is listed as a Studio feature, so heavy 4K, H.265, or AV1 clips can stutter on the free version. **Proxy media** solves this by creating small, fast copies for editing while keeping your full-quality originals for final export.

![Diagram comparing a heavy original video file linked to a lightweight proxy copy for smooth editing, with final export returning to the original file](media/proxy-workflow.svg)

1. Click the **Media** page at the bottom of the screen.
2. Browse to your footage folder in **Media Storage** and drag clips into the **Media Pool**.
3. If playback feels sluggish, select the heavy clips in the Media Pool, right-click, and choose **Generate Proxy Media** (or **Generate Optimized Media**).
4. In the top menu, open `Playback` and enable **Use Proxy Media if Available** (check the official manual if your menu wording differs).
5. When you export on the Deliver page, Resolve automatically uses your original full-quality files.

## Try it

Build two clean project templates so you never fight mismatched settings.

1. Open Resolve 21 and click each page button along the bottom bar. Write one sentence describing what each page does.
2. Create a new project named `Long_1080p30`, set Master Settings to 1920x1080 at 30 fps, and save.
3. Import one test clip onto the Media page, right-click it, and run **Generate Proxy Media**.
4. Create a second project named `Short_vertical` and create a 1080x1920 vertical timeline with **Use Project Settings** unticked.

## Common mistakes

- **Importing before setting frame rate:** Dropping a 60 fps OBS recording into a 24 fps default timeline produces choppy motion.
- **Trying to export on the Edit page:** Full export controls live on the **Deliver** page (or via Quick Export).
- **Skipping proxies on heavy clips:** Trying to cut raw 4K H.265 footage without proxies wastes time waiting on stuttery playback.
- **Jumping into Fusion too early:** Master Media, Edit, Fairlight, and Deliver first before learning node-based effects.
