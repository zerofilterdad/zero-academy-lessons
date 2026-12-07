# Understand what a LUT is

A **LUT** (Lookup Table) is a tiny math recipe saved as a text file. Instead of re-doing ten color sliders on every video, a LUT tells your editor or streaming app what output color to produce for every input color. In this lesson you will learn the difference between 1D and 3D LUTs, technical vs creative LUTs, and how a `.cube` file is structured under the hood.

## 1D LUTs vs 3D LUTs

Because a LUT is a sampled color function from input RGB to output RGB, it comes in two forms: **1D** and **3D**.

![Comparison of a 1D LUT with three separate R, G, B curves versus a 3D LUT RGB cube grid](media/lut-1d-vs-3d.svg)

- **1D LUT:** Stores three separate per-channel curves—one for Red, one for Green, and one for Blue. Each channel only knows about itself. A 1D LUT handles **gamma, contrast, and basic tint**, and readers use **linear interpolation** between points. Valid size (`LUT_1D_SIZE`) is **2 to 65536**.
- **3D LUT:** Stores an **N by N by N** cube of whole RGB colors. Because every output color depends on all three input channels together, a 3D LUT can change **saturation, shift specific hues, and split-tone shadows and highlights**. Readers use **tetrahedral interpolation** between grid points. Valid size (`LUT_3D_SIZE`) is **2 to 256**.

Because a LUT only maps an input color to an output color, it **cannot** store masks, tracked faces, qualifiers, or film grain.

## Technical LUTs vs creative LUTs

Creators use LUTs for two very different jobs, and mixing them up ruins footage fast:

- **Technical LUT:** Converts a camera's special recording format into standard viewing color—for example, converting **Log** footage to **Rec.709** (the standard color space for HD displays and web video). Cameras shoot **Log** flat and washed-out on purpose so they can keep extra shadow and highlight range.
- **Creative LUT:** Applies a stylistic mood (warm film, teal-and-orange, moody contrast). A creative LUT assumes you are feeding it **already-corrected Rec.709** footage.

Never drop a Log-to-Rec.709 technical LUT onto normal webcam or phone footage that is already Rec.709—it will crush your shadows and blow out your highlights.

## Inside a .cube file

IRIDAS created the `.cube` format in **2003**, and Adobe published the **Adobe Cube LUT Specification 1.0** in September 2013 so apps could read and write it consistently (details below are summarized with credit to Adobe).

![Annotated .cube text file showing comments, TITLE, LUT_3D_SIZE, and RGB rows where Red changes fastest](media/cube-file-anatomy.svg)

A `.cube` file is plain text you can open in Notepad:

```text
# Made with Zero Academy LUT Lab
TITLE "Warm Clean Stream"
LUT_3D_SIZE 17
0.000000 0.000000 0.000000
0.062500 0.000000 0.000000
0.125000 0.000000 0.000000
```

Key rules from the Adobe Cube LUT Specification 1.0:

1. **Header keywords come first:** Put keywords like `TITLE "My Look"` (no extra quotes inside) and `LUT_3D_SIZE N` before the number rows. Each keyword may appear at most once, in any order.
2. **Domain defaults:** `DOMAIN_MIN` defaults to `0 0 0` and `DOMAIN_MAX` defaults to `1 1 1`. Note that DaVinci Resolve sometimes uses `INPUT_RANGE` instead of `DOMAIN_MIN` and `DOMAIN_MAX`; for standard 0-to-1 LUTs, the safest choice is to **omit both** so every app uses the 0-to-1 default.
3. **Rows of three numbers:** Each data row is `R G B` decimal output values. A 3D LUT has **N cubed** data rows.
4. **Red changes fastest, blue slowest:** The table counts through every Red step first, then steps Green, then steps Blue (index `r + N*g + N*N*b`).
5. **Line formatting:** Use **LF** (`0x0A`) line endings only (CR/CRLF can break strict readers), keep every line at most **250 bytes**, and put a newline after the last line. Comment lines start with `#` with no leading spaces.

## Choosing 17, 33, or 65 points

When you export a 3D LUT, you pick the grid size `N`:

- **17-point (4,913 data lines):** Tiny file, fast to load, fine for gentle looks, but strong curves can show visible color steps (**banding**).
- **33-point (35,937 data lines):** The everyday standard for video editors and OBS. Smooth enough for almost all creator looks while staying small and fast.
- **65-point (274,625 data lines):** Better for heavy curves and strong hue shifts where 33 points might band. Larger file size.

Avoid `N = 256` unless a specialized tool asks for it—the Adobe spec notes that some readers lack the roughly 200 MB of memory needed for 256-point grids.

## Try it

Inspect a real `.cube` file with your own eyes.

1. Open the **LUT Lab** below and leave it on **Neutral** first, or make a gentle warm look.
2. Export the `.cube` file to your computer.
3. Right-click the `.cube` file and open it in **Notepad** (or VS Code).
4. Read the top lines: find the `#` comment, `TITLE`, and `LUT_3D_SIZE`.
5. Look at the first ten rows of three numbers and watch the **first number (Red)** step upward while Green and Blue stay at `0.000000`.

You should see that a LUT is not mysterious binary code—it is a clean list of RGB numbers any creator can read.

## Common mistakes

- **Applying a Log LUT to Rec.709 footage:** Always check whether your camera actually recorded Log before using a technical conversion LUT.
- **Renaming another file to `.cube`:** Turning a `.png` or `.zip` into `.cube` will not make it work; always unzip LUT packs and use real `.cube` files.
- **Editing a `.cube` file in Notepad and saving with CRLF:** If you hand-edit a `.cube` file on Windows, check that your editor saves **LF** line endings.
- **Using 17 points for extreme looks:** If you see stair-stepping in smooth skies or wall gradients, re-export at 33 or 65 points.
