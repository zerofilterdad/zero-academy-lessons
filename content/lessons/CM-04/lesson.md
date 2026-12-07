# Write rules and build a mod team

Good moderation is predictable, not angry. When your rules are clear and your mods follow the same steps, trolls lose interest and good viewers feel safe. In this lesson you will write clear rules, plan a small mod team, build an escalation ladder, and practice 10 real moderation scenarios.

## Write 5 to 8 clear rules

Vague rules like "be nice" or "no drama" cause arguments because everyone reads them differently. Write **5 to 8 short rules**, and make every rule name the **behavior** and the **consequence**.

For example:

- "No spam or self-promo outside `#self-promo`. First time: warning. Second time: 1-day timeout."
- "No slurs, hate speech, or personal attacks. Immediate timeout or ban depending on severity."
- "No posting personal information about yourself or anyone else. Immediate delete and ban."

Put the same rules everywhere so newcomers see one consistent standard:

1. Pin the rules in `#rules` on Discord and mirror them in Rules Screening.
2. On Twitch, add them in **Creator Dashboard > Moderation Settings** under Chat Rules, **one rule per line**. First-time chatters see a pop-up and must click **Agree** before they can chat.
3. Keep both lists short so people actually read them.

## Pick and train trusted moderators

Twitch describes a good moderator as much more than someone who times out and bans people: a good mod chats, welcomes newcomers, and sets the tone by example. Pick regulars who already behave that way in your chat, not strangers who ask for mod on day one.

![Mod team structure showing Owner, Head Mod, Mods, Trial Mods, and shared mod logs](media/mod-team-structure.svg)

Start every new mod gently:

1. Give new helpers a **Trial Mod** role in Discord with limited permissions: **Time Out Members** and **Manage Messages**, but not **Ban** or **Administrator**.
2. Share a one-page escalation guide in `#mod-chat` with one golden rule: **when in doubt, timeout and ask in `#mod-chat`**.
3. Log every action with a short reason. Use `#mod-log` in Discord and **viewer-card comments** on Twitch (Twitch's built-in mod log, which also tracks who issued each ban).

## Follow a clear escalation ladder

Most healthy communities use a graduated response instead of jumping straight to a permanent ban for small mistakes. Twitch notes that many streamers use an informal **three-strike system**: warning, then timeout, then ban.

![Escalation ladder from Warn to Timeout, Kick, Ban, and Platform Report](media/escalation-ladder.svg)

Know what each step does:

- **Warn:** On Twitch, use `/warn USERNAME` or the **Warn** button on the viewer card; the chatter must acknowledge the warning before chatting again. On Discord, send a short reminder citing the rule.
- **Timeout:** Temporary and reversible, ideal for heat-of-the-moment problems.
- **Kick:** Removes a member from a Discord server, though they can rejoin if they have an invite.
- **Ban:** Removes the member and stops them from rejoining. Use immediately for hate raids, scam bots, or sharing personal information.
- **Report to platform:** Report repeat harassers, ban evaders, or raids to Discord, Twitch, or YouTube with usernames and times.

## Prevent moderator burnout

Volunteer mods give you their free time, and moderation can be draining. Note that on Twitch, moderators still see messages from users they have ignored, which adds extra stress during rough streams.

The following points are practical community advice (not from an official platform rulebook):

- Rotate shifts so one person is never expected to cover every stream.
- Tell your mods clearly that they can skip any stream or take a week off with zero guilt.
- Never ask mods to argue publicly with trolls. Delete, timeout, log, and move on.
- Thank your mods privately and back them up in public; handle any disagreement privately in `#mod-chat`.

## Try it: 10 moderation scenarios

Read each scenario below, decide what you would do first, and compare with the recommended action. Practice these with your mods before you need them live.

1. **Hate raid on Twitch (40 new accounts spam slurs):** Turn on Shield Mode (`/shield`) pre-set with followers-only and No First-Time Chatters. Add the spammed phrase in **Terms and Phrases** to bulk-ban. Report the raiding channel from **Review Recent Raids**. Afterward, review **Banned Chatters** for false positives.
2. **Discord join-raid with mention spam:** Pause Invites. Lower the Block Mention Spam limit and enable timeout. Raise Verification Level to High. Turn on Slowmode in `#general`. Use **Report Raid**. Restore normal settings afterward.
3. **"Free Nitro" scam link from a new member:** Delete the message and ban the account right away (scam accounts are rarely real people). Confirm **Block Spam Content** is enabled in AutoMod. Post a short reminder in `#announcements` not to click scam links.
4. **A regular uses a mild slur in anger (first offense):** Send a Twitch `/warn` citing the rule, or a Discord timeout plus a short private message. Log it in viewer-card comments or `#mod-log`. Escalate if it happens again.
5. **Banned user returns on a new account:** Ban the new account and report it under **Chat Ban Evasion** with the old username, channel, and time. Check **Suspicious User Controls**. Briefly turn on followers-only mode for 10 to 30 minutes.
6. **Viewer posts the streamer's possible location or personal info:** Delete the message immediately and ban the user. Add the rare identifying words to private blocked terms along with several false-positive decoy words (Twitch's privacy tip so blocking a word does not confirm it is real). Report the user to the platform.
7. **Self-promo spam in YouTube live chat:** Hold ALT (or Option on Mac) and hover to **Timeout** or **Hide user**. Set live chat to **Basic** or **Strict** hold. Add the channel name or link pattern to blocked words.
8. **Two members argue publicly about politics:** As general practice, a mod posts one calm, neutral reminder of the off-topic rule, asks them to move to DMs or drop it, and turns on Slowmode for 10 minutes if it continues. Issue timeouts only if they ignore the mod.
9. **A mod bans someone you think was innocent:** Discuss it privately in `#mod-chat`, never in public chat. Unban the user if you agree (Twitch's banned list shows which mod issued the ban). Update your escalation guide so the rule is clearer next time.
10. **Spam bot pings `@everyone` in Discord:** First confirm **Mention @everyone, @here, and All Roles** is turned off for all member roles. Fix the permission, ban the bot, and as good security hygiene check your server's integrations and webhooks for unknown entries.

## Common mistakes

- **Making a stranger a mod because they asked.** Always promote trusted regulars who already welcome newcomers and follow the rules.
- **Skipping the mod log.** Without notes in `#mod-log` or Twitch viewer cards, another mod cannot tell if a chatter is on strike one or strike three.
- **Debating trolls in chat.** Public arguments reward trolls with attention and drain your mods' energy.
- **Overruling a mod in public.** Always talk it out privately in `#mod-chat` first so your team stays united.
