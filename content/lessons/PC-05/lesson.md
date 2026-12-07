# Keep Windows clean, backed up, and ready for recording

A smooth stream or edit does not depend only on fast parts. Default Windows settings, rushed driver updates, full SSDs, and missing backups cause more creator disasters than weak hardware. In this lesson, you will configure Windows for reliable capture, keep your SSD fast, and build a 3-2-1 backup routine that protects your projects and OBS setup.

## Choose NVIDIA Studio versus Game Ready drivers

If your PC has an NVIDIA graphics card, you can choose between two official driver branches inside the **NVIDIA App**. Both branches share the exact same core rendering architecture and **NVENC** hardware encoding libraries on the same branch, so encoding quality and speed are identical.

- **Game Ready Driver (GRD):** Released frequently for day-one AAA game launches and patches. Choose this if you stream brand-new games on launch day, knowing frequent releases carry a slightly higher chance of short-term bugs in capture hooks or creative apps.
- **Studio Driver (SD):** Released less frequently after extended stability testing across DaVinci Resolve, Premiere Pro, Blender, and OBS Studio. Choose this if you both edit and stream and value crash-free reliability over day-one game patches.
- **Timing rule:** Never update GPU drivers 15 minutes before a live stream or a tight upload deadline. Update on a quiet day and run a 2-minute test afterward.

## Configure Windows Game Mode and HAGS for OBS

Two Windows settings directly affect OBS Studio stability.

1. **Turn Windows Game Mode ON (Recommended by OBS):** Open **Settings**, **Gaming**, **Game Mode**, and toggle it **ON**. Game Mode helps prevent Windows Update from installing drivers or restarting mid-stream and prioritizes active game and capture stability.
2. **Turn HAGS OFF when troubleshooting OBS (Recommended by OBS KB):** **Hardware-Accelerated GPU Scheduling (`HAGS`)** lets the graphics card manage its own VRAM scheduling. On Windows 11, open **Settings**, **System**, **Display**, **Graphics**, **Change default graphics settings**, turn **Hardware-accelerated GPU scheduling** **OFF**, and reboot. On Windows 10, open **Settings**, **System**, **Display**, **Graphics Settings**, turn it **OFF**, and reboot.
3. **Know the modern hardware exception:** OBS officially warns that `HAGS` often causes GPU starvation, stuttering, NVENC errors, or capture failures alongside heavy 3D games. However, some modern Windows 11 and RTX 40-series setups need `HAGS` ON for features like **DLSS Frame Generation**. Only leave `HAGS` ON if a specific game feature requires it and your OBS Stats dock confirms zero rendering or encoding lag.

## Set Windows Power Mode and clean up SSD space

Power throttling and nearly full SSDs quietly slow down recording and editing.

1. **Check Power Mode:** On Windows 11, open **Settings**, **System**, **Power and battery**, **Power mode**. Set it to **Best performance** during live streams or heavy renders to prevent aggressive CPU speed drops. **Balanced** is fine for everyday desktop work, and laptop creators should always plug into wall power before streaming or editing.
2. **Turn on Storage Sense:** Open **Settings**, **System**, **Storage**, **Storage Sense** and enable it so Windows automatically clears temporary files, old Windows update logs, and Recycle Bin clutter.
3. **Keep 15 to 20 percent SSD headroom free:** As a hardware-dependent best practice, keep at least **15 to 20 percent** free space on your OS drive and active NVMe scratch drives. Full SSDs lose SLC write cache speed during long recordings and DaVinci Resolve cache writes.
4. **Purge old DaVinci Resolve render cache:** Periodically clear DaVinci Resolve's `CacheClip` folder for finished projects so old cache files do not silently eat hundreds of gigabytes.

![Summary panel of Windows creator settings: NVIDIA Studio vs Game Ready, Game Mode ON, HAGS OFF, Power Mode, and 15-20 percent SSD free space](media/windows-creator-settings.svg)

## Protect your work with the 3-2-1-1-0 backup rule

Drives fail without warning. Follow the **3-2-1** backup standard (plus the modern ransomware add-on, **3-2-1-1-0**):

- **3 total copies** of important data: one working copy plus two backups.
- **2 different storage media types:** for example, your internal NVMe SSD plus an external USB hard drive or direct-attached storage (DAS).
- **1 offsite copy:** cloud backup (such as Backblaze, IDrive, OneDrive, or Google Drive) or an external drive stored at another physical location.
- **1 offline ("air-gapped") copy:** an external archive drive kept unplugged when not actively backing up, protecting against ransomware or accidental deletion.
- **0 restore errors:** test restoring one project occasionally so you know your backups actually work.

Back up your **project databases and project files**, **raw assets**, **final exports**, and **OBS settings**. Always **exclude** temporary render cache (`CacheClip`) and NVMe scratch folders from cloud sync.

![Diagram illustrating the 3-2-1-1-0 backup strategy and which creator files to back up versus exclude](media/backup-3-2-1-1-0.svg)

## Back up OBS profiles and scene collections

Rebuilding OBS scenes, audio filters, and stream profiles from scratch takes hours. Export them whenever you finish a major layout change.

1. Open **OBS Studio**.
2. Click **Profile** in the top menu and select **Export** to save your encoder and output settings to your backup folder.
3. Click **Scene Collection** in the top menu and select **Export** to save your scenes, sources, and filters as a JSON file.
4. Copy both exported folders into your external drive and cloud backup alongside your project files.

## Try it: run a 10-minute Windows creator tune-up

Complete this free checklist before your next recording session.

1. Open **Settings**, **Gaming**, **Game Mode** and confirm it is **ON**.
2. Check **Hardware-accelerated GPU scheduling** under Windows Graphics settings. If you saw any rendering or encoding lag in `PC-04`, turn it **OFF** and plan a quick reboot.
3. Open **Settings**, **System**, **Storage**, verify your OS and active project SSDs each have at least **15 to 20 percent** free space, and turn on **Storage Sense**.
4. Open **OBS Studio**, run **Profile**, **Export** and **Scene Collection**, **Export**, and save them in a dedicated backups folder.
5. Check whether your backup folder is copied to at least one second drive or cloud destination.

You should now have a cleaner Windows setup and a saved copy of your OBS configuration ready to restore if anything ever breaks.

## Common mistakes

- **Updating GPU drivers right before going live:** A surprise driver change can reset capture permissions or introduce bugs with zero time left to troubleshoot.
- **Believing Studio Drivers have weaker NVENC performance:** On the same driver branch, NVIDIA Studio and Game Ready drivers use the exact same NVENC libraries and deliver identical encoding quality.
- **Assuming cloud sync equals a complete backup:** If ransomware encrypts your files or you delete a folder by mistake, synced folders can mirror that damage—an unplugged offline drive protects against that.
- **Forgetting to clean `CacheClip`:** DaVinci Resolve render caches grow silently over months until your editing SSD slows to a crawl.
