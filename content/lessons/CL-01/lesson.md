# Read color with scopes

Your eyes adapt to whatever screen and room light you sit in, so eyeballing color often leads to blue faces or blown-out whites. Video scopes measure brightness and color with math, not guesswork. In this lesson you will learn the core color terms and how to read the three main scopes.

## How RGB and white balance work

Every pixel on a digital screen is built from three light channels: **Red**, **Green**, and **Blue** (**RGB**). When all three channels have the same value, they mix into a neutral grey, from pure black at 0 to pure white at the top.

**White balance** fixes color casts so neutral surfaces actually look neutral.

1. Look for a neutral white or grey object in your shot, such as a wall, shirt, or paper.
2. Check whether the image leans warm (too much red and yellow) or cool (too much blue).
3. Adjust **temperature** (warm vs cool) and **tint** (green vs magenta) until neutral grey has equal Red, Green, and Blue values.

When white balance is right, skin tones look natural and every color adjustment you make later behaves predictably.

## Brightness, contrast, saturation, and vibrance

Four basic controls shape almost every image:

- **Luma (brightness):** Digital video calculates perceived brightness mostly from green light, using `Y = 0.2126R + 0.7152G + 0.0722B`. Green carries the most visual weight, followed by red, then blue.
- **Contrast:** The steepness (slope) of the tone curve. Raising contrast stretches darks darker and brights brighter; an **S-curve** adds punch to the midtones.
- **Saturation:** Scales the strength of every color in the frame equally. Push it too far and already-bright colors or skin tones clip into neon.
- **Vibrance:** Boosts dull, muted colors more than already-vivid colors, and protects skin tones from turning overly orange.

Use contrast to give a flat image depth, and prefer vibrance or small saturation bumps when people are on camera.

## Read the waveform and spot clipping

A **waveform** plots image brightness from left to right, matching the left-to-right layout of your video frame. The vertical axis runs from **0** (pure black) at the bottom to **100** (pure white) at the top.

![Waveform scope showing healthy exposure between 0 and 100 versus clipped highlights and crushed shadows](media/waveform-and-clipping.svg)

1. Open your editor's scopes panel and select the **Waveform** view.
2. Scan the trace from bottom to top. Healthy footage spreads across the middle without smashing flat against either edge.
3. Look for a flat horizontal line at **100** (clipped highlights) or **0** (crushed shadows). A flat line at either edge means pixel detail is gone.

Keep your main trace between 0 and 100. Bright lights or deep shadows can touch the edges occasionally, but faces and key subjects should stay safely inside.

## Read the RGB parade for white balance

An **RGB parade** splits the waveform into three side-by-side graphs: one for Red, one for Green, and one for Blue. It is the fastest way to spot a color cast.

1. Switch your scope to **Parade** (exact menu names vary by editor version).
2. Find a neutral grey or white area of your shot, like a white wall or grey desk.
3. Compare the height of the Red, Green, and Blue traces for that same area.
4. If Blue sits higher than Red, the shot is too cool. If Red sits higher than Blue, the shot is too warm. If Green sits higher than both, the shot has a green tint.

When the three parade traces line up at the same height on neutral surfaces, your white balance is balanced.

## Read the vectorscope and the skin-tone line

A **vectorscope** is a circular chart that ignores brightness and shows only **hue** (which color) and **saturation** (how strong it is). Neutral grey sits at the center dot. The farther a trace reaches toward the outer ring, the stronger the color.

![Vectorscope circle showing color targets and the skin-tone line in the upper-left area](media/vectorscope-skin-line.svg)

1. Open the **Vectorscope** and enable its **skin-tone indicator line** (also called the I-line in many editors).
2. The skin-tone line runs into the upper-left area of the circle, between the Red and Yellow targets.
3. Crop or zoom temporarily onto a person's face. Regardless of how light or dark a person's skin is, natural human skin hue clusters right along that line.
4. If the skin trace drifts toward Red or Magenta, the face looks sunburned or purple. If it drifts toward Yellow or Green, the face looks sickly.

Use the vectorscope to keep skin natural and to verify that your colors stay inside safe saturation limits.

## Try it

Practice reading scopes on real footage without buying anything.

1. Record a 10-second clip of yourself holding a plain white piece of paper in front of your camera.
2. Open the clip in DaVinci Resolve (free) or another free editor that includes video scopes.
3. Open the **Waveform** and check whether the white paper or background hits a flat line at 100.
4. Open the **RGB Parade** and look at the three traces where the white paper sits. Notice which channel is tallest.
5. Open the **Vectorscope**, slowly raise and lower **Saturation**, and watch the color cloud grow outward and shrink back to the center dot.

You should see the scopes react live to every slider move, even when a change looks subtle on your monitor.

## Common mistakes

- **Trusting a bright laptop screen:** Room lights and screen presets trick your eyes. Always confirm exposure on the waveform and white balance on the parade.
- **Pushing saturation instead of fixing contrast:** Flat footage often needs contrast first, not heavy saturation.
- **Ignoring clipped highlights:** Once a flat shelf forms at 100 in the camera file, no slider can bring back the lost texture.
- **Chasing perfection on a stylized shot:** Colored room lights (like neon LEDs) will naturally push one parade channel higher. Balance for the main light on your subject, not the background LEDs.
