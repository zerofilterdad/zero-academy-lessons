# Moderate live chat on Twitch and YouTube

Live chat moves fast. You cannot read settings pages while a raid or spam wave hits mid-stream. In this lesson you will set up Twitch and YouTube live moderation tools ahead of time so you and your mods can act calmly in seconds.

## Manage Twitch mods, VIPs, and AutoMod

On Twitch, you can appoint a moderator by clicking the **lightning-bolt** icon on their viewer card or typing `/mod username` in chat (remove with `/unmod username`).

You can also give trusted regulars a **VIP** badge. VIPs are recognized community members, **not** moderators. VIPs bypass Slow mode, Emote-only, Sub-only, Followers-only, Uniquechat, and most AutoMod filtering, and they can post links even when hyperlinks are blocked. Because VIPs bypass your raid defenses, only give VIP to people you truly trust.

Configure **Twitch AutoMod** before you go live:

1. Open **Creator Dashboard > Moderation Settings** and pick an AutoMod level from **Level 0** (no filtering) to **Level 4** (strongest), covering discrimination, sexual content, harassment, profanity, and Smart Detection.
2. Twitch defaults to **Level 1** if your channel has at least one mod, and **Level 2** if you have no mods. Your blocked terms still apply even at Level 0.
3. Turn on **Block Hyperlinks** so links from regular viewers go to the AutoMod queue (links from you, mods, admins, and VIPs always pass).
4. Optionally add a **non-mod chat delay** of 2, 4, or 6 seconds so mods see messages before the rest of chat does, and require email- or phone-verified chatters.
5. Check **Suspicious User Controls** under **Creator Dashboard > Moderation > Settings > Harmful Chatter Detection** to help spot ban evaders.

## Use Twitch chat modes, warnings, timeouts, and viewer cards

When chat gets rowdy, use Twitch's built-in chat commands:

- **Followers-only:** `/followers 10m` (ranges from 0 minutes to 3 months; turn off with `/followersoff`). Twitch suggests 10 or 30 minutes against unwanted raids or ban evasion.
- **Slow mode:** `/slow` (120 seconds by default), `/slow N` for N seconds, and `/slowoff` to turn off.
- **Sub-only:** Use sparingly. If you are not an Affiliate or Partner, only your mods can talk.
- **Emote-only:** `/emoteonly` (also blocks GIFs).
- **Uniquechat:** `/uniquechat` blocks repeated copy-paste messages.
- **Clear chat:** `/clear` clears up to 200 lines.

For individual chatters:

- **Warn:** `/warn USERNAME` or click **Warn** on the viewer card. The chatter must acknowledge the warning before chatting again.
- **Timeout:** Defaults to **10 minutes**. Use `/timeout username seconds` for a custom length, or `/timeout username 1` to undo a mistaken timeout.
- **Ban:** Indefinite via `/ban username` (undo with `/unban username`). You can also enable **Stop banned users from viewing stream**, which blocks them while logged in, though they can still watch logged out and see VODs or clips.
- **Viewer cards:** Show a user's channel chat history (up to **3.5 years**), their timeout and ban history, and shared mod comments.

## Pre-set Twitch Shield Mode

**Shield Mode** is your one-button emergency switch for hate raids. Pre-set it before you stream so you or any mod can trigger it instantly.

![Twitch Shield Mode flow from normal chat through /shield emergency preset to /shieldoff review](media/twitch-shield-mode.svg)

1. Open Shield Mode settings in Mod View or Stream Manager and pre-set your emergency rules: **Followers-only** (or Sub-only), **No First-Time Chatters** (a mode that exists only inside Shield Mode), email or phone verification, and a higher AutoMod level.
2. During an attack, turn it on with `/shield`, the Stream Manager Quick Action, the channel-page shortcut, or the shield icon in Mod View. Both you and your mods have full access, and GIF messages are disabled while it is active.
3. Add spammed words on the **Terms and Phrases** tab to bulk-ban anyone who sends them.
4. When the raid passes, turn it off with `/shieldoff`. Your normal chat settings revert automatically, and Shield Mode terms reset after each session. Check **Banned Chatters** to unban any false positives.

## Moderate YouTube live chat

YouTube Studio gives you similar defenses with different menu names.

![YouTube live chat moderation layers showing hold levels, chat modes, and ALT or Option quick actions](media/youtube-mod-controls.svg)

1. Add moderators at **YouTube Studio > Settings > Community moderation > User management** (or from a chat message menu). YouTube has two moderator types: **standard** and **managing** (managing moderators have more permissions, including changing chat hold levels).
2. Set message filtering at **YouTube Studio > Settings > Community moderation > Content controls > Messages in your live chat** to **None**, **Basic**, or **Strict**. Held messages stay hidden unless a mod clicks **Show**.
3. Use chat modes as needed: **Subscribers-only** (with an optional minimum subscription time), **Members-only** (cannot be on at the same time as Subscribers-only), **Live commentary mode** (approved users only), **Slow mode** (owner, mods, and channel members are exempt), and **Blocked words**.
4. During a live stream on desktop, hold **ALT** on Windows (or **Option** on Mac) to pause chat scrolling and click **Delete**, **Timeout**, or **Hide user**. **Hide user** is silent (the user is not notified) and also hides their comments.
5. Open **Channel Activity** on a user to see their join date, up to **50** public live-chat messages per stream, and their deletions, timeouts, and hides over the last year. If you do not want new viewers seeing an AI-generated chat summary, you can turn it off (mods on mobile can toggle it per stream).

## Try it

1. Open your Twitch Creator Dashboard and pre-set **Shield Mode** with Followers-only and No First-Time Chatters.
2. Check your Twitch AutoMod level and confirm **Block Hyperlinks** is enabled.
3. Open **YouTube Studio > Settings > Community moderation > Content controls** and review **Basic** vs. **Strict** hold.
4. Complete the **Chat Lab** below to practice calm moderation responses across 10 real-world messages (spam, links, harassment, raids, and friendly chat).

## Common mistakes

- **Giving VIP to untrusted viewers.** VIPs bypass Slow mode, Followers-only, Emote-only, and link blocking.
- **Expecting Shield Mode terms to stay saved.** Terms added in Shield Mode reset after every session; add permanent slurs to your normal blocked terms instead.
- **Turning on Sub-only mode on a non-Affiliate Twitch channel.** Only your moderators will be able to talk.
- **Forgetting to use ALT or Option on YouTube desktop.** Trying to click a moving spam message without pausing chat leads to accidental timeouts on innocent viewers.
