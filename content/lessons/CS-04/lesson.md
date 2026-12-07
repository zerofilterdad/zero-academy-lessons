# Lock down your creator accounts

Losing access to your channel can wipe out months or years of work overnight. In this lesson, you will build a strong password and multi-factor authentication (MFA) setup based on U.S. Cybersecurity and Infrastructure Security Agency (CISA) guidance, save offline backup codes, and protect your stream key.

## Why passwords alone are not enough

The Cybersecurity and Infrastructure Security Agency ([CISA: More than a Password](https://www.cisa.gov/MFA)) warns that attackers can get past passwords even when they are complex or stored in a password manager. Reused passwords make the problem worse: if one small site leaks your password, attackers try it on your email, YouTube, Twitch, and Discord.

Start with two password habits recommended by [CISA](https://www.cisa.gov/require-strong-passwords-government):

1. Use a **long, random, unique password** for every account.
2. Store those passwords in a **password manager** (such as a free manager like Bitwarden, or the manager built into your phone or browser) so you never have to memorize or reuse them.
3. Change your **primary email password first**. Because email receives password-reset links, anyone who owns your email can take over your other accounts.

## Choose the strongest MFA you can

**Multi-factor authentication (MFA)** requires a second proof of identity in addition to your password. Starting November 1, 2021, Google required monetizing YouTube creators to turn on 2-Step Verification to access YouTube Studio ([Google TAG](https://blog.google/threat-analysis-group/phishing-campaign-targets-youtube-creators-cookie-theft-malware/)).

Not all MFA methods are equal. From strongest to weakest:

1. **Phishing-resistant MFA (passkeys or FIDO security keys):** [CISA's phishing-resistant MFA fact sheet](https://cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf) calls FIDO security keys the **gold standard**. Because passkeys and security keys check the real website domain, a fake login page cannot trick them.
2. **Authenticator app (and number-matching MFA):** An app on your phone generates 6-digit codes offline. Where phishing-resistant MFA is not available, CISA also notes number-matching MFA to help block push-spam and SMS attacks.
3. **SMS text codes:** Better than no MFA, but weaker than an authenticator app or passkey.
4. **Password only:** Highest risk of takeover.

Check each platform's live security settings page (Google Account, Twitch, Discord, and social platforms) to turn on the strongest option available.

![Ladder diagram ranking login protection from Password Only up to Phishing-Resistant Passkeys and FIDO Security Keys](media/mfa-strength-ladder.svg)

## Lock down accounts in the right order and save backup codes

Follow this order so an attacker cannot lock you out while you upgrade:

1. **Primary email account:** Unique password + passkey or authenticator app.
2. **Google / YouTube account:** Unique password + 2-Step Verification (passkey or authenticator app).
3. **Twitch, Discord, and social accounts:** Unique password + strongest MFA each platform supports.
4. **Backup codes:** When you enable MFA, each platform gives you one-time **backup codes** in case you lose your phone. Print them or store them offline in a safe place—never save them inside the same email inbox they protect.
5. **Recovery details:** Check that your recovery email and recovery phone number are still yours and up to date.

![Five-step account lockdown sequence starting with primary email and ending with stream key hygiene](media/account-lockdown-order.svg)

## Protect and reset your stream key

Your **stream key** is like a password for going live. Anyone who sees it can broadcast on your channel without logging into your account. After a 2021 security incident, Twitch reset every user's stream key to protect channels.

Follow four stream key habits:

- Never open **OBS Settings -> Stream** while live or recording your screen.
- Never paste your stream key into Discord, chat, or an email.
- Reset your stream key right away if it flashes on screen, even for a moment, or if you lose a device that had OBS signed in.
- To reset a Twitch stream key: open **Creator Dashboard -> Settings -> Stream -> Primary Stream Key -> Reset**, then paste the new key into OBS or Streamlabs. (Menu names can change; check Twitch's live settings if labels differ.)

## Try it: Security Hour

Do this exercise privately on paper or in a local offline note. **Never type real passwords, backup codes, or stream keys into Zero Academy.**

1. Write down 5 core accounts: your primary email, Google/YouTube, Twitch, Discord, and one other social platform.
2. For each account, mark four columns on paper: unique password (yes/no), current MFA type, backup codes saved offline (yes/no), and recovery email/phone checked (yes/no).
3. Pick at least one account today and upgrade it to a **passkey** or **authenticator app**.
4. Print or write down the new backup codes and put them in a safe offline spot.

## Common mistakes

- **Using SMS codes by default** when an authenticator app or passkey is available.
- **Reusing your email password** across streaming or gaming sites.
- **Emailing backup codes to yourself**, which hands them straight to anyone who breaches your inbox.
- **Showing your stream key while troubleshooting OBS** on a live stream or in a screen-share call.
