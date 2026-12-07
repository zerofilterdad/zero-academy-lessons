# Polish your camera in OBS

Once your camera is framed and your face is well lit, **OBS Studio** gives you free built-in filters to clean up contrast, remove a green screen, or apply a subtle color style. In this lesson, you will use OBS's **Color Correction**, **Chroma Key**, and **Apply LUT** filters, and check whether your computer can run **NVIDIA Broadcast**.

## Fix lighting first, then open OBS filters

Filters polish a clean camera image, but they cannot fix a dark room or mixed light colors. Always set your physical light first, then apply light-touch adjustments in OBS.

![OBS camera polish workflow from lighting to Color Correction, optional Chroma Key, and Apply LUT](media/obs-filter-chain.svg)

To open your camera's filters in OBS Studio:

1. In the **Sources** dock, right-click your **Video Capture Device** (your webcam or phone camera).
2. Click **Filters**.
3. Look at the **Effect Filters** section (the lower panel).
4. Click the **+** button to add a filter.

Built-in visual filters in OBS include **Color Correction**, **Chroma Key**, **Apply LUT**, **Color Key**, **Crop/Pad**, **Image Mask/Blend**, and **Sharpen**.

## Tune exposure and color with Color Correction

Start with **Color Correction** if your webcam looks slightly flat, too bright, or slightly washed out.

1. Click **+** under **Effect Filters** and choose **Color Correction**.
2. Adjust **Gamma**, **Contrast**, and **Brightness** in tiny steps so dark shadows stay clean and bright areas on your forehead do not blow out to pure white.
3. Nudge **Saturation** slightly up if your webcam looks dull, or down if skin tones look too orange.
4. Leave **Hue Shift** at `0` unless you are fixing a clear tint, and leave **Opacity** at `1.0` for a normal camera view.

If you push any slider far from zero, stop and check your room lighting instead.

## Remove a green screen with Chroma Key

If you have a plain green (or blue) cloth or wall behind you, **Chroma Key** removes that color so your game or scene appears behind you.

![OBS Chroma Key default sliders and tuning guide for Similarity, Smoothness, and Spill Reduction](media/chroma-key-tuning.svg)

1. Click **+** under **Effect Filters** and choose **Chroma Key**.
2. Notice the documented OBS default values: **Key Color Type** `Green`, **Similarity** `400`, **Smoothness** `80`, **Key Color Spill Reduction** `100`, **Opacity** `1.0`, and **Contrast**, **Brightness**, and **Gamma** all at `0.0`.
3. Tune **Similarity** first: lower values remove fewer pixels, while values that are too high start eating into your face or clothing. Find the lowest number that still removes the green background cleanly.
4. Adjust **Smoothness** gently to soften rough jagged edges around your shoulders.
5. Raise **Key Color Spill Reduction** if you notice green fringing around your hair or edges.

As general studio practice (not covered in the OBS Knowledge Base page), keep your green screen flat and wrinkle-free, light it evenly, sit a comfortable distance in front of it so green light does not bounce onto your skin, and avoid wearing green.

## Add a subtle look with Apply LUT

A **LUT** (lookup table) maps camera colors to a new look in one click. OBS Studio's **Apply LUT** filter accepts both **`.cube`** and **`.png`** LUT files.

1. Click **+** under **Effect Filters** and choose **Apply LUT**.
2. Click **Browse** next to **Path** and choose your `.cube` or `.png` file.
3. Adjust **Amount** (`0.0` is off, `1.0` is full strength, and the default is `1.0`). For a webcam, a gentle strength often looks much more natural than `1.0`.

You can export your own custom `.cube` file using the **LUT Lab** right inside this lesson. If you want to learn how `.cube` files work in detail and build looks for video editors too, visit the **Color and Captions (CL)** track's LUT lessons and lab. The OBS Forum also hosts a free pack of 76 LUT files if you want extra looks to experiment with.

## Background blur without a green screen (NVIDIA Broadcast)

If you want to blur, replace, or remove your background without hanging a green screen, **NVIDIA Broadcast** offers AI background effects plus **Eye Contact** (which redirects your gaze toward the camera).

Check the hardware requirements first:

- **Minimum GPU:** **GeForce RTX 2060**, **Quadro RTX 3000**, **TITAN RTX**, or higher.
- **System RAM:** **8 GB RAM** or more listed by NVIDIA.
- **Feature note:** Requirements change between versions; NVIDIA's FAQ has noted that some newer effects (such as Virtual Key Light and Studio Voice) need an **RTX 3060 or better**. Check NVIDIA's official page for your GPU before installing.

If your computer does not have an NVIDIA RTX card, skip AI removal and stick with a tidy real background or a green screen with OBS Chroma Key.

## Try it: build a gentle LUT and load it in OBS

Use the built-in **LUT Lab** in this lesson to make a subtle webcam look right now.

1. Open the **LUT Lab** below and adjust the sliders gently until the test image looks clean and balanced.
2. Export your `.cube` file and save it in a folder you will remember.
3. In **OBS Studio**, right-click your camera source, open **Filters**, and add **Apply LUT** under **Effect Filters**.
4. Browse to your exported `.cube` file, then drag **Amount** from `0.0` to `1.0` and settle on a natural strength.
5. Toggle the eye icon next to **Apply LUT** on and off to compare before and after.

## Common mistakes

- **Skipping real lighting:** Filters cannot remove heavy low-light noise or fix harsh overhead shadows.
- **Over-cranking Chroma Key Similarity:** Turning Similarity too high makes your hair, glasses, or clothes turn transparent.
- **Using a wrinkled or unevenly lit green screen:** Dark folds in the cloth force you to raise Similarity too high, which ruins your edges.
- **Leaving a strong LUT at 1.0:** Full-strength cinema LUTs often push webcam skin tones too orange or crush dark shadows. Dial back **Amount**.
- **Trying to install NVIDIA Broadcast on a non-RTX card:** It requires an RTX 2060 or better.
