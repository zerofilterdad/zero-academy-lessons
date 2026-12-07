# Organize footage and back up your projects

Losing two hours of edits to a crash or hunting through 40 files named `final2.mp4` kills momentum fast. A five-minute folder habit before you import keeps every project easy to find, easy to reopen months later, and safe from a dead hard drive. This lesson gives you a reusable folder template, clean naming rules, Resolve auto-backup settings, and the 3-2-1 backup rule.

## Build a reusable six-folder template

Create one empty template folder on your computer and copy it whenever you start a new video. Never edit directly out of your Downloads or Desktop folder.

![Diagram showing a six-folder disk template from 01_Footage to 06_Exports mirrored directly into matching bins inside DaVinci Resolve's Media Pool](media/project-folder-tree.svg)

Inside your new `ProjectName` folder, create these six numbered subfolders:

- `01_Footage`: Raw camera clips, OBS recordings, and B-roll.
- `02_Audio`: Separate voiceover recordings and podcast stems.
- `03_Music`: Royalty-free music beds and sound effects.
- `04_Graphics`: Logos, thumbnails, overlays, and screenshots.
- `05_Project`: Project backup files (`.drp`), scripts, and notes.
- `06_Exports`: Finished MP4 renders ready for upload.

On Resolve's **Media** page, mirror these exact folders as **bins** in the Media Pool so finding a clip takes two seconds.

## Name files so they sort in order

Clear file names keep your folders readable even a year later.

1. Start with an **ISO date** (`YYYY-MM-DD`) so files sort automatically from oldest to newest.
2. Add a short lowercase topic name with hyphens (no spaces or special characters).
3. End with a two-digit **version number** (`v01`, `v02`, `v03`) instead of words like "final".
4. Example: `2026-12-06_stream-clip_v01.mp4` and `2026-12-06_stream-clip_v02.mp4`.

Always move and rename raw files **before** importing them into DaVinci Resolve. Moving files on disk afterward triggers red **Media Offline** warnings until you relink them.

## Turn on Live Save and Project Backups in Resolve

DaVinci Resolve can save your work automatically in the background so a sudden freeze does not wipe your edit. If your Resolve 21.x menu wording differs slightly, check the Help menu or official manual.

1. Open `DaVinci Resolve > Preferences`.
2. Switch to the **User** tab and select **Project Save and Load**.
3. Tick **Live Save** so every edit is written automatically.
4. Tick **Project Backups** and choose a safe backup folder (ideally on a second drive if you have one).
5. When a big video is finished, export a `.drp` project file into your `05_Project` folder so you have a portable copy of the edit.

## Protect your work with the 3-2-1 backup rule

Hard drives fail without warning. As a **general backup practice** widely used by creators and IT teams, follow the **3-2-1 rule** for projects you cannot afford to lose:

![Diagram of the 3-2-1 backup rule showing three copies across a local PC SSD, an external HDD, and a shaded Offsite Cloud box](media/backup-3-2-1.svg)

- **3 copies** of your important data (your working copy plus two backups).
- **2 different media types** (for example, your computer's internal SSD and an external USB hard drive).
- **1 copy offsite** (such as a cloud drive or a drive stored in another location) to protect against theft, fire, or water damage.

If cloud space is tight on a free plan, back up at least your `05_Project` files, scripts, and finished `06_Exports` offsite, and keep heavy raw footage on an external drive.

## Try it

Set up your reusable template once so every future project starts clean.

1. Create a folder called `00_Video_Project_Template` with the six subfolders `01_Footage` through `06_Exports`.
2. Duplicate that folder for a real or test project and move three sample files into it using the `YYYY-MM-DD_name_v01` naming pattern.
3. Open DaVinci Resolve, create matching bins on the **Media** page, and import your test files.
4. Open `Preferences > User > Project Save and Load` and verify **Live Save** and **Project Backups** are turned on.
5. Write down your personal 3-2-1 plan: where Copy 1 (PC), Copy 2 (second drive), and Copy 3 (offsite) will live.

## Common mistakes

- **Renaming or moving source files mid-edit:** Causes red **Media Offline** clips in Resolve until you relink them.
- **Naming files final_new_FINAL2.mp4:** Use `v01`, `v02`, `v03` so the highest number is always the newest version.
- **Storing backups on the same internal drive:** If that single drive dies, both the project and the backup disappear together.
- **Forgetting to back up `.drp` project files:** Raw footage alone does not save the hours you spent cutting.
