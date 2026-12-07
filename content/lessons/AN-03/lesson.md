# Apply basic website SEO and Google Search Console

If you run a creator website, portfolio, or guide hub, Google Search can send you steady readers without paying for ads. Good SEO is not about secret tricks. It is about making helpful pages easy for both people and crawlers to read. In this lesson, you will apply Google Search Essentials, clean up your core on-page tags, check Core Web Vitals, and use Google Search Console.

## 1. Start with Google Search Essentials

Google organizes website SEO under **Google Search Essentials** (formerly Webmaster Guidelines). Every page needs three basics:

- **Technical requirements:** Google must be able to crawl the page. Do not block it with `robots.txt` or a `noindex` tag, make sure it returns HTTP `200 OK`, and put your real content in indexable text.
- **Spam policies:** Avoid keyword stuffing, cloaking, link spam, thin low-value pages, and misleading redirects.
- **Key best practices:** Write **people-first, helpful, reliable content** organized cleanly for both human readers and search crawlers.

## 2. Clean up your core on-page elements

Before worrying about advanced tweaks, get six fundamentals right on every important page.

![Diagram of a creator web page highlighting clean URL, title tag, headings, image alt text, and mobile-first layout](media/on-page-seo-checklist.svg)

- **Title tag (`<title>`):** Give every page a unique, concise, descriptive title. Google uses your `<title>`, visible headings, and anchor text to create the clickable **Title Link** in search results. Avoid naming multiple pages "Home".
- **Meta description (`<meta name="description" content="...">`):** Write a unique 1 to 2 sentence summary explaining why the page helps the reader. Meta descriptions are **not a direct ranking factor**, but they shape search snippets and encourage clicks. Google may substitute body text if it matches a specific query better.
- **Semantic headings (`<h1>`, `<h2>`, `<h3>`):** Use headings as a clear outline so readers and screen readers can scan the page. Google does not penalize pages for having multiple `<h1>` elements, but one clear `<h1>` followed by `<h2>` and `<h3>` sections is best practice for clarity and accessibility.
- **Clean, descriptive URLs:** Use readable words separated by hyphens that reflect your site structure, such as `https://example.com/guides/youtube-analytics/` instead of `https://example.com/?p=8472&ref=abc`.
- **Image `alt` text:** Describe what is actually in the image concisely and in context, such as "YouTube Studio audience retention graph showing a 30-second intro drop". Never pack comma-separated keyword lists into `alt` attributes.
- **Mobile usability:** Google uses **mobile-first indexing**, meaning it predominantly indexes and ranks the mobile version of your site. Keep your core content and metadata identical on mobile and desktop, use readable font sizes, and leave enough spacing to tap links easily.

## 3. Understand Core Web Vitals and Page Experience

**Core Web Vitals (CWV)** measure real-world loading, responsiveness, and visual stability from Chrome users through the **Chrome User Experience Report (CrUX)** at the **75th percentile** over a rolling **28-day window**.

![Threshold bars for LCP, INP, and CLS showing Good, Needs Improvement, and Poor ranges](media/core-web-vitals-thresholds.svg)

- **LCP (Largest Contentful Paint — Loading):** Good is `2.5s` or less. Needs Improvement is `2.5s` to `4.0s`. Poor is above `4.0s`.
- **INP (Interaction to Next Paint — Responsiveness, replacing FID):** Good is `200ms` or less. Needs Improvement is `200ms` to `500ms`. Poor is above `500ms`.
- **CLS (Cumulative Layout Shift — Visual Stability):** Good is `0.1` or less. Needs Improvement is `0.1` to `0.25`. Poor is above `0.25`.

Core Web Vitals are part of Google's **Page Experience** signals. They improve user experience and can help break ties, but **strong Core Web Vitals never rescue unhelpful content**.

## 4. Monitor your site in Google Search Console

**Google Search Console (GSC)** is a free dashboard that shows how Google sees your website.

1. Open Google Search Console and select your verified site property.
2. Open the **Performance** report to inspect real search queries, impressions, clicks, CTR, and average position.
3. Use **URL Inspection** at the top bar to test any single page, check whether it is indexed, and spot crawl or `noindex` errors.
4. Open **Sitemaps** to confirm Google can find your main pages.
5. Open the **Core Web Vitals** report to see URL groups rated by their worst-performing metric.

New or low-traffic creator sites often show **No data available** in the Core Web Vitals report because CrUX requires a minimum amount of real-user Chrome traffic. When that happens, run **PageSpeed Insights** (Lighthouse lab data) and **Chrome DevTools** to catch slow images or shifting layouts until CrUX data fills in.

## 5. Try it: Run a 10-minute SEO check on one page

Pick one live page on your website or portfolio (or draft a local page using `example.com` as your test domain).

1. Open the page on your phone and confirm the text is easy to read and buttons are easy to tap.
2. Check the browser tab title and rewrite it if it is vague, duplicated, or stuffed with keywords.
3. Confirm the page URL uses short, hyphenated words that describe the topic.
4. Check one image on the page and write clear `alt` text describing what it shows in context.
5. Paste the URL into **Google Search Console** URL Inspection to verify it returns `200 OK` and is indexable.
6. Run the same URL through **PageSpeed Insights** and note your lab scores for **LCP**, **INP**, and **CLS**.

You should finish with a verified indexing check and a short list of concrete fixes.

## 6. Common mistakes

- **Using `<meta name="keywords">` or chasing keyword density:** Google ignores meta keywords, does not use exact keyword density percentages, and does not require a 2,000-word minimum. Clear, original answers win.
- **Treating a 100/100 Lighthouse score as a ranking guarantee:** Lighthouse is a synthetic lab test. Google evaluates real-user field data (CrUX) and prioritizes content relevance and helpfulness over tiny speed score differences.
- **Hiding content on mobile:** Because of mobile-first indexing, content or metadata removed from the mobile layout may be missed when Google indexes the page.
- **Panicking over "No data available" in GSC Core Web Vitals:** That message simply means your site has not reached the real-user CrUX traffic threshold yet, not that your site is broken.
