# Prompting basics: write clear work orders

A **prompt** is the set of instructions you give an AI model. Think of it as a work order for a fast new assistant who has never met you. When you write clear, complete prompts, you get usable drafts on the first or second try instead of fighting vague answers.

## Start before you write a prompt

Anthropic's prompt engineering guide says three things should exist before you start tuning a prompt:

1. Clear **success criteria** that define what a good answer looks like.
2. A way to test the output against those criteria.
3. A simple first-draft prompt.

At beginner level, your test can be a 3 to 5 item checklist written in your notes before you hit Send. For example, a YouTube title checklist might require: under 60 characters, honest about the video, no all-caps, and includes the game topic.

## The seven building blocks of a strong prompt

Anthropic, OpenAI, and Google give nearly identical core advice. Combine their guidance into seven building blocks you can reuse for any task:

![Diagram showing the seven building blocks of a clear prompt stacked from Role down to Success criteria](media/prompt-anatomy.svg)

1. **Role:** Tell the model who it is acting as. Even one sentence focuses tone and choices, such as "You are a YouTube packaging editor for gaming channels." OpenAI calls this part **identity**.
2. **Goal and task:** Use a clear action verb and exact quantity, such as "Write 3 title options" instead of "help me with titles."
3. **Context and the reason why:** Explain the background, your audience, and why a rule matters. Anthropic notes that when you explain the reason behind a rule, the model generalizes better. For example, say "Do not use ellipses because this script goes to a text-to-speech engine."
4. **Constraints (limits):** State what the model must do and must not do, such as word counts, tone, or banned phrases.
5. **Format:** Name the exact shape you want, such as a numbered list, bullet points, or JSON.
6. **Examples:** Show a few sample outputs so the model sees your style instead of guessing.
7. **Success criteria:** Tell the model what a passing answer looks like so you can score it fairly.

OpenAI's guide groups a prompt into four broad parts: identity, instructions, examples, and context. In API tools, instructions placed in a **developer message** take priority over normal user messages, much like a function definition governs its arguments.

## Pass the colleague test

Anthropic recommends a simple check called the **colleague test**. Imagine handing your prompt to a coworker who knows nothing about your channel or project.

- If your coworker would ask "Who is this for?" or "How long should this be?", the AI will guess too.
- Add the missing facts until a stranger could do the job without asking follow-up questions.

## Detailed about what you want, concise in wording

Beginners often think a good prompt must be either one short sentence or a giant wall of text. Neither is right.

- Be **detailed** about the goal, audience, constraints, and format.
- Be **concise** in how you phrase each requirement.
- Every sentence in your prompt should do a job: add context, give a reason, set a limit, or show an example. Cut polite filler that adds no information.

Also remember Anthropic's practical note: if an answer is too slow or too expensive, picking a different model often helps more than endlessly rewording the prompt.

## Walk through a real prompt step by step

Here is how to turn "write a YouTube title" into a clear work order in any free chatbot:

1. Write the goal in one line: "Write 3 YouTube title options for my Minecraft build video."
2. Add a role: "You are a YouTube packaging editor for gaming channels."
3. Add context and the reason: "My audience is 13 to 18; titles get cut off on mobile after about 60 characters, so keep them short."
4. Add constraints: "No clickbait lies, no all-caps, and include the word survival."
5. Add the format: "Numbered list. After each title, add one line explaining why it works."
6. Add 2 or 3 examples of titles you like.
7. Write your success checklist in your notes before running: under 60 characters, contains "survival", honest.
8. Run the prompt, score each title against your checklist, and note what worked.

## Try it

Use the Prompt Lab below or open any free AI chatbot.

1. Write a 5-item success checklist in your notes for a video description.
2. Run the vague prompt: `make me a video description`
3. Score the output against your 5-item checklist.
4. Now rebuild the prompt using the seven building blocks (role, goal, context and reason, constraints, format, examples, and success criteria).
5. Run the rebuilt prompt, score it on the same checklist, and note which single addition made the biggest difference.

## Common mistakes

- **Asking for everything in one giant prompt:** Split big jobs into smaller steps instead of cramming ten tasks into one message.
- **Giving rules without reasons:** Saying "keep it short" is weaker than saying "keep it under 60 characters so mobile viewers see the whole title."
- **Skipping the checklist:** Without written success criteria, it is easy to waste time rewriting prompts with no clear target.
- **Writing filler instead of facts:** Long, polite paragraphs do not help as much as three crisp constraints.
