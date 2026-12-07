# Give context, examples, and structure

Once you know the seven basic parts of a prompt, the next jump in quality comes from how you arrange your material. Good structure stops the model from confusing your rules with your pasted text, and good examples show your exact style in seconds.

## Show 3 to 5 varied examples

Giving sample inputs and outputs is called **few-shot prompting**. Both Anthropic and Google call examples one of the most reliable ways to control tone, format, and structure.

- Anthropic recommends **3 to 5 examples** wrapped in `<examples>` and `<example>` tags.
- Make your examples **varied** so they cover different edge cases. If you give only one example, the model may copy its exact wording too closely.
- Keep the structure, tags, and separators identical across every example.
- Google notes that adding too many examples can cause the model to overfit and become rigid, so stop once 3 to 5 solid samples cover your pattern.

## Put long text above your question

When you paste a long stream transcript, research doc, or several notes (roughly 20,000 tokens or more), placement matters.

![Diagram showing long documents wrapped in document tags at the top of the prompt with the question at the bottom](media/long-context-layout.svg)

1. Put the long source material at the **top** of your prompt.
2. Wrap each document in `<document>` tags with `<source>` and `<document_content>` subtags so the model knows where one file ends and the next begins.
3. Put your question and instructions at the **end**, after the documents.

In Anthropic's tests, placing the query at the end of long multi-document prompts improved response quality by **up to 30%**. OpenAI also notes a caching tip for API users: keep reusable instructions before changing inputs when you want prompt caching to work.

## Separate parts with XML-style tags

When instructions, background notes, examples, and pasted drafts sit in one plain block of text, models can mix them up. Use **XML-style tags** and Markdown headers to build clean walls between sections.

![Diagram showing a prompt split into four labeled XML blocks: instructions, context, examples, and input](media/xml-prompt-blocks.svg)

```text
<instructions>
Write 3 Discord recap bullets from the transcript. Keep each bullet under 20 words.
</instructions>

<examples>
<example>00:14:20 - Beat the swamp boss with zero armor on the third try.</example>
<example>01:02:10 - Built a wooden watchtower while chat voted on the roof shape.</example>
<example>01:45:05 - Announced Friday 8pm CT co-op stream with PixelPanda.</example>
</examples>

<input>
[Paste your transcript or notes here]
</input>
```

Keep tag names consistent, and nest tags when content has a hierarchy (such as `<example>` inside `<examples>`).

## Ask directly and skip shouting words

Modern AI models follow instructions closely, so your wording controls whether they act or only advise.

- **Say what you want done:** If you ask "Can you suggest some changes to this intro?", the model may only list suggestions. If you want the rewrite done, say "Rewrite this intro to be under 40 words."
- **Avoid shouting words:** Anthropic advises dropping aggressive wording like `CRITICAL: YOU MUST` because newer models can over-react to it. Calm, clear rules work better.
- **Chain big tasks:** Google recommends splitting complex work into chained prompts (step 1: pull highlights from transcript; step 2: turn highlights into a recap post) instead of one overloaded prompt.

## Know which formatting tricks are vendor-specific

Not every formatting trick works the same way across every AI provider:

- **Google Gemini** still supports **response prefixes**, where you start the output with a partial pattern (like the first line of an outline or an opening JSON brace `{`) so the model continues in that shape.
- **Anthropic Claude** dropped assistant prefilling from **Claude 4.6 models onward**; attempting to prefill returns an error. Instead, Anthropic recommends direct instructions ("respond without preamble"), putting output inside XML tags, or using structured outputs for JSON.
- **OpenAI** notes that reasoning models handle high-level goals well, while standard GPT models often need more explicit step-by-step instructions.

Because these details differ by vendor, treat "start-the-answer" tricks as tool-specific rather than universal rules.

## Try it

Use the Prompt Lab below or open any free AI chatbot.

1. Pick a short stream transcript, video notes, or paragraph you wrote (at least 10 lines long).
2. Paste it at the **top** of your prompt inside `<document>` tags.
3. Add an `<examples>` block with 3 varied sample outputs in the exact format you want.
4. Put your direct task at the **bottom** inside `<instructions>` tags (for example: "Write 3 Discord recap bullets from the document above").
5. Run the prompt and check whether the model followed your format without mixing up your instructions and source text.

## Common mistakes

- **Using only one example:** The model often mirrors that single example too closely instead of learning the general rule.
- **Putting the question above a long transcript:** On long inputs, burying the question at the top weakens answer quality compared to placing it at the end.
- **Using "suggest" when you want an edit:** Asking for suggestions gets advice; asking to "change" or "rewrite" gets the work done.
- **Assuming prefill works everywhere:** Prefilling the assistant's reply fails on newer Claude models even though prefixes are still recommended for Gemini.
