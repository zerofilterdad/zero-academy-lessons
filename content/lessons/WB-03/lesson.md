# Style pages with CSS box model, colors, and typography

CSS turns plain HTML into a readable, polished site without changing your underlying content. When you understand how boxes measure their size, how selectors compete, and how contrast protects readability, CSS stops feeling like guesswork. By the end of this lesson, you will build a reusable stylesheet with predictable sizing, clean typography, and accessible colors.

## Understand the CSS box model

Every HTML element is a rectangle made of four nested layers, from inside out.

![Diagram of the CSS box model showing content, padding, border, and margin, plus content-box vs border-box](media/css-box-model.svg)

1. **Content:** The text, image, or child elements inside the box.
2. **Padding:** Space between the content and the border.
3. **Border:** The line wrapping around the padding and content.
4. **Margin:** Outer space pushing neighboring elements away.

By default, browsers use `box-sizing: content-box`, which adds padding and border outside your declared `width` and `height`. Put this reset at the top of every stylesheet so `width` and `height` include padding and border automatically:

```css
*, *::before, *::after {
  box-sizing: border-box;
}
```

## Write clean selectors and respect specificity

CSS uses **selectors** to pick which elements receive a rule.

- **Basic selectors:** Type (`p`), Class (`.card`), ID (`#hero`), and Universal (`*`).
- **Combinators:** Descendant (`nav a`), Direct child (`ul > li`), Adjacent sibling (`h2 + p`), and General sibling (`h2 ~ p`).
- **Attribute and state selectors:** `input[type="email"]`, `:hover`, `:focus-visible`, `:first-child`, `::before`, and `::after`.

When two rules target the same element, the browser uses the cascade and **specificity** to pick the winner. Prefer class selectors (`.card`, `.btn-primary`) to keep specificity flat and easy to override. Avoid styling with IDs or `!important`, and never remove keyboard focus indicators—style `:focus-visible` clearly instead.

## Set readable typography

Good typography makes your site comfortable to scan on both laptops and phones.

1. Set a reliable `font-family` using a system font stack (such as `system-ui, "Segoe UI", sans-serif`) or `@font-face` with fallback fonts.
2. Use a unitless `line-height` between `1.5` and `1.6` for body text so lines never crowd each other if the font size scales.
3. Limit paragraph width with `max-width: 65ch` so readers' eyes do not lose their place across wide monitors.
4. Use `font-weight` and `font-size` to create clear visual hierarchy while keeping your HTML heading levels logical.

## Choose colors that meet WCAG 2.2 contrast

Low-contrast text strains everyone's eyes, especially on bright screens or older monitors. **WCAG 2.2** sets clear minimum contrast ratios.

![Chart of WCAG 2.2 contrast minimums: 4.5:1 for normal text, 3:1 for large text and UI components, and 7:1 for enhanced AAA text](media/wcag-contrast-ratios.svg)

- **SC 1.4.3 Contrast (Minimum, Level AA):** At least **4.5:1** for normal text, and at least **3:1** for large text (18pt / 24px or larger, or 14pt / about 18.67px bold or larger).
- **SC 1.4.11 Non-Text Contrast (Level AA):** At least **3:1** for UI components (input borders, buttons, focus rings) and meaningful graphics against adjacent colors.
- **SC 1.4.6 Contrast (Enhanced, Level AAA):** **7:1** for normal text and **4.5:1** for large text as an optional higher target.

Store your palette as **CSS custom properties** on `:root` so you can adjust colors in one place:

```css
:root {
  --color-bg: #101925;
  --color-text: #edf3fc;
  --color-accent: #39baff;
}

body {
  background-color: var(--color-bg);
  color: var(--color-text);
}
```

## Pick the right CSS units

Different jobs call for different units.

- **Absolute (`px`):** Best for thin borders (`1px solid`), subtle shadows, or tiny fixed details.
- **Font-relative (`rem` and `em`):** `rem` scales from the root `<html>` font size, which respects a visitor's browser font-size settings. Prefer `rem` for typography and spacing. `em` scales from the current or parent element's font size.
- **Viewport-relative (`vw`, `vh`, `vmin`, `vmax`, `dvh`, `svh`):** Scale relative to the browser window; `dvh` and `svh` account for dynamic mobile browser bars.
- **Fluid sizing (`clamp(min, preferred, max)`):** Lets headings scale smoothly across screen widths without writing lots of extra breakpoints, for example `font-size: clamp(1.75rem, 4vw, 2.75rem);`.

## Try it: style your HTML profile page

Link a new stylesheet to the `index.html` you built in `WB-02`.

1. Add `<link rel="stylesheet" href="styles.css">` inside `<head>` in `index.html`.
2. Create `styles.css` in the same folder.
3. Add the `border-box` reset at the top and a `:root` block with `--color-bg`, `--color-text`, and `--color-accent`.
4. Style `body` with a system font stack, `line-height: 1.6`, and comfortable `margin` and `padding` in `rem`.
5. Style paragraphs with `max-width: 65ch`, headings with `clamp()`, and `:focus-visible` with a `2px solid var(--color-accent)` outline and `outline-offset: 2px`.
6. Reload `index.html` in your browser and press `Tab` through your links and form fields to verify the focus ring is clearly visible.

You should see clean spacing, readable line lengths, and strong contrast across text, borders, and focus outlines.

## Common mistakes

- **Forgetting `box-sizing: border-box`:** Adding padding to a `100%` wide input makes it spill past its container when `content-box` is active.
- **Fighting specificity with `!important`:** Overusing `!important` turns simple edits into a tug-of-war. Stick to clean class selectors instead.
- **Ignoring input border and focus-ring contrast:** WCAG 2.2 SC 1.4.11 requires at least 3:1 contrast on UI controls and focus rings, not just body text.
- **Using fixed `px` for `line-height`:** A fixed pixel line-height breaks when text grows. Use a unitless number like `1.5` or `1.6`.
