# How the web works: domains, DNS, HTTPS, and browsers

Every time you type a website address and press Enter, your browser and a remote computer trade a fast series of messages. Understanding that trip makes debugging broken links, missing styles, and hosting setups much easier. By the end of this lesson, you will know what domains, DNS, HTTPS, and browsers each do, and you will watch a real page load in DevTools.

## Clients and servers

The web runs on two sides that talk to each other over the internet.

1. The **client** is your computer and web browser, such as Chrome, Microsoft Edge, or Firefox. It asks for pages and displays them on your screen.
2. The **server** is a remote computer that stores website files such as HTML, CSS, JavaScript, and images. It waits for requests and sends the right files back.

When you build a static website in this track, you will create those files on your Windows computer first. Later, you will upload them to a free server so anyone on the internet can visit them.

## What happens when you enter a URL

Typing `https://example.com` starts a four-step request-response cycle.

![Diagram of the web request and response cycle from browser to DNS to HTTPS server and back](media/request-response-cycle.svg)

1. **DNS lookup:** Your browser asks the **Domain Name System (DNS)** to translate the human-readable domain name (`example.com`) into a numeric IP address that routers understand. Think of DNS as the address book of the web.
2. **TCP/IP and TLS handshake:** Your browser opens a reliable TCP/IP connection to that IP address. When the address uses **HTTPS**, your browser and the server also set up **TLS** encryption so nobody on the network can read or tamper with data in transit.
3. **HTTP request:** Your browser sends an HTTP request, such as `GET /index.html`, asking the server for the main page.
4. **HTTP response:** The server replies with a status code, headers, and the file data split into small packets. Your browser reassembles those packets into the page.

## Reading common HTTP status codes

Every server response starts with a three-digit **HTTP status code** that tells you what happened.

- `200 OK`: The server found the file and sent it cleanly.
- `301` or `302 Redirect`: The page moved to a different URL, and the browser follows the new address.
- `404 Not Found`: The server is online, but the file or path you asked for does not exist there.
- `500 Server Error`: Something failed on the server while handling the request.

Knowing these four codes saves time when a page looks blank or an image refuses to load.

## How the browser turns files into a page

A website rarely arrives as one single file. The browser builds the page in stages.

1. The browser reads the HTML file first and builds the **DOM** (Document Object Model), which is the structured tree of headings, paragraphs, links, and images.
2. While reading HTML, the browser spots `<link>` tags for CSS stylesheets and `<script>` tags for JavaScript files, then fetches each one from the server.
3. The browser turns CSS into the **CSSOM** (CSS Object Model), combines it with the DOM, and paints the final pixels onto your screen.

## The web triangle: HTML, CSS, and JavaScript

Modern websites separate their work into three core languages.

![Diagram of the web triangle showing HTML for structure, CSS for style, and JavaScript for behavior](media/web-triangle.svg)

- **HTML (HyperText Markup Language):** Gives content its structure and meaning, such as headings, lists, links, and forms.
- **CSS (Cascading Style Sheets):** Controls visual presentation, including colors, typography, spacing, and page layout.
- **JavaScript:** Adds dynamic behavior, interactivity, and live updates to the page.

Keeping structure, style, and behavior separate makes your site easier to read, fix, and restyle later.

## Domain names vs. web hosting

Beginners often mix up paying for a name with paying for a server. They are two separate things.

1. **Domain name:** A custom address like `example.com` that you rent through a registrar. As of December 2026, a custom domain typically costs around $10/year, and it is completely optional for this track.
2. **Web hosting:** The server space that stores your HTML, CSS, and image files and sends them to visitors. Static hosting on GitHub Pages or Cloudflare costs $0/month as of December 2026 and gives you a free default web address.

You can build and publish a full creator site without buying a domain name first.

## Try it: watch a page load in DevTools

Use your browser's built-in Network tab to see the request-response cycle happen live.

1. Open Chrome, Microsoft Edge, or Firefox and visit `https://example.com`.
2. Press `F12` on your keyboard to open **DevTools**.
3. Click the **Network** tab at the top of the DevTools panel.
4. Press `Ctrl + R` to reload the page while the Network tab is recording.
5. Click the first row in the list (the HTML document). Check the **Status** column for `200` and verify the protocol is HTTPS.
6. Visit a larger page such as `https://developer.mozilla.org/en-US/docs/Learn` and reload with the Network tab open. Notice how the HTML document loads first, followed by CSS, JavaScript, and image files.

You should see a waterfall list showing each file, its status code, and how long it took to arrive.

## Common mistakes

- **Opening DevTools after the page already loaded:** The Network tab only logs requests while it is open. Always press `Ctrl + R` after switching to the Network tab.
- **Buying a domain thinking it creates a website:** A domain only points to a server. You still need HTML files on a host such as GitHub Pages or Cloudflare.
- **Mixing HTML, CSS, and JavaScript jobs together:** Avoid using HTML tags purely to make text look big or colorful. Use HTML for meaning and CSS for looks.
