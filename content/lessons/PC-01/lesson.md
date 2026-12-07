# Understand what slows down a creator PC

A creator PC does two very different jobs: live streaming in OBS Studio and editing video in DaVinci Resolve. When your computer lags, usually one specific part is maxed out while the other parts sit mostly idle. In this lesson, you will learn what each of the five main PC parts does, how to spot the real bottleneck, and how to organize your storage safely.

## Meet the five parts that affect creators

Every slowdown in streaming or editing comes down to five core parts inside your computer. Knowing their roles keeps you from guessing or buying the wrong upgrade.

1. **CPU (Central Processing Unit):** Your main processor. It runs Windows, games, audio filters, browser sources, scene logic, and software video encoding (`x264`). In DaVinci Resolve, the CPU decodes compressed timeline footage, runs Fusion math, processes audio, and manages project databases.
2. **GPU (Graphics Processing Unit):** Your graphics card. In OBS Studio, the GPU composites scenes, scales video, runs visual filters, and provides a dedicated media engine for hardware encoding. In DaVinci Resolve, the GPU is the main engine for color grading, effects, transitions, noise reduction, and scaling.
3. **VRAM (Video RAM):** Memory built directly onto your graphics card. In OBS Studio, VRAM holds frame buffers, high-resolution overlays, animated stingers, and game textures at the same time. In DaVinci Resolve, VRAM holds active video frames, color node pipelines, Fusion textures, and temporal noise reduction buffers.
4. **System RAM:** Your PC's working memory. In OBS Studio, it holds Windows, your game, OBS scenes, browser sources, and background apps like chat tools. In DaVinci Resolve, it holds open timelines, media pool metadata, and the **Fusion RAM cache**, which uses a lot of memory.
5. **Storage (NVMe or SSD):** Your drives. In OBS Studio, storage must sustain steady write speeds for local recordings, especially at high bitrates. In DaVinci Resolve, storage must read multiple video streams while reading and writing render cache and proxy files.

![Diagram comparing how CPU, GPU, VRAM, System RAM, and NVMe SSD handle OBS Studio versus DaVinci Resolve](media/pc-bottlenecks-obs-vs-resolve.svg)

## Why OBS and DaVinci Resolve lag for different reasons

A computer that streams smoothly at 1080p can still stutter badly in DaVinci Resolve. The reverse is also true.

- **OBS Studio is a real-time race:** OBS must finish drawing and encoding every frame on a strict clock, 30 or 60 times every second. If a game pushes your GPU compute to 100 percent, OBS misses frames (`Frames missed due to rendering lag`). If your CPU hits 100 percent while using `x264`, OBS drops encoded frames (`Skipped frames due to encoding lag`).
- **DaVinci Resolve is a heavy memory and decoding workload:** Resolve asks your CPU or GPU to unpack compressed video files, apply color nodes, and hold large textures in VRAM and System RAM. If VRAM runs out during 4K grading or Fusion work, Resolve stops with a `GPU Memory Full` error. If System RAM fills up, Windows starts paging data to your SSD, making app switching sluggish and causing Fusion crashes.
- **Storage behaves differently too:** Recording one stream in OBS is mostly a steady sequential write, which almost any SSD handles easily (slow spinning HDDs still struggle at high bitrates). Editing in Resolve demands fast random reads and writes for raw footage, proxies, and render cache at the same time.

## Check official DaVinci Resolve baseline specs

Before you blame a setting or a bug, compare your PC against Blackmagic Design's baseline specs for DaVinci Resolve on Windows.

- **System RAM:** **16 GB** is the minimum on Windows and Linux. **32 GB** is recommended, especially if you use Fusion or keep other apps open. (For reference, macOS Apple Silicon systems start at an 8 GB minimum and 16 GB recommended.)
- **GPU VRAM:** **2 GB to 4 GB** of discrete GPU VRAM is the bare minimum for basic operation with OpenCL 1.2, CUDA, or Metal. For **4K timelines, heavy color grading, temporal noise reduction, or Fusion**, **8 GB to 16 GB or more** of VRAM is strongly recommended. Actual VRAM needs depend on your timeline resolution and how many nodes you stack.
- **Storage:** A fast internal **SSD or NVMe** drive is strongly recommended for Windows, DaVinci Resolve, active projects, and cache files. Multi-stream 4K or 8K work needs high-throughput NVMe storage, a direct-attached RAID array, or a 10GbE NAS.

## Separate active workspace, scratch cache, and backups

Drive layout matters as much as drive speed. Putting everything in one messy place slows down editing and puts your footage at risk.

1. **Active workspace and cache (NVMe SSD):** Keep Windows, your apps, active project media, and temporary render cache on fast internal NVMe storage. On a budget desktop or laptop with one modern PCIe Gen4 NVMe drive, one drive has enough bandwidth for Windows plus 1080p editing. A dedicated second NVMe drive for active media and cache becomes noticeably helpful once you edit multi-camera 4K footage or record high-bitrate local video while gaming.
2. **Scratch disk rule:** A scratch or cache drive is **never a backup**. Cache files are temporary, constantly overwritten, and safe to delete when a project is done.
3. **Exclude cache from cloud sync:** Keep render cache and scratch folders out of OneDrive, Google Drive, or other backup tools so you do not waste bandwidth syncing giant temporary files.
4. **Archive and backups:** Store finished projects and backup copies on separate storage, such as an external USB drive and an offsite copy. You will build a full backup routine in `PC-05`.

![Diagram showing active NVMe workspace and temporary cache separated from external and offsite backups](media/scratch-disk-layout.svg)

## Try it: profile your own PC for free

Take five minutes to inspect your actual hardware using built-in Windows tools. You do not need to install anything new.

1. Press `Ctrl + Shift + Esc` to open **Windows Task Manager**.
2. Click the **Performance** tab on the left side.
3. Click **CPU**, **Memory**, **Disk**, and **GPU** one by one, and write down four numbers: your CPU model, total System RAM, drive type (NVMe SSD, SATA SSD, or HDD), and **Dedicated GPU Memory** (your VRAM).
4. Open OBS Studio or DaVinci Resolve and run your normal workflow for two minutes while watching Task Manager.
5. Note which graph climbs closest to 100 percent when you see lag. That part is your current bottleneck.

You should now have a simple one-page hardware profile of your PC and know which component works hardest during your real projects.

## Common mistakes

- **Upgrading the CPU when the GPU is at 100 percent:** If Task Manager shows your GPU pinned at 100 percent during a stream while your CPU sits at 40 percent, a faster CPU will not fix rendering lag.
- **Confusing System RAM with VRAM:** Having 32 GB of System RAM does not fix a `GPU Memory Full` error on a 4 GB graphics card. Those are two separate memory pools.
- **Syncing cache folders to the cloud:** Putting DaVinci Resolve's cache folder inside a cloud-synced folder causes constant background uploads and sluggish disk performance.
- **Recording high-bitrate video to a slow HDD:** Spinning hard drives are great for cold archive storage, but they can bottleneck high-bitrate recordings and multi-clip editing timelines.
