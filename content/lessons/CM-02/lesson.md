# Set up roles and permissions

Good permissions stop accidents and raids before they happen. One wrong checkbox can let a stranger ping your whole server or read private mod notes. In this lesson you will lock down `@everyone`, build a simple role stack, and control bots safely.

## Start with least privilege and @everyone

Every new Discord server starts with one premade role called `@everyone`. Its permissions apply to every member in the server, even if they have no other role. The server creator always has full access.

Follow **least privilege**: give each role only what that job needs, and nothing more. Treat `@everyone` as your safety floor.

1. Click your server name and open **Server Settings > Roles**.
2. Select **Default Permissions** (which controls `@everyone`).
3. Turn off **Mention @everyone, @here, and All Roles** so normal members cannot ping the entire server.
4. Repeat that check for every non-admin, non-mod role you create. Discord recommends keeping mass mentions restricted to trusted roles as a core raid defense.
5. Click **Save Changes**.

## Create and order your roles

Create a short, clear role list so you know who can do what at a glance. Put higher-trust roles above lower-trust roles in the list:

- **Owner** (you, automatic full access)
- **Mod** (trusted helpers with specific mod tools)
- **Trusted / Regular** (active community members)
- **Subscriber** (optional, managed automatically if you later connect Twitch or YouTube)
- **Member** (verified community members)
- **`@everyone`** (the baseline floor)

![Role hierarchy from Owner at the top down to @everyone at the bottom](media/role-hierarchy.svg)

To create and assign a role on desktop:

1. Open **Server Settings > Roles > Create Role**.
2. Type the role name, open the **Permissions** tab, pick only the permissions that role needs, and click **Save**.
3. Assign the role using the **Manage Members** tab, or click a user's avatar in chat and click **+** under **Roles**.

Remember that members with **Administrator** or **Manage Server** are always exempt from AutoMod rules, so do not hand those out casually.

## Use category and channel overrides

In Discord, **channel permissions override server permissions**. You can keep chat open in `#general` while making `#rules` and `#announcements` read-only and keeping **STAFF** completely hidden.

![Permission layering from server roles through category overrides to channel overrides](media/permission-layering.svg)

Set permissions on a **category** whenever every channel inside it shares the same access rules:

1. Right-click the **STAFF** category and choose **Edit Category > Permissions**.
2. Deny **View Channel** for `@everyone`, then add **Mod** and allow **View Channel**.
3. Right-click the **INFO** category, deny **Send Messages** for `@everyone`, and allow **Send Messages** for **Mod**.
4. To override a single channel, hover over it, click the gear icon, open **Permissions**, click **+** to add a role or member, and set allow or deny checkboxes.

A **synced** channel matches its category and updates automatically whenever you edit the category. Once you customize one channel by hand, it becomes **not-synced** and stops following category edits. To re-sync it later, open **Edit Channel > Permissions > Sync Now**.

## Why Administrator and Manage Webhooks are dangerous

You should know why two specific permissions cause the worst server takeovers. This is standard moderation reasoning (not a quote from a Discord help article):

- **Administrator:** Gives full control over the server and bypasses channel overrides. If a mod account with Administrator is hacked, the attacker can delete channels, ban every member, and bypass your private restrictions. Give mods targeted permissions instead, like **Time Out Members** and **Manage Messages**.
- **Manage Webhooks:** A webhook lets an external tool or script post messages directly into a channel using any custom name and avatar. If an untrusted person or compromised bot has Manage Webhooks, they can impersonate you and drop scam links into `#announcements` or `#general`.

Keep both permissions restricted to the server owner whenever possible.

## Control bot permission risks

Bots can help with logging or welcome tools, but every bot is code written by someone else. Free-tier bot features change often, so always check a bot's official page before relying on it, and follow four safety rules for any bot:

1. Invite a bot only from its official website or Discord's App Directory.
2. On the invite authorization screen, uncheck **Administrator** and grant only the permissions that the bot's features actually need.
3. Place the bot's role in **Server Settings > Roles** just high enough to manage the roles it must touch, and never above your **Mod** role.
4. Remove bots you no longer use so old integrations cannot become a security hole later.

## Try it

Lock down your **Test Lab** server and verify it like a real member:

1. In **Server Settings > Roles**, turn off **Mention @everyone, @here, and All Roles** for `@everyone`.
2. Create **Mod**, **Regular**, and **Member** roles in that order.
3. Set the **STAFF** category to deny **View Channel** for `@everyone` and allow it for **Mod**.
4. Set the **INFO** category to deny **Send Messages** for `@everyone`.
5. Join the server with a second account (or ask a friend) and confirm a plain member cannot see **STAFF**, cannot ping `@everyone`, and can post in `#general` but not `#announcements`.

## Common mistakes

- **Giving mods Administrator "just in case."** Use targeted permissions so a compromised account cannot wipe the server.
- **Leaving `@everyone` pings enabled on regular roles.** One troll or spam bot can notify every member in the server.
- **Forgetting a channel is not-synced.** After editing one channel, check whether it still matches its category or click **Sync Now**.
- **Clicking Authorize on a bot without reading its permission list.** Always uncheck **Administrator** and trim extra checkboxes first.
