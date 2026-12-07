# Use AI with your second brain responsibly

This is general education, not legal or tax advice. Rules change and differ by state; check the official pages linked below.

Connecting AI tools to your own notes can save hours of planning, summarizing, and drafting. To do it safely, you need four habits: protect private notes, use clean handoff notes between AI tools, understand how **MCP** connects AI to tools, and follow current copyright and platform disclosure rules.

## Share notes with AI without leaking private data

OpenAI's prompting guide describes feeding your own notes to an AI through retrieval (such as file search or a vector database) within the model's context window. Whether you paste notes by hand or connect a search tool, follow three safety rules:

1. **Remove secrets first:** Move passwords, API keys, private DMs, and other people's personal data out of any folder you share with a cloud AI.
2. **Send only what is relevant:** Search your vault locally first and send only the 2 or 3 notes needed for the question. Wrap each note in `<document>` and `<source>` tags and place your question at the end.
3. **Watch for hidden instructions:** Remember OWASP LLM01 from AI-03. Clipped web pages or saved emails inside your notes can contain **indirect prompt injection**, so never let an AI take unchecked write actions based on clipped text.

## Move cleanly between AI tools with a handoff note

Creators often use more than one AI tool across a week (for example, ChatGPT, Claude, and Gemini). Instead of re-explaining your whole project from scratch, keep one short **handoff note** inside your project folder with seven sections:

```text
Goal:
Current state:
Decisions made (with dates):
Open questions:
Next 3 steps:
Files and links:
Do-not-touch list:
```

When you start a fresh chat or switch AI tools, paste that single note at the top and ask your question at the bottom.

## Understand MCP basics: host, client, and server

**MCP (Model Context Protocol)** is an open-source standard for connecting AI apps to external data sources, tools, and workflows. The official MCP site compares it to a **USB-C port for AI**.

![Diagram of MCP architecture showing the Host AI app, one Client per connection, and Local or Remote Servers providing Tools, Resources, and Prompts](media/mcp-architecture.svg)

MCP has three main parts:

- **Host:** The AI application you use (such as Claude Desktop, Claude Code, or VS Code).
- **Client:** Created by the host, one client per connection, holding a dedicated link to a single server.
- **Server:** The plug-in program that gives the AI access to specific capabilities.

Servers can run **locally** on your own machine (using stdio transport) or **remotely** over the web (using Streamable HTTP, where OAuth is recommended for authentication). Each server exposes three main primitives:

- **Tools:** Actions the AI can run.
- **Resources:** Context data the AI can read.
- **Prompts:** Reusable interaction templates.

Servers can also ask you for input through the client (called elicitation) and notify clients when tool lists change. Because every connected server adds both power and risk, connect only what you need and prefer **read-only** access whenever possible. Check the official MCP documentation and security best practices before installing any third-party server.

## Know the US Copyright Office view on AI output

The U.S. Copyright Office published its multi-part AI report on [copyright.gov/ai](https://www.copyright.gov/ai/): Part 1 (Digital Replicas, July 31, 2024), Part 2 (Copyrightability, January 29, 2025), and Part 3 (Generative AI Training, pre-publication version May 9, 2025).

The Part 2 points below are summarized from published law-firm and trade summaries rather than reading the official PDF directly, so check the official PDF on copyright.gov/ai for exact wording:

- **Prompts alone do not create authorship:** Under current technology, the Office treats prompts like unprotectable ideas (similar to giving instructions to a commissioned artist). Revising a prompt many times does not change that result.
- **Where protection can exist:** Your own human expressive inputs that are perceptible in the final work, your human edits and modifications, and your creative selection or arrangement can be protected.
- **Not binding on courts:** The Office's report is influential, but courts make binding legal rulings, and rules outside the US differ.

For creators, the practical habit is simple: add real human authorship (your own footage, script, voice, edits, and arrangement), keep records of what you made, and do not build your brand's core ownership solely on raw AI output.

## Follow platform AI disclosure rules (as of December 2026)

If a viewer could mistake AI-generated or AI-altered media for a real event or a real person saying something they did not say, disclose it on every platform. Exact rules vary and change, so check each official help page linked below:

![Decision tree showing when to disclose realistic AI content on YouTube, TikTok, and Meta](media/ai-disclosure-tree.svg)

- **YouTube:** You must disclose **realistic** content made or meaningfully altered with AI (such as making a real person appear to say something they did not, altering footage of real events or places, or using AI music as the main focus). During upload in YouTube Studio, open the **Attributes** section and set **AI use** to Yes or No. Labels appear on the player for photorealistic content or AI music, and in the expanded description for other cases. **Exempt:** unrealistic content and minor or aesthetic edits (captions, audio repair, upscaling, beauty filters, using AI for ideas, scripts, or thumbnails, or cloning your own voice for voiceover). Disclosure alone does not reduce reach or monetization, while repeated failure to disclose can lead to labels added by YouTube, removal, or suspension from the YouTube Partner Program.
- **TikTok:** You must label AI content with **realistic** images, audio, or video (labeling unrealistic but heavily AI-made content is encouraged). Use the creator AI-generated toggle, a caption or sticker, or TikTok's automatic AI effect label. TikTok may also auto-label detected AI content, including through **C2PA Content Credentials**.
- **Meta (Facebook, Instagram, Threads):** Meta may require disclosure of photorealistic video or realistic-sounding audio that was digitally created or altered. Content with AI signals receives an **AI info** label. Cartoon-style video is given as an example that does not need a label.

## Try it

1. Open your active project folder from AI-06 and create a file named `handoff.md` using the seven-section template above.
2. Fill in all seven sections for your current video, stream, or build project, and verify there are no passwords, API keys, or private personal details in it.
3. Wrap `handoff.md` and one resource note in `<document>` and `<source>` tags, paste them into a free AI chat, and ask at the end: "List the 3 biggest gaps or next tasks based only on the documents above."
4. Pick one real or planned upload and walk it through the YouTube, TikTok, and Meta disclosure rules to decide whether it needs an AI label.

## Common mistakes

- **Pasting an entire vault into a cloud AI:** Send only the specific notes needed and keep secrets out of the vault.
- **Giving an MCP server write access it does not need:** Start with read-only permissions and connect only trusted servers.
- **Assuming prompts grant copyright:** Rely on your own footage, edits, writing, and arrangement, not raw AI output alone.
- **Skipping YouTube's AI use setting on realistic edits:** Even if it feels like "just a filter," disclose it if viewers could mistake it for real footage or a real person speaking.
