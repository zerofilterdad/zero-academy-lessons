# Publish a free creator site on GitHub Pages or Cloudflare

You now have an accessible, mobile-first website tracked cleanly in GitHub. The final step is putting it on the public internet at **$0/month** with automatic HTTPS. By the end of this lesson, you will compare GitHub Pages against Cloudflare's free hosting options and publish your live site.

## Compare $0/month static hosting options

Both GitHub and Cloudflare offer free static hosting with automatic HTTPS. Vendor quotas can change, so treat every number below as verified **as of December 2026** and always check the live official limits pages linked in References.

![Visual comparison card of GitHub Pages, Cloudflare Pages, and Cloudflare Workers Static Assets free tiers as of December 2026](media/free-hosting-comparison.svg)

- **GitHub Pages (Free, public repos):** Best zero-extra-account starting point because you already have GitHub from `WB-07`. As of December 2026: **$0/month**, **100 GB/month** soft bandwidth limit, **1 GB** hard published site limit (1 GB recommended repo size), **10 builds/hour** soft limit (bypassed when using custom GitHub Actions), **10-minute** deploy timeout, pure static only, free custom domain + Let's Encrypt HTTPS. **Commercial policy:** not permitted for commercial SaaS, e-commerce, or business hosting. No built-in PR preview URLs by default.
- **Cloudflare Pages (Free):** Great upgrade when you want unlimited static bandwidth, automatic PR preview URLs, or commercial-friendly hosting. As of December 2026: **$0/month**, **unlimited** static bandwidth and static requests, **20,000 files** max per site, **25 MiB** max per file, **500 builds/month** account-wide, 1 concurrent build, **20-minute** build timeout, free custom domains + auto HTTPS, and commercial use permitted. Dynamic Pages Functions share the Workers Free quota (**100,000 requests/day**, 10 ms CPU).
- **Cloudflare Workers Static Assets (Free — Cloudflare's new default path):** Starting in 2025–2026, Cloudflare recommends **Workers (with Workers Static Assets and Workers Builds)** for new projects while continuing to support existing Cloudflare Pages projects. As of December 2026: **$0/month**, **unlimited** static bandwidth and requests, **20,000 files** max per version, **25 MiB** max per file, **3,000 build minutes/month** via Workers Builds, 1 concurrent build, **20-minute** timeout, automatic preview URLs, commercial use permitted, and the **100,000 requests/day** (10 ms CPU) Workers Free quota.

## Option A: publish fast with GitHub Pages

GitHub Pages is the fastest path if your site is a personal portfolio, creator hub, or project page.

1. Make sure `index.html` sits at the root of your public GitHub repository. Name the repository `<username>.github.io` for a personal user site (`https://<username>.github.io/`), or use any repo name for a project site (`https://<username>.github.io/<repo>/`).
2. Open your repository on GitHub and go to **Settings -> Pages**.
3. Under **Build and deployment -> Source**, pick one path:
4. **Simplest (plain HTML and CSS):** Choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
5. **Modern / build-step path:** Choose **GitHub Actions** and use the starter workflow template in the GitHub UI (which uses `actions/configure-pages`, `actions/upload-pages-artifact`, and `actions/deploy-pages`; action version tags increment over time, so always start from GitHub's live template). Using GitHub Actions also bypasses the 10 builds/hour soft limit.

Wait a minute or two, refresh **Settings -> Pages**, and open your live HTTPS link.

## Add an optional custom domain on GitHub Pages

A custom domain is optional, but if you add one later, follow this exact order to stay secure:

1. Enter your custom domain inside **Settings -> Pages** **first** before touching DNS (this helps prevent domain takeover). If you deploy with GitHub Actions, do not manually commit a `CNAME` file.
2. At your domain registrar, point an **apex domain** (like `example.com`) using `A` records to all four GitHub Pages IP addresses: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, and `185.199.111.153`. For a subdomain (like `www.example.com`), point a `CNAME` record to `<username>.github.io`.
3. Once DNS verifies, check **Enforce HTTPS** in **Settings -> Pages**.

## Option B: publish on Cloudflare (Pages or Workers Static Assets)

Choose Cloudflare when you want unlimited static bandwidth, automatic Pull Request preview URLs, or commercial-friendly terms at **$0/month**.

1. Sign in to the Cloudflare dashboard and open **Workers & Pages** (note that dashboard labels may highlight Workers Static Assets for new projects as part of Cloudflare's 2025–2026 transition).
2. **Git Integration (recommended for auto-deploys and PR previews):** Connect your GitHub repository and select the `main` branch. For plain HTML and CSS with no build tool, leave the build command blank and set the asset directory to `.` (or `./dist` if you use a bundler later). Every push to `main` deploys to production, and every branch or Pull Request gets an automatic preview URL.
3. **Important lock-in note:** Once you create a Cloudflare Pages project with Git integration, you cannot switch it to Direct Upload later (and vice versa).
4. **Direct Upload / CLI path:** You can also drag-and-drop a folder in the dashboard or deploy from your Windows terminal using Wrangler CLI (`npx wrangler pages deploy .` for Pages, or `npx wrangler deploy` with an `assets` config for Workers Static Assets).

## Try it: ship your creator site live

Publish the profile website you built across `WB-02` through `WB-07`.

1. Verify `index.html` and `styles.css` are pushed to `main` in your public GitHub repository.
2. Open **Settings -> Pages** on GitHub, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
3. Wait for the deployment to finish, then open the live `https://...` URL in your browser.
4. Press `F12`, open the **Network** tab, reload with `Ctrl + R`, and confirm `index.html` and `styles.css` both return `200`.
5. Toggle Device Mode (`Ctrl + Shift + M`) and confirm your published site looks clean at phone and laptop widths.
6. Optional bonus: connect the same GitHub repo to Cloudflare (**Workers & Pages**) to test automatic preview URLs on a new Pull Request.

You should have a real, fast, HTTPS-secured creator website live on the web for $0/month.

## Common mistakes

- **Naming the home page `Home.html` instead of `index.html`:** Static web hosts look for lowercase `index.html` by default.
- **Using broken relative paths on project sites:** On `https://<username>.github.io/<repo>/`, starting a path with `/styles.css` points to the domain root instead of your repo folder. Use `styles.css` or `./styles.css` so it works everywhere.
- **Ignoring commercial terms:** Remember that GitHub Pages is not permitted for commercial SaaS, e-commerce, or business hosting; move commercial projects to Cloudflare.
- **Hardcoding old GitHub Actions version numbers from memory:** Action tags update over time—always copy the current starter workflow from the GitHub UI.
