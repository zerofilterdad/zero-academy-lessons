# Make your own LUT and load it everywhere

One `.cube` file can give your livestreams in OBS, your YouTube edits in DaVinci Resolve, and your Shorts in CapCut the exact same visual signature. Instead of buying mystery LUT packs, you can build a clean look tailored to your own room and camera for free. In this lesson you will export a `.cube` file and load it across four major apps.

## Build and export a .cube in the LUT Lab

The built-in **LUT Lab** below lets you design a look and download a spec-compliant `.cube` file in seconds.

1. First test an **identity LUT**: keep all sliders on **Neutral** and export a `.cube` file. Loading an identity LUT in any app should leave the picture completely unchanged—this proves your import path works.
2. Next, dial in your actual look: start with a gentle contrast bump, subtle saturation or vibrance, and optional warm/cool split-toning.
3. Choose **33-point** as your default export size (use **65-point** only if you have strong curves that show banding at 33).
4. Click export and save the `.cube` file in a dedicated folder such as `Documents/LUTs` so every app can find it.

![Workflow showing one .cube LUT file loading into DaVinci Resolve, CapCut Desktop, Premiere Pro, and OBS Studio](media/lut-everywhere-workflow.svg)

## Generate and install a LUT in DaVinci Resolve (free)

You can also author and reuse `.cube` files directly inside the free version of **DaVinci Resolve**.

To **generate** a LUT from your grade:

1. Open the **Color** page and grade your clip (for best results, correct on one node and put your creative look on a second node).
2. Right-click the clip's thumbnail in the clip strip.
3. Choose **Generate LUT > 33 Point Cube** (or **65 Point Cube** for strong hue shifts).
4. Name the file and save it into Resolve's LUT folder.

To **install** any external `.cube` file (such as one from the LUT Lab):

1. Open **Project Settings > Color Management > Open LUT Folder**.
2. Copy your `.cube` file into that folder.
3. Refresh the LUT list in Color Management (exact button and node menu wording can vary by Resolve version), then apply the LUT to a color node.

## Load a LUT in CapCut Desktop and Premiere Pro

### CapCut Desktop (free)

1. Select your clip (or add an **Adjustment layer** to grade many clips at once).
2. Go to **Adjustment > LUT > Import** and pick your `.cube` file (CapCut Desktop supports `.cube` and `.3dl`).
3. Use the **Intensity** slider to blend the look down to 50 to 80 percent.

Important limits: **CapCut Online (web) cannot import custom LUTs**. Also unzip downloaded LUT packs first, and never rename another file format to `.cube`.

### Adobe Premiere Pro

1. Go to **File > New > Adjustment Layer** and place it over your clips.
2. Open **Lumetri Color > Creative > Look > Browse** and choose your `.cube` file.
3. Remember the slot rule: **Basic Correction > Input LUT** is for technical camera conversion (like log to Rec.709), while **Creative > Look** is for creative style LUTs.

Note on a known 2025 Premiere bug: if **Browse** reloads the previous LUT instead of opening the file picker, users report two workarounds—untick **Auto-Refresh Input LUT/Look** in the Lumetri panel menu, or browse from **Effect Controls** instead.

## Load your LUT in OBS Studio

OBS Studio includes a free built-in **Apply LUT** filter under **Effect Filters** that accepts both `.cube` and `.png` LUT files (older OBS versions required 512x512 PNG LUTs).

1. Open the **Filters** window on your webcam or video source (menu wording can vary slightly between OBS versions).
2. Under **Effect Filters**, add **Apply LUT**.
3. Set **Path** to your `.cube` file.
4. Adjust **Amount** between **0.0** (completely off) and **1.0** (full strength; default is **1.0**). A value around **0.5** to **0.6** is a safe starting point for live cameras.

Heads up: some OBS forum users have reported an unresolved issue where certain LUTs generated in DaVinci Resolve did nothing in OBS. Always test your `.cube` on a local preview before going live.

## Try it

Put your LUT into a real streaming setup right now.

1. In the **LUT Lab** below, build a clean, subtle look for your webcam (slight contrast and gentle warmth or teal-orange).
2. Export it as a **33-point `.cube`** file and save it in a folder you will not accidentally delete.
3. Open **OBS Studio**, add the **Apply LUT** Effect Filter to your camera source, and set **Path** to your `.cube` file.
4. Set **Amount** to **0.6**, then toggle the filter's visibility icon off and on.

You should see a clean, repeatable polish on your camera feed without clipped highlights or orange skin.

## Common mistakes

- **Moving or deleting the `.cube` file after loading it in OBS:** OBS reads the file from **Path** on disk. Keep your LUTs in one permanent folder.
- **Stacking two LUTs at 1.0 strength:** If your camera already has a LUT in OBS and you add another LUT in your editor, shadows crush fast.
- **Using CapCut Online and hunting for the LUT button:** Custom LUT import is desktop-only in CapCut.
- **Skipping the identity LUT check:** Testing an unchanged Neutral `.cube` first saves time when debugging whether a bug is in the app or in your grade.
