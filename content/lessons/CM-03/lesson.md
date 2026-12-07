# Configure AutoMod and safety settings

Moderation is much easier when Discord blocks obvious spam before you ever see it. Turning on Verification Levels, media scanning, AutoMod, and Raid Protection takes ten minutes and prevents most headaches. In this lesson you will configure all four and test them safely.

## Set Verification Levels and media scanning

**Verification Levels** apply server-wide, not per channel. Members who do not meet your level cannot send text messages or join voice. A verified phone number overrides every other requirement, and admins or mods with the right permissions bypass the level.

- **None:** Anyone can chat right away.
- **Low:** Requires a verified email. Discord recommends Low for basic security on public servers.
- **Medium:** Requires a verified email plus a 5-minute wait. Discord's help text describes this slightly differently between sections (email verified for 5 minutes vs. account registered for 5 minutes), so test it in your own server before relying on the exact timer.
- **High:** Everything in Medium, plus 10 minutes as a server member.
- **Highest:** Everything in High, plus a verified phone number.

To set Verification Level and Explicit Media scanning:

1. On a Community server on desktop, open **Server Settings > Safety Setup > DM and Spam Protection**, click **Edit** in the Verification Level box, pick **Low**, and click **Save**. (On a Friend server, look under **Server Settings > Safety Setup > Verification Level**; on mobile, **Server Settings > Moderation**.)
2. Open **Server Settings > Safety Setup > Explicit Media Content Filter** and keep it on **High** (Community servers turn High on by default) or **Medium**.

## Build AutoMod keyword rules

**AutoMod** lives at **Server Settings > AutoMod**. You need **Manage Server** or **Administrator**, and creating or editing rules only works on desktop, not mobile.

![AutoMod decision flow from message check to block, alert, or timeout](media/automod-flow.svg)

Set up two keyword layers:

1. Turn on **Commonly Flagged Words** and enable the three ready-made lists: **Insults and Slurs**, **Sexual Content**, and **Severe Profanity**. Add exempt words if your game uses harmless terms that get caught.
2. Create a **Custom Keyword Rule**. Each custom rule holds up to **1,000 terms** of up to **60 characters** each, and works in any language (Commonly Flagged Words is English-only).
3. Use wildcards carefully: `cat*` matches words starting with "cat" (prefix), `*cat` matches words ending with "cat" (suffix), and `*ana*` matches "ana" anywhere inside a word. A multi-word phrase blocks only that exact phrase.
4. Pick your responses: **Block Message** (with an optional custom message up to 150 characters), **Send Alert** to `#mod-log`, and optionally **Timeout Member** (Timeout is available only on Custom Keyword rules and Mention Spam).
5. You can also block words in member names under **Server Settings > Safety Setup > Edit** next to AutoMod > **Members > Block Words in Member Profile Names**, or highlight any word in chat, right-click, and click **Flag Word**.

Remember two limits: AutoMod does not flag messages from installed apps, and members with **Administrator** or **Manage Server** are always exempt. Always test rules with an alt account.

## Turn on spam and mention-spam filters

Still inside **Server Settings > AutoMod**, turn on the two spam filters:

1. Enable **Block Spam Content**. It uses machine learning trained on user-reported spam, such as free-Nitro scams and invite spam. It is English-only and does not catch repeated copy-pastes across messages or friend-request spam.
2. Enable **Block Mention Spam** and set a limit on unique mentions per message. Discord allows up to **50** unique mentions; for a small server, start around **5 to 10** and turn on **Send Alert** to `#mod-log` plus **Timeout Member**.

If you ever add an exempt channel to an AutoMod rule, remember that its threads and voice text chat are also exempt.

## Prepare Raid Protection and Time Out

Discord defines a **raid** as a large number of users or bots joining a server at once with disruptive or malicious intent.

![Discord raid response checklist showing pause invites, raise verification, slowmode, and report](media/raid-response-discord.svg)

Set up your raid net ahead of time:

1. Open **Server Settings > Safety Setup > Raid Protection** and send alerts to `#mod-log`. When Discord's machine learning detects a join-raid, it alerts your channel and requires a CAPTCHA from new joiners for the next hour. (Rollout to Community servers is gradual, so check if it is active on your server.)
2. If a raid happens anyway, take these five steps:
3. Pause invites at **Server Settings > Invites > Pause Invites**.
4. Turn on Slowmode in `#general` at **Edit Channel > Overview > Slowmode**.
5. Tighten AutoMod rules and raise the **Verification Level** to **High** or **Highest**.
6. Click the server name dropdown and choose **Report Raid** (desktop Community servers only; requires Ban or Kick Members).

For single disruptive members, use **Time Out**. A member in timeout cannot send messages, react, or join voice or video calls. Mods need the **Time Out Members** permission. Right-click the member on desktop (or long-press on mobile), pick a duration from the client menu, and remove it early if needed.

## Try it

Configure and verify AutoMod on your **Test Lab** server:

1. Set Verification Level to **Low** and confirm Explicit Media Content Filter is on **High**.
2. Route Raid Protection alerts to `#mod-log`.
3. Turn on Commonly Flagged Words (all three lists), Block Spam Content, and Block Mention Spam (set to 5 or 10 mentions).
4. Create a Custom Keyword rule with 10 harmless test terms, including one prefix (`test*`), one suffix (`*test`), and one anywhere (`*demo*`) wildcard. Route alerts to `#mod-log`.
5. Log in with a second account (without Manage Server or Admin), type one of your test words in `#general`, and confirm the message is blocked and an alert lands in `#mod-log`.

## Common mistakes

- **Testing AutoMod with your owner account.** Owners and admins are always exempt, so nothing will trigger. Use an alt account.
- **Routing alerts to `#general`.** Always send AutoMod and Raid Protection alerts to `#mod-log` so trolls cannot see your rules firing.
- **Trying to edit AutoMod on mobile.** Rule creation and edits only work on desktop.
- **Forgetting to restore settings after a raid.** Once a raid ends, unpause invites, lower Verification Level back to Low, and turn off emergency Slowmode.
