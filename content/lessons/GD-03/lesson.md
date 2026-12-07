# Build a five-color brand palette that passes contrast checks

Picking random neon colors makes thumbnails harsh to look at and makes text unreadable on phones. A small, tested palette solves both problems at once. In this lesson, you will build a five-color brand palette using simple ratios and verify every text pair against official accessibility standards.

## Official contrast standards: W3C WCAG 2.2 Level AA

Readability contrast is governed by an **official technical standard**: the [W3C Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/WCAG22/). Level AA is the baseline standard for readable text and interface graphics.

Check these exact official Level AA thresholds:

- **Normal text (SC 1.4.3):** Minimum **4.5:1** contrast ratio against its background.
- **Large-scale text (SC 1.4.3):** Minimum **3:1** contrast ratio against its background.
- **Official W3C definition of large-scale text:** At least **18pt** (about **24px**) regular weight, OR at least **14pt** (about **18.66px**) bold. Anything smaller counts as normal text and must reach **4.5:1**.
- **Non-text UI components and meaningful graphics (SC 1.4.11):** Minimum **3:1** contrast ratio against adjacent colors for active borders, controls, focus indicators, icons, and chart segments needed to understand content.

For high-glare screens or extra-small text, W3C Level AAA uses **7:1** for normal text and **4.5:1** for large text, though Level AA is the standard target.

![Diagram showing WCAG 2.2 Level AA contrast ratio thresholds for normal text, large text, and UI graphics](media/wcag-contrast-ratios.svg)

## Understand HEX, HSL, RGB, and CMYK

The color-building workflow below is **design craft guidance**. You only need to know four color terms to work cleanly across apps:

1. **HEX (`#1E293B`):** A six-character code you copy and paste between design tools and save in your style guide.
2. **HSL (Hue, Saturation, Lightness):** The easiest slider system for adjusting colors without guessing.
3. **RGB:** The color model used by digital screens, including YouTube, Twitch, websites, Canva, and Figma.
4. **CMYK:** The ink model used by commercial printers. Design in RGB for screens, and convert or proof in CMYK only when sending physical merch or packaging to a commercial printer.

Inside **HSL**, each slider has one clear job:

- **Hue (`0` to `360` degrees):** The base color on the wheel, such as red, blue, teal, or amber.
- **Saturation (`0%` to `100%`):** How vivid the color is. Desaturate backgrounds and neutrals so they calm the eye, and save high saturation for your accent color.
- **Lightness (`0%` to `100%`):** Brightness from black (`0%`) to white (`100%`). Changing Lightness while keeping Hue steady creates matching tints and shades in seconds.

## Balance colors with the 60-30-10 rule

Even good colors clash when they fight for equal space. The **60-30-10 rule** divides any screen, thumbnail, or slide into three clear roles:

- **60% Dominant Neutral (background or canvas):** A dark slate, charcoal, off-white, or warm cream that gives the eye a place to rest.
- **30% Secondary or Supporting Color (cards, panels, containers):** A shifted tint or shade of your neutral, or a muted brand color that builds structure.
- **10% Accent Color (buttons, highlights, key words):** Your high-energy brand color used sparingly so it commands attention.

## Assemble your five-color brand palette

Build a **five-color palette** so every asset has a clear role for backgrounds, text, cards, and accents:

1. **Primary Brand Color:** Your signature identity color for logos and main accents.
2. **Secondary or Accent Color:** A complementary or neighboring pop color for buttons, badges, and highlights.
3. **Dark Neutral:** Your main text color on light layouts, or main background in dark mode. Prefer rich charcoal like `#111827` or `#0F172A` over harsh pure `#000000`.
4. **Light Neutral:** Your main text color on dark layouts, or main background in light mode. Prefer clean off-white like `#F8FAFC` or `#F9FAFB` over blinding `#FFFFFF` on large areas.
5. **Mid Neutral or Surface:** A middle tone for card surfaces, borders, secondary labels, and subtle dividers.

![Diagram showing the 60-30-10 proportion bar and a five-color brand palette with roles](media/60-30-10-palette.svg)

## Verify every text pair before locking your palette

Never trust your eyes alone on a bright studio monitor. Test your exact HEX codes before you save them.

1. Open the free [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/).
2. Paste your **Light Neutral** HEX into Foreground and your **Dark Neutral** HEX into Background.
3. Confirm the ratio passes **WCAG AA Normal Text (4.5:1 or higher)**.
4. Test your **Primary** and **Secondary** accent colors with whichever text color will sit on top of them.
5. If an accent color fails, adjust its **Lightness** in HSL until the pair passes **4.5:1** for normal text or **3:1** for large bold headings and icons.

## Common mistakes

- **Using 100% saturation everywhere:** Neon backgrounds next to neon text cause eye strain and kill hierarchy. Keep neutrals calm and muted.
- **Using pure `#000000` or pure `#FFFFFF` everywhere:** Extreme black-on-white or white-on-black can feel harsh on large screens; soft charcoal (`#0F172A`) and off-white (`#F8FAFC`) stay crisp without glare.
- **Forgetting non-text contrast:** Thin low-contrast icons, borders, and chart bars disappear on phones if they fall below **3:1**.
- **Skipping contrast checks on brand buttons:** Bright yellow or cyan buttons with white text almost always fail **4.5:1**. Switch to dark text on bright buttons.

## Try it

Build and test a five-color palette for your channel or project right now.

1. Pick your five HEX colors: Primary, Secondary/Accent, Dark Neutral, Light Neutral, and Mid Surface.
2. Assign each color to the 60% background, 30% surface, or 10% accent role.
3. Open [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) and test every text-on-background combination you plan to use.
4. Adjust Lightness on any failing pair until normal text hits at least **4.5:1** and large text or UI icons hit at least **3:1**.
5. Save your five passing HEX codes in a plain text note so you can paste them into your style guide later.

Check off each item in the **Try it** list when all pairs pass.
