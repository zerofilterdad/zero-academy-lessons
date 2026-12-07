# Build modern layouts with Flexbox and CSS Grid

Modern CSS gives you two purpose-built layout engines that work best together: **Flexbox** and **CSS Grid**. Knowing which one to reach for saves hours of fighting margins and floats. By the end of this lesson, you will build a Flexbox navigation bar and a self-adapting CSS Grid card section that needs zero media queries.

## Choose Flexbox vs. CSS Grid

Each layout tool solves a different dimension problem.

![Diagram comparing 1D Flexbox main and cross axes against 2D CSS Grid rows and columns](media/flexbox-vs-grid.svg)

- **Flexbox (`display: flex`):** A **one-dimensional** layout tool. Use it to arrange items along a single row or a single column, such as navigation bars, button groups, card footers, or centering a box.
- **CSS Grid (`display: grid`):** A **two-dimensional** layout tool. Use it when you need to control rows and columns at the same time, such as full page shells, dashboards, galleries, and responsive card grids.

You do not have to pick only one for a whole page. Use CSS Grid for the outer page or card grid, and put Flexbox inside each navbar or card.

## Master Flexbox axes and alignment

Flexbox is easy once you picture its two axes.

1. The **main axis** follows `flex-direction` (`row` by default, or `column` for a vertical stack).
2. The **cross axis** runs perpendicular to the main axis.
3. On the container, use `justify-content` to space items along the main axis, `align-items` to align them on the cross axis, `gap` for clean spacing between items, and `flex-wrap: wrap` so items wrap onto new lines when space gets tight.
4. On individual flex items, use the `flex` shorthand (`flex-grow`, `flex-shrink`, `flex-basis`) to control how items grow or shrink, and `align-self` to override one item's cross-axis alignment.

```css
.site-nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
```

## Build two-dimensional layouts with CSS Grid

CSS Grid lets you define rows and columns right on the parent container.

1. Turn a container into a grid with `display: grid`.
2. Define tracks with `grid-template-columns` and `grid-template-rows`, and add spacing with `gap` (or `row-gap` and `column-gap`).
3. Use the **`fr` unit** to divide leftover free space proportionally. For example, `grid-template-columns: 1fr 2fr;` gives the second column twice the free space of the first.
4. For named page regions (header, main, sidebar, footer), use `grid-template-areas` to map out your layout visually in CSS.

## Use the intrinsic responsive grid pattern

One of the best patterns in modern CSS Grid adapts automatically to any screen width without a single media query:

```css
.card-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));
  gap: 1.5rem;
}
```

Here is why this single line works so well:

1. `auto-fit` fits as many columns into the row as the screen allows.
2. `minmax(..., 1fr)` makes each column at least `16rem` wide (about 256px) and stretches it to share extra space evenly.
3. `min(100%, 16rem)` caps the minimum at `100%` of the container so very narrow screens under 256px never trigger horizontal overflow.

## Combine Grid and Flexbox in one component

Inside a `.card-grid`, each `.card` can be a vertical Flexbox container so its footer button always sits neatly at the bottom even when card descriptions have different lengths.

```css
.card {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1.25rem;
  border: 1px solid #39baff;
}

.card-action {
  margin-top: auto;
}
```

## Try it: build a navbar and responsive card grid

Extend the profile page you styled in `WB-03` with a Flexbox navbar and a CSS Grid showcase section.

1. In `index.html`, add a `<section>` with a `<div class="card-grid">` holding four `<article class="card">` items (for example: Projects, Stream Schedule, Gear List, and Contact).
2. In `styles.css`, apply the `.site-nav` Flexbox rule to your `<nav>` link list and add `flex-wrap: wrap` and `gap: 1rem`.
3. Add the `.card-grid` rule using `repeat(auto-fit, minmax(min(100%, 16rem), 1fr))` and `gap: 1.5rem`.
4. Add the `.card` vertical Flexbox rule so every card's bottom link or button lines up cleanly.
5. Open `index.html` in your browser and drag the window edge from wide to narrow.

You should see the cards drop smoothly from three or four columns down to two, then to a single clean column with no horizontal scrollbar.

## Common mistakes

- **Using margins instead of `gap`:** Both Flexbox and CSS Grid support `gap`. Using `gap` avoids awkward extra space at the outer edges of rows and columns.
- **Confusing `justify-content` and `align-items`:** Remember that `justify-content` always works along the main axis (`flex-direction`) and `align-items` always works along the cross axis.
- **Hardcoding fixed pixel column widths in Grid:** Fixed `px` columns break on small screens. Prefer `fr` units and `minmax(min(100%, 16rem), 1fr)`.
