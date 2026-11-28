# ZA-006: Make an agent handoff checkable

Original saved exercise, imported November 18, 2026 Central. Learner execution remains untested.

## Exercise C · Make an agent handoff checkable

**Outcome** · Define and manually simulate a small workflow that catches an unsupported claim before producing a final learning artifact.

**Time and cost** · Estimated 30–45 minutes. $0 in new services using local files or an existing project workspace. A single person can perform each role in sequence for this exercise.

**Prerequisite** · A public source link, a short original research note and a place to save a synthetic practice receipt.

**Why this matters** · A multi-step job needs explicit inputs, outputs, checks and failure handling. Adding agent names alone does not ensure that a result is checked or that a failed task can recover.

1. Define the desired output as a one-page lesson draft with at least one checked source and a visible uncertainty field.
2. Assign four jobs. The researcher supplies evidence. The drafter writes the explanation. The reviewer checks source support and usefulness. The authorized content owner accepts the draft for private use.
3. Define the handoff record. Include task ID, source URL, retrieval date, observation, claim status, output path, revision and next owner.
4. Create a clearly marked synthetic unsupported claim in a disposable practice note. For example, “This workflow guarantees ten sales.” The exercise requires the reviewer to reject that sentence for lack of evidence.
5. Run the jobs manually. The reviewer records the exact rejected claim, reason and requested correction. The drafter replaces it with an accurately scoped statement or removes it.
6. Define the check and stopping rule. Example — the draft has source support, clearly marked uncertainties and one practical exercise. Limit the practice to two revision attempts, then mark unresolved and return to the owner.
7. Record a receipt for both the failed first check and the corrected version. A failure can be a valid run outcome when accurately reported.
8. Simulate resuming from the rejected draft. Confirm which revision and reviewer decision apply. Reuse the saved task record instead of assuming the last chat response is authoritative.

**Expected result** · A workflow description, failed review record, corrected draft and final practice receipt. The procedure can be followed from files alone.

**Checkpoint** · A second reviewer can locate the unsupported sentence and reproduce why it failed. The final receipt names what was actually checked.

**Recovery** · If a reviewer lacks the source, mark the check blocked and hand back the missing requirement. If two actors edit the same draft, identify a revision owner and preserve both versions before reconciling. If the stopping rule is missing, write it before another attempt.

**Five-question check**

1. What does the reviewer need besides a polished draft? The underlying evidence and the acceptance criteria.
2. Does a saved Markdown instruction enforce tool permissions? Enforcement depends on the actual runtime and available tools.
3. What is a stop condition? An observable success or failure boundary that ends the attempt or returns it to an owner.
4. What should a receipt record after failure? The actual failure, evidence, revision and next action.
5. Why separate the initial builder from independent production review? A different reviewer can check assumptions and reproduce behavior that the builder may have missed. This manual exercise does not satisfy an independent engineering review by itself.

**Completion** · The unsupported claim is caught, the corrected draft meets the written criteria, and a fresh reader can follow the handoff history.

**Research connection** · Explicit workflow paths, before-and-after proof and bounded feedback. [Work graphs](https://www.youtube.com/watch?v=JWhICz1QR8M&t=457s) · [Proof of a change](https://www.youtube.com/watch?v=_LCeJZFIsd4&t=888s) · [Evaluation loops](https://www.youtube.com/watch?v=5p_BBdfvzgQ&t=431s)
