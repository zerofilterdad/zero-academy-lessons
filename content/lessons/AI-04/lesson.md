# Automation basics for creators

**Automation** means saving a rule that says "when THIS happens, do THAT" so routine chores run without you clicking the same buttons every week. In this lesson you will learn the core parts of every automation, how to keep a human approval gate in place when AI is involved, and what free tools actually give you as of December 2026.

## Triggers, actions, and workflows

Every automation platform uses the same three-part pattern, even when the menus look different:

- **Trigger:** The "when." Something happens, such as a livestream ending, a new VOD appearing in an RSS feed, or a clip landing in a folder.
- **Actions:** The "do." One or more steps that run in order, such as pulling the video title, asking an AI to draft three captions, or adding a row to a spreadsheet.
- **Workflow:** The complete saved chain of trigger plus actions.

## Put a human approval gate before publishing

AI can be one action inside your workflow, usually a "draft this" step. However, as you learned in AI-03, OWASP LLM01:2026 warns that hidden instructions in emails, web pages, or comments can hijack an AI and no reliable complete prevention exists today.

Because of that risk, build every public-facing workflow with a **human-in-the-loop** gate:

![Diagram of a creator workflow: Stream ends trigger to AI drafts recap to Human Review Gate to Schedule post](media/creator-workflow-flow.svg)

1. **Trigger:** Your stream ends or a VOD is published.
2. **Draft action:** The workflow fetches the title and transcript highlights and asks an AI to write a recap draft.
3. **Private review spot:** The draft lands in a private Discord channel only you can see, an email draft, or a Drafts folder.
4. **Human approval:** You read, fact-check, and edit the draft.
5. **Publish or schedule:** Only after you approve does the post go out.

The same pattern works for short clips: a new file lands in `Clips/Ready`, an AI drafts 3 captions into a content calendar sheet, you pick and edit one, and then a scheduler posts it. Never let an automation auto-publish AI text generated from untrusted input like viewer comments or DMs.

## Compare free automation tiers (as of December 2026)

Free cloud plans are small, so check the numbers before you build. Plans and limits change, so verify on each vendor's official page linked below.

![Bar chart comparing free automation tiers as of December 2026 across Zapier, Make, IFTTT, and self-hosted n8n](media/free-tier-comparison.svg)

- **Zapier Free:** 100 tasks per month (roughly 3 runs a day) with unlimited Zaps, though every run counts against the 100-task cap. Classic Zaps are **two-step only** (1 trigger plus 1 action), and Next Gen Zaps (beta) allow one action each. Polling runs every **15 minutes**. Free includes Copilot (with a daily message limit), AI troubleshooting, AI Custom Actions, and basic Zapier Agents, but excludes AI by Zapier steps, Formatter with AI, and AI fields in Tables.
- **Make Free:** 1,000 credits per month and 1 MB of data storage (1 data store). Make's pricing page did not list limits on active scenarios, minimum interval, or execution time, so check Make's help center if you hit a cap.
- **IFTTT Free:** $0 with 1,000 credits per month, unlimited applets, multi-action applets, filters, and AI features (agent, summarizer, translator) that draw from your credits. Free polls **hourly** (paid plans poll faster: Starter is $2.99/month for 5,000 credits and 15-minute polling; Pro is $7.99/month for 20,000 credits and 5-minute polling; Pro+ is $19.99/month).
- **n8n Community edition (self-hosted):** Free to self-host indefinitely on your own machine or server. Free email registration unlocks folders, debug in editor, and custom execution data, while SSO, environments, external secrets, and log streaming are paid. Note the license: n8n uses the **Sustainable Use License**, which is **fair-code**, not OSI open source; it allows free personal and internal use but restricts offering n8n commercially to others.
- **Power Automate for desktop (Windows 11):** Comes preinstalled on Windows 11 in the Start menu. Premium RPA features require a paid plan (Microsoft offers a 90-day trial). Exact consumer free-tier limits were not confirmed from Microsoft's licensing page, so check Microsoft's current documentation before relying on advanced features.

## Pick the right free tool for the job

Match the tool to your task instead of forcing everything into one app:

1. Use **Zapier Free** for one simple two-step connection that runs only a few times a day.
2. Use **Make Free** or **IFTTT Free** when you need multi-step workflows (like clip -> caption draft -> calendar sheet) up to roughly 1,000 small runs a month. Remember IFTTT Free polls hourly.
3. Use **self-hosted n8n** when you want no cloud task quota and are comfortable running Docker or Node on your own hardware.
4. Use **Windows Task Scheduler**, **Power Automate for desktop**, or a small **Python** script for local file work such as backing up notes, renaming clips, or organizing exports.

## Try it

1. Pick one weekly creator chore (for example, drafting a Discord stream recap or logging new video clips).
2. On paper or in a note, draw four boxes in a row: **Trigger**, **Draft Action**, **Human Approval**, and **Publish or Schedule**.
3. Fill in what happens inside each box and estimate how many times per month the trigger will fire.
4. Choose which free tool from this lesson fits that monthly count and step count.
5. Optional: create the first half (up to "draft created") in a free IFTTT or Make account, and stop before any auto-publish action.

## Common mistakes

- **Burning a free tier on a busy trigger:** A trigger that fires 20 times a day will exhaust Zapier's 100 monthly tasks in five days.
- **Auto-publishing AI text:** Skipping the human review gate exposes your channel to hallucinations and indirect prompt injection.
- **Assuming n8n is open source for resale:** Its Sustainable Use License is fair-code and restricts reselling n8n as a commercial service.
- **Forgetting polling delays:** A 15-minute delay on Zapier Free or an hourly delay on IFTTT Free can make a working automation look broken during testing.
- **Storing API keys in screenshots or shared templates:** Keep secrets out of shared workflow exports.
