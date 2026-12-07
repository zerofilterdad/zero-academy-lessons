# Correct first, then grade

Beginners often slap a stylized look onto raw footage and wonder why their skin looks orange and shadows turn solid black. Color work goes smoothly when you split it into two passes: **color correction** (fix each clip so it looks natural) and **color grading** (add the creative mood). In this lesson you will learn the exact order and how Lift, Gamma, and Gain work.

## Why order matters

A color look or LUT applies a fixed color mapping to whatever you feed into it. If your clip is already too bright, too dark, or too blue, the look pushes those mistakes even further and clips pixel detail.

![Six-step color pipeline from exposure and white balance to creative look and final trims](media/correct-then-grade-flow.svg)

Follow this six-step grading order on every clip:

1. **Exposure:** Set overall brightness so your subject sits cleanly between 0 and 100 on the waveform.
2. **White balance:** Adjust temperature and tint until neutral white and grey match on the RGB parade.
3. **Contrast:** Shape the tone curve so blacks sit near the bottom and highlights near the top without clipping.
4. **Technical LUT (only if you shot Log):** Convert flat log footage to standard Rec.709 color (some editors place this step first, before correction).
5. **Creative look or LUT at 50 to 80 percent:** Add style gently instead of running it at 100 percent.
6. **Final trims:** Make tiny tweaks to saturation, shadows, or skin tones after the look is on.

Doing steps 1 to 3 per clip means every camera angle starts from the same clean baseline before you apply a shared look.

## Lift, Gamma, and Gain explained

Most color tools divide brightness into three overlapping zones: **Lift** (shadows/blacks), **Gamma** (midtones), and **Gain** (highlights/whites).

![Lift, Gamma, and Gain tone curves showing how each control bends shadows, midtones, and highlights](media/lift-gamma-gain.svg)

In neutral state, **Lift is 0**, **Gamma is 1**, and **Gain is 1**.

- **Lift (shadows):** Moves the dark end of the tone curve. Lowering Lift deepens blacks; raising Lift creates a soft, faded shadow look.
- **Gamma (midtones):** Bends the middle of the curve where faces and most scene detail live, while leaving pure black and pure white anchored.
- **Gain (highlights):** Moves the bright end of the curve. Raising Gain brightens highlights and whites; lowering Gain pulls bright windows or reflections back from clipping.

When you adjust Lift, Gamma, or Gain per color channel (Red, Green, Blue), you get **color wheels** that tint shadows, midtones, or highlights separately.

## Avoid clipping while you grade

Every time you raise exposure, contrast, or Gain, check your waveform and clip warning.

1. Keep your main waveform trace between **0** and **100**.
2. Watch for a clip warning: if more than about **2 percent** of your pixels hit 0 or 1 (pure black or pure white before clamping), pull back exposure, Gain, or contrast.
3. If you want a punchier image without clipping highlights, raise **contrast** or lower **Gamma** slightly instead of pushing Gain into the ceiling.

Once highlights clip to a flat line at 100, texture in white shirts, bright lamps, and skies disappears permanently.

## Build a simple creative look

After your clip looks clean and neutral, you can add mood in a second pass. Two classic looks are easy to build with basic sliders:

- **Teal and orange split tone:** Push shadows slightly toward cool teal (less red, a touch more blue) and highlights slightly toward warm orange (a touch more red, less blue). Because human skin naturally leans warm orange, this complementary split keeps faces natural while giving backgrounds depth.
- **Film-style look:** Add a gentle S-curve for midtone contrast, lift the deepest blacks slightly so shadows are dark grey instead of harsh pure black, soften highlight saturation, and warm the image slightly.

Keep in mind that **film grain is spatial** (it changes pixel by pixel across the frame), so color sliders and LUTs cannot create grain. If you want grain, add it as a separate effect in your editor.

## Try it

Use the **LUT Lab** below to practice the two-pass workflow right now.

1. Start from the **Neutral** preset so all sliders sit at their default values.
2. Adjust **Exposure** and **Temperature** first until the test image looks natural and balanced.
3. Check the waveform and clip indicator to make sure highlights and shadows are not hitting a flat wall.
4. Now add a gentle creative look—for example, warm highlights and cool shadows, or a small contrast and vibrance boost.
5. Toggle before and after to confirm your look improves the image without making skin look harsh or neon.

You should see how much cleaner a creative look behaves when exposure and white balance are fixed first.

## Common mistakes

- **Running a creative LUT at 100 percent on raw footage:** Always correct exposure and white balance first, then blend the creative look around 50 to 80 percent.
- **Crushing shadows to hide noise:** Pushing Lift flat against 0 hides detail and creates ugly blocky patches after YouTube or TikTok compression.
- **Tinting midtones heavily:** Strong color shifts in Gamma make skin look sickly. Keep split-toning subtle in the shadows and highlights instead.
- **Fixing every clip with one shared adjustment layer:** Room light shifts from shot to shot. Correct each clip on its own, then apply the creative look across the whole timeline.
