# Write clean, accessible HTML5 pages

Clean HTML5 gives every visitor—whether they use a mouse, a keyboard, or a screen reader—a clear map of your page before you write a single line of CSS. Accessibility starts with picking the right native HTML tags from day one. By the end of this lesson, you will build a structured profile page with landmarks, headings, accessible images, and a properly labeled form.

## Follow the First Rule of ARIA

The **First Rule of ARIA** is simple: always use a native HTML element when one exists.

1. Use `<button>`, `<a href>`, `<input>`, `<nav>`, and `<main>` instead of generic `<div>` or `<span>` tags with extra ARIA roles bolted on.
2. Native elements automatically provide keyboard focus, `Enter` and `Space` activation, and clear screen-reader announcements without extra code.
3. Reserve `<div>` and `<span>` for layout wrappers or styling hooks when no semantic tag fits.

## Build a clear heading outline

Headings (`<h1>` through `<h6>`) act like a table of contents for both humans and assistive technology.

1. Start your main page title with a single `<h1>`.
2. Nest subsections in order (`<h2>`, then `<h3>`) without skipping levels just to make text look smaller. You will control visual font size with CSS in the next lesson.
3. Write clear, descriptive headings and labels. This supports **WCAG 2.2 SC 1.3.1 Info and Relationships (Level A)** and **SC 2.4.6 Headings and Labels (Level AA)**.

## Organize the page with HTML5 landmarks

Landmark elements divide your page into meaningful regions so screen-reader users can jump straight to the part they want.

![Diagram of an HTML5 page layout showing header, nav, main, aside, and footer landmark elements and their implicit ARIA roles](media/html5-landmarks.svg)

- `<header>` (at the top level of the page): Implicit `banner` role for site branding and top header content.
- `<nav>`: Implicit `navigation` role for major link blocks. If a page has more than one `<nav>`, label each one with `aria-label`, such as `aria-label="Primary"` and `aria-label="Footer"`.
- `<main>`: Implicit `main` role for the unique primary content. Put only one unhidden `<main>` on a page.
- `<aside>`: Implicit `complementary` role for related sidebars or callouts.
- `<footer>` (at the top level): Implicit `contentinfo` role for copyright, legal links, and author info.
- `<search>`: Implicit `search` role for a dedicated search region.
- `<section>` and `<form>`: Become `region` and `form` landmarks only when you give them an accessible name using `aria-label` or `aria-labelledby`.

Pair your landmarks with a "Skip to main content" link at the top of the page (pointing to `#main-content`) to satisfy **WCAG 2.2 SC 2.4.1 Bypass Blocks (Level A)**.

## Use links, buttons, and image alt text properly

Choosing the right interactive element prevents confusing keyboard behavior.

1. Use `<a href="...">` when clicking navigates to a URL or page section. Write descriptive link text like `Read the schedule` instead of bare `Click here`.
2. Use `<button type="button">` for in-page actions and `<button type="submit">` to submit a form.
3. Give every `<img>` an `alt` attribute. For meaningful images, write a short functional description. For purely decorative images, use an empty `alt=""` so screen readers skip them cleanly.

## Build accessible forms

Forms are where many beginners accidentally lock out keyboard and screen-reader users. Follow four core habits:

1. Connect every `<input>`, `<select>`, and `<textarea>` to a `<label for="id">` whose `for` value matches the control's `id`.
2. Group related checkboxes or radio buttons inside a `<fieldset>` with a `<legend>` describing the group.
3. Link helper text or validation error messages to a field using `aria-describedby`.
4. Use semantic input types (`email`, `url`, `tel`, `date`) and `autocomplete` attributes so mobile devices show the right keyboard and browsers can autofill accurately.

```html
<form aria-label="Contact form">
  <label for="visitor-name">Your name</label>
  <input id="visitor-name" name="name" type="text" autocomplete="name" required>

  <label for="visitor-email">Email address</label>
  <input id="visitor-email" name="email" type="email" autocomplete="email" aria-describedby="email-help" required>
  <p id="email-help">We only use this to reply to your message.</p>

  <fieldset>
    <legend>Best way to reach you</legend>
    <input id="pref-email" name="contact" type="radio" value="email" checked>
    <label for="pref-email">Email</label>
    <input id="pref-stream" name="contact" type="radio" value="stream">
    <label for="pref-stream">Live chat</label>
  </fieldset>

  <button type="submit">Send message</button>
</form>
```

## Try it: build and keyboard-test a plain HTML profile

Create a small project folder on your Windows computer and test your HTML before adding any CSS.

1. Create a file named `index.html` with a `<header>`, a `<nav aria-label="Primary">`, a `<main id="main-content">`, at least one `<section>`, and a `<footer>`.
2. Add a skip link `<a href="#main-content">Skip to main content</a>` as the first link inside `<body>`.
3. Add an `<h1>` for your creator name (for example, `PixelPanda Studio`), `<h2>` headings for `About` and `Contact`, one `<img>` with helpful `alt` text, and the accessible contact form above.
4. Double-click `index.html` to open it in Chrome, Edge, or Firefox.
5. Put your mouse aside and press `Tab` repeatedly. Confirm you can reach the skip link, navigation links, every form input, the radio buttons, and the submit button in a logical order.

You should see a clean, readable outline even with zero CSS, and clicking any `<label>` should move the cursor into its matching input.

## Common mistakes

- **Building clickable `<div>` elements:** A `<div>` cannot be focused with `Tab` or activated with `Enter` or `Space` unless you write extra JavaScript. Use `<button>` or `<a href>` instead.
- **Putting two `<main>` elements on one page:** Keep only one unhidden `<main>` landmark per document so assistive tools know where primary content begins.
- **Using placeholder text instead of `<label>`:** Placeholders disappear when someone starts typing and do not replace a real `<label for="id">`.
- **Writing vague links like `Learn more`:** Describe the destination right inside the link text so it makes sense out of context.
