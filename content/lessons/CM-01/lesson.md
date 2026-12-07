# Build your Discord server

A Discord server gives your viewers a home between streams. A small, tidy server feels welcoming and keeps people talking, while a cluttered server feels empty. In this lesson you will build a free server, turn on Community tools, and map out a clean starter layout.

## Start with a small channel layout

New creators often make 20 channels before anyone joins. Empty channels make a small server feel dead. Start with three categories and six channels, and only add more when chat gets busy.

- **INFO:** `#rules` and `#announcements`
- **COMMUNITY:** `#general` and `#clips`
- **STAFF:** `#mod-log` and `#mod-chat`

![Starter channel layout showing INFO, COMMUNITY, and STAFF categories](media/starter-channel-layout.svg)

To create a free server on desktop:

1. Click the **+** (Add a Server) button in the left server bar.
2. Choose **Create My Own** or pick a starter template (template names can change between Discord updates).
3. Name your server and click **Create**.
4. Right-click the channel list to create the three categories: **INFO**, **COMMUNITY**, and **STAFF**.
5. Rename or create the six channels above and drag them into their categories.

You should now see a clean, easy-to-scan sidebar with only the channels a small community needs. Keep the server private until you lock down permissions in the next lesson.

## Enable Community features

Turning on **Community** is free and unlocks tools built for public creator servers. It gives you Announcement Channels, Discord update messages in a mod-only channel, Server Insights, and Community Onboarding. It also unlocks Discovery once a server passes 1,000 members or becomes Partnered or Verified.

Before you finish setup, Discord requires four things:

- Verification Level must require a verified email before members message or DM (members who already have a role are exempt).
- The Explicit Media Content Filter must scan media from all members.
- A rules or guidelines channel (such as `#rules`).
- A Community Updates or Moderators channel (such as `#mod-log` or `#mod-chat`).

Follow these steps on desktop:

1. Click your server name at the top left and open **Server Settings**.
2. Click **Enable Community** in the left sidebar, then click **Get Started**.
3. Confirm the email verification and media scanning checkboxes.
4. Pick `#rules` as your rules channel and `#mod-chat` (or `#mod-log`) as your Community Updates channel.
5. Agree to the Community Server Guidelines and click **Finish Setup**.

Later, you can change those channels or your primary language under **Server Settings > Overview** (under the Community header). **Disable Community** is at the bottom of that same page.

## Set up Onboarding and Rules Screening

New members should know what to read and where to chat within seconds. Discord's old **Welcome Screen** is legacy: if a server still has it on, it can no longer be edited, and Discord recommends **Community Onboarding** instead.

![New member flow from invite link through verification, rules screening, and onboarding](media/new-member-flow.svg)

Community Onboarding asks new members a few quick questions so they can pick their own roles and channels. That way, someone who only wants stream alerts does not get buried in channels they do not want.

1. Open **Server Settings > Onboarding** (you need Manage Server and Manage Roles, or Administrator).
2. Add one or two simple questions, such as: "What brings you here?" with choices like "Stream alerts", "Clips", and "Game nights".
3. Link each choice to the channels or roles it should unlock, then preview the flow.

You can also turn on **Rules Screening**, which makes new members explicitly agree to your rules before they can talk, react, or DM others. Look under **Server Settings** for Rules Screening, Access, or Membership Screening; Discord has moved this setting between updates, so the exact menu name and place can vary in your client. Keep your rules short because every extra step during joining can cause some people to leave before finishing. If you ever used a bot role-gate before, re-enable `@everyone` permissions when you turn on Rules Screening.

## Use Announcement Channels and skip paid boosts

An **Announcement Channel** lets other Discord servers click **Follow** on your channel. When you publish a post there, it automatically appears in partner servers that follow you.

1. Open your `#announcements` channel settings (gear icon).
2. Switch the channel type to **Announcement Channel** (available once Community is enabled) and save.
3. Use `#announcements` for go-live posts, schedule changes, and community events.

You may also see **Server Boosts** in Server Settings. Boosts are optional paid upgrades. A small creator server works fine with zero boosts, so spend nothing here.

## Try it

Build a free practice server before you ever invite your audience:

1. Create a new server called **Test Lab**.
2. Set up the three categories (**INFO**, **COMMUNITY**, **STAFF**) and the six starter channels (`#rules`, `#announcements`, `#general`, `#clips`, `#mod-log`, `#mod-chat`).
3. Open **Server Settings > Enable Community** and finish the setup wizard.
4. Turn `#announcements` into an Announcement Channel.
5. Open **Server Settings > Onboarding**, add one question with three choices, and run the preview.

When you finish, you should have a working Community server ready for role and safety setup in the next lessons.

## Common mistakes

- **Inviting real viewers too early.** Lock down `@everyone` permissions and safety settings before posting a public invite link.
- **Keeping unused template channels.** Delete extra channels from templates so new members see active spaces instead of ghost towns.
- **Writing a wall of rules for Rules Screening.** Long rule lists add friction and lower join completion; keep them short and clear.
- **Hunting for Welcome Screen settings.** The Welcome Screen is legacy and cannot be edited; use Community Onboarding instead.
