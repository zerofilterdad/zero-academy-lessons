# Make sites work on phones and debug with DevTools

Most visitors will open your links on a phone first. Building **mobile-first** keeps your CSS smaller, avoids cramped layouts, and makes browser DevTools your fastest debugging partner. By the end of this lesson, you will make your site adapt cleanly from small phones to wide monitors and inspect live layouts in Chrome, Edge, and Firefox DevTools.

## Add the required viewport meta tag

Without a viewport tag, mobile browsers pretend to be a wide desktop monitor and shrink your page until text is unreadable. Put this exact line inside `<head>` on every HTML page:

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

This tells the browser to match the page width to the device's actual screen width at a 1:1 starting zoom.

## Write mobile-first CSS and fluid media

Mobile-first design means you write your simplest layout first, then expand it when more space is available.

![Diagram showing mobile-first CSS starting with a single phone column and expanding at min-width breakpoints](media/mobile-first-breakpoints.svg)

1. Write base styles for small screens: single-column flow, stacked sections, and comfortable full-width buttons or links for touch screens.
2. Add fluid media rules so images and SVGs never burst past narrow containers:

```css
img, picture, svg {
  max-width: 100%;
  height: auto;
  display: block;
}
```

3. Enhance for tablets and desktops using `min-width` media queries:

```css
@media (min-width: 48rem) {
  .page-shell {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 2rem;
  }
}
```

## Simulate phones in Chrome DevTools

Chrome DevTools lets you test phones, tablets, and slow mobile networks right on your Windows PC.

1. Open DevTools with `F12` or `Ctrl + Shift + I`.
2. Toggle the **Device Toolbar** with `Ctrl + Shift + M`.
3. Drag the **Responsive** handles, pick width presets (Mobile S, M, L, Tablet, Laptop), or choose specific device presets (such as iPhone, Pixel, or iPad) with DPR and user-agent simulation.
4. Click the three-dots menu in the Device Toolbar and choose **Show media queries**. Blue bars show `max-width` queries and orange bars show `min-width` queries. Click any bar to snap to that width, or right-click a bar and choose **Reveal in source code**.
5. Open the **Elements** and **Computed** panels to inspect the live Box Model diagram, toggle CSS properties on and off, check color contrast in the color picker, and test Flexbox or Grid badges. You can also test slow mobile connections with Network or CPU throttling and rotate between portrait and landscape.

## Emulate preferences in Microsoft Edge DevTools

Microsoft Edge shares the Chromium core with Chrome, so the Windows shortcuts match: `F12` or `Ctrl + Shift + I` opens DevTools, and `Ctrl + Shift + M` toggles Device Emulation.

1. Open the Device Emulation toolbar in Edge DevTools.
2. Use **Emulate CSS media features** directly from the toolbar to test `prefers-color-scheme: dark` or `light`, `prefers-reduced-motion`, and print layouts without changing your Windows system settings.
3. Inspect the **Elements** tool to verify live layout and computed styles just as you do in Chrome.

## Inspect Grid and Flexbox overlays in Firefox DevTools

Firefox DevTools is especially strong when debugging tricky CSS Grid or Flexbox alignment.

1. Open DevTools with `F12` and toggle **Responsive Design Mode** with `Ctrl + Shift + M` (includes touch simulation, DPR, and network throttling).
2. Look for the `grid` badge next to any CSS Grid container in the DOM tree. Click it to overlay grid line numbers, track sizes, and named areas from the **Layout** panel.
3. Click the `flex` badge next to any Flexbox container to see the flex container outline, available free space, and how each item grows or shrinks.

## Try it: audit your profile page at phone and desktop widths

Test your `index.html` and `styles.css` from `WB-04` across phone and desktop sizes.

1. Confirm `<meta name="viewport" content="width=device-width, initial-scale=1.0">` is inside `<head>` and add the fluid `img, picture, svg` rule to `styles.css`.
2. Add a `@media (min-width: 48rem)` rule that adjusts padding or shifts a section into a two-column layout on wider screens.
3. Open `index.html` in Chrome, Edge, or Firefox, press `F12`, then press `Ctrl + Shift + M`.
4. Test at `360px` wide (phone) and `1024px` wide (laptop). Confirm there is no horizontal scrollbar and all buttons and form inputs are easy to tap.
5. In the **Elements** (or **Inspector**) panel, click a heading or button, view its live Box Model, and check its color contrast in the color picker.

You should see your layout stack cleanly on narrow phones and expand smoothly past `48rem`.

## Common mistakes

- **Designing desktop-first and overriding everything later:** Starting with mobile-first base styles and `min-width` queries keeps your CSS shorter and avoids fighting old desktop rules.
- **Testing only by shrinking a desktop window:** Device Mode (`Ctrl + Shift + M`) also tests DPR, portrait/landscape rotation, touch targets, and mobile network throttling.
- **Losing temporary DevTools edits:** Tweaking CSS in DevTools is great for experiments, but reloading wipes unsaved changes. Always copy the winning rule into `styles.css`.
