# Spot creator phishing and sponsorship scams

Good passwords and 2FA do not help if a scammer tricks you into running malware on your computer. In this lesson, you will learn how fake sponsorship emails hijack channels through stolen session cookies, how to verify brand offers safely, and how to spot six common scam patterns.

## How fake sponsorship attacks target creators

In October 2021, [Google's Threat Analysis Group (TAG)](https://blog.google/threat-analysis-group/phishing-campaign-targets-youtube-creators-cookie-theft-malware/) reported on widespread hack-for-hire campaigns targeting YouTube creators since late 2019. Google identified about 15,000 attacker accounts and at least 1,011 attacker domains.

The trap followed a clear pattern:

1. Attackers sent fake sponsorship or collaboration offers to advertise products such as antivirus apps, VPNs, music players, photo editors, or indie games.
2. The emails linked to fake brand download pages, or to **Google Drive PDFs** and **Google Docs** containing download links.
3. The download was not review software. It was commodity **info-stealing malware** (such as RedLine, Vidar, Raccoon, or Azorult) hidden inside password-protected archives or disguised with fake error prompts.
4. Once hijacked, channels were renamed to impersonate tech or crypto companies to run fake crypto-giveaway streams, or sold for $3 to $4,000 depending on subscriber count.

![Anatomy diagram of a fake sponsorship phishing email highlighting look-alike domain, urgency, encrypted archive, and malware file](media/phishing-anatomy.svg)

## Why stolen session cookies bypass 2FA

Think of a browser **session cookie** like a wristband at a concert. Once you show your ticket (password) and ID check (2FA) at the gate, the wristband lets you walk back inside without checking again.

Info-stealing malware runs in a quick "smash-and-grab" mode that leaves few traces. It copies your browser's active session cookies and sends them to the attacker. In a **pass-the-cookie** attack, the attacker loads your cookie into their own browser and enters your already signed-in YouTube or email account—**with no password or 2FA code needed**.

![Flow diagram showing how pass-the-cookie malware steals an active browser cookie and bypasses password and 2FA](media/pass-the-cookie-flow.svg)

## How to verify every sponsor and platform email

Follow these rules from [Google TAG](https://blog.google/threat-analysis-group/phishing-campaign-targets-youtube-creators-cookie-theft-malware/) and the [FTC](https://consumer.ftc.gov/consumer-alerts/2025/04/protect-yourself-phishing-scams):

1. **Slow down on urgent stories:** The FTC warns that phishing messages tell an urgent story to push you into clicking a link or opening an attachment. Legitimate companies do not unexpectedly email or text you a link to update your payment or account details.
2. **Do not trust good grammar:** AI tools let scammers write clean, natural emails. Polished writing is no longer a sign that an email is real.
3. **Check the sender's domain independently:** Compare the sender's domain against the brand's real website. Remember that real YouTube copyright notices come from `no-reply@youtube.com`, and always appear inside YouTube Studio.
4. **Never run sponsor files on your streaming PC:** Treat password-protected `.zip` or `.rar` files, `.exe` installers, and `.scr` files as major red flags. Ask for a public store page link instead.
5. **Use built-in browser and scan defenses:** Turn on **Enhanced Safe Browsing**, heed Safe Browsing warnings, scan any file with antivirus or **VirusTotal** before opening it, and keep 2-Step Verification enabled.
6. **Report scams:** In the United States, report phishing at [ReportFraud.ftc.gov](https://consumer.ftc.gov/consumer-alerts/2025/04/protect-yourself-phishing-scams) and forward phishing emails to `reportphishing@apwg.org`.

If you ever run a suspicious file by mistake, act immediately from a **clean separate device**: sign out of all active sessions, change your passwords, reset your stream key, and scan the affected computer.

## Try it: Spot the Phish (6 sample emails)

Read these 6 fictional emails using safe `example.com` and `example.net` addresses. For each one, write in your notes: **Phish** or **Likely legit (still verify)**, plus **2 clues** that explain your call.

1. **From:** `deals@fastvpn-promo.example.net` — "Sponsorship: $3,000 to review our VPN! Download the reviewer build (password: 1234) and post within 48 hours."
2. **From:** `notices@youtube-copyright-team.example.com` — "Your channel has a copyright strike and will be deleted today. Appeal here now."
3. **From:** `partnerships@indiegear.example.com` — "Hi! We saw your microphone review. No files attached—if you are interested in a paid integration next month, please reply with your rate card and media kit." (Matches the brand's real `indiegear.example.com` website.)
4. **From:** `collab@pixelquest-beta.example.net` — "Collab with our new game! Unzip and run our Steam key tool (`game_launcher.scr`) to unlock your sponsor key."
5. **From:** `agency@brand-docs.example.net` — "Here is your sponsorship `contract.pdf` on Google Drive." (Clicking the link opens a page asking you to sign in to your Google Account again.)
6. **From:** `security@platform.example.com` — "New login detected on your account from a Windows PC. If this was not you, open your account security settings directly in your browser and change your password." (Contains no urgent login links to click.)

Check your answers:

- **1: Phish.** Clues: password-protected archive (`password: 1234`) to dodge antivirus scans, plus 48-hour artificial urgency and a suspicious promo domain.
- **2: Phish.** Clues: look-alike domain (real YouTube strike notices come from `no-reply@youtube.com`) and urgent threat to force a click instead of checking YouTube Studio.
- **3: Likely legit (still verify).** Clues: no attachments or downloads, domain matches the real brand site, and asks for a standard reply. Still verify the contact via the brand's real site.
- **4: Phish.** Clues: `.scr` executable file disguised as a "Steam key tool" inside a ZIP archive.
- **5: Phish.** Clues: credential-harvesting login prompt disguised behind a Google Drive contract link.
- **6: Likely legit (still verify).** Clues: no forced click-to-login link and tells you to open security settings directly. Always navigate to the site yourself rather than trusting any email.

## Common mistakes

- **Trusting Google Drive or Docs links automatically.** Attackers use real Google Drive links to deliver fake PDFs and malware links.
- **Thinking 2FA saves you from malware.** Stolen session cookies bypass passwords and 2FA completely.
- **Testing "beta builds" or "sponsor tools" on your main streaming PC.** One double-click can expose every account signed into your browser.
- **Replying to a look-alike email to ask if it is real.** Always verify through the brand's official website or known contact channel instead.
