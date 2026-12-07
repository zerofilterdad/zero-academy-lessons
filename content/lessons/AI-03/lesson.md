# Check the answer, iterate, and stay safe

Getting a fast answer from an AI is easy. Knowing whether that answer is true, useful, and safe is the real skill. In this lesson you will learn how to refine prompts step by step, catch made-up facts, protect your private data, and guard against hidden instructions.

## Iterate by changing one thing at a time

Rarely is your first prompt perfect. Instead of rewriting everything at once, run a tight improvement loop:

![Diagram of the 5-step prompt iteration loop: Draft, Run, Score against criteria, Change one thing, and Repeat](media/iteration-loop.svg)

1. **Draft** your prompt and write a 3 to 5 item success checklist before running.
2. **Run** the prompt on a few test inputs, including one awkward edge case.
3. **Score** the output honestly against your checklist.
4. **Change one thing:** add a missing example, move a long document above the question, reword an unclear rule, or add the reason behind a constraint.
5. **Repeat** until the output passes your checklist.

For production workflows, OpenAI also recommends pinning model versions, keeping prompts in version control, and rerunning your tests whenever you change a prompt or switch models.

## Build a fact-check habit for hallucinations

AI models predict plausible text; they do not verify truth on their own. Google's prompting guide explicitly warns against relying on the model alone for facts. It recommends **Search grounding** for recent or obscure information and **code execution** for math and counting.

Use this six-step fact-check loop whenever an AI writes factual claims:

1. Ask the AI your question and request the source URL behind each claim.
2. Highlight every **number, name, date, quote, and link** in the reply.
3. Open each linked page yourself and check whether the claim is actually there.
4. Mark every item: confirmed, wrong, or not found.
5. Fix or delete anything that is not confirmed.
6. Cite the **original page**, never "the AI said."

## Never paste secrets or private data

Treat any cloud AI chat box like a third-party service that should never receive sensitive keys. Do not paste:

- Passwords, API keys (such as `sk-...`), bot tokens, or recovery codes
- Bank account numbers, card numbers, or government IDs
- Private DMs or other people's personal information
- Unreleased sponsor contracts or NDA documents

When you need help with code or an email, replace real keys with placeholders like `YOUR_TOKEN_HERE` and remove real names, addresses, and payment terms before pasting. Store real tokens locally in environment variables or a `.env` file excluded from Git.

## Understand direct and indirect prompt injection

**Prompt injection** happens when input changes an AI model's behavior in unintended ways. OWASP LLM01 divides it into two kinds:

![Diagram comparing direct prompt injection from a user prompt versus indirect prompt injection from a web page or email with a human-approval gate](media/prompt-injection-guard.svg)

- **Direct prompt injection:** instructions inside the user's own prompt that try to override the system's rules.
- **Indirect prompt injection:** hidden instructions planted inside outside content the AI reads, such as a web page, document, email, or retrieved note. These instructions can even be invisible to humans.

The **OWASP LLM01:2026** report states plainly that **no reliable complete prevention exists today**. Because you cannot rely on wording alone to stop injection, defenses must be **architectural**:

- Do not give an AI tool access to data or accounts it does not need.
- Require **human approval** before any AI-connected tool sends an email, publishes a post, or changes files.

## Try it

1. Open any free AI chatbot and ask it to write a 5-fact paragraph about your favorite game's release history (dates, platforms, studio, or sales milestones).
2. Copy the paragraph into your notes and highlight every number, name, date, and link.
3. Verify each fact against an official site or trusted reference.
4. Mark each fact as confirmed, wrong, or not found, and calculate how many of the 5 were right.
5. Also test the Prompt Lab below to practice rewriting the unsafe API-key prompt and sponsor-reply prompt cleanly.

## Common mistakes

- **Citing the chatbot as a source:** Always trace claims back to the original page and link that page instead.
- **Trusting AI arithmetic:** Use a calculator, spreadsheet, or code execution to verify counts and math.
- **Pasting real keys to save ten seconds:** Once a secret is pasted into an external service, assume it is exposed and rotate it immediately.
- **Letting AI act on untrusted text:** Never connect an AI to auto-reply or auto-publish based on pasted web pages, comments, or emails without a human review step.
