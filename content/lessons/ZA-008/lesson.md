# ZA-008: Count accepted videos and protect their approvals

Original saved exercise, imported November 18, 2026 Central. Learner execution remains untested.

## B · Count accepted videos and protect their approvals

**Goal** · Define content-job states and calculate cost using accepted output rather than platform-copy counts.

**Estimated time** · 30 minutes.

**Prerequisites** · A spreadsheet or Markdown table and a synthetic content example. No media API is needed.

1. Create fields for job ID, source, script revision, render revision, state, reviewer, approval revision, actual cost, destination and publish receipt.
2. Give one fake job a source and a script. Mark its state Draft. Create a hypothetical rendered revision and move it to Needs review.
3. Record a review against that exact script and render revision. If approved, store the reviewer, time and approved revision. A schedule entry must reference those same revisions.
4. Change the script. Treat the changed content as a new revision and return it to Needs review. An old approval cannot establish that someone reviewed the changed words.
5. Simulate a renderer failure. Record the failed attempt and its hypothetical billable cost separately from the successful attempt. Do not change a failed state to successful because a retry was queued.
6. Calculate this fake month. There are 30 accepted videos, six extra paid failed attempts, a hypothetical $3 per attempt, and $122 in fixed monthly services. Cost is 36 × $3 + $122 = $230. Cost per accepted video is about $7.67.
7. If each accepted video is copied to six destinations, there are 180 platform copies. Record them separately. They do not turn 30 original videos into 180 independently generated videos.
8. Add one publishing error on one destination. The asset can be approved while a particular destination has Failed delivery. Keep a retry tied to the same destination job to prevent accidental duplicate publishing.

**Expected result** · A traceable draft-to-review-to-schedule model and a cost ledger that includes failed paid attempts.

**Recovery** · If you cannot tell what was approved, block scheduling and identify the revision. If costs are unknown, record Unknown instead of zero. If one destination fails, retain the successful receipts and investigate the failed destination.

**Five-question check**

1. What changes when a script is edited after approval? The content revision and its review status.
2. Why count failed paid attempts? They contribute to the cost of producing accepted output.
3. How many original videos were created in the example? Thirty accepted videos, with additional failed attempts recorded separately.
4. What is the monthly hypothetical cost? $230 from 36 attempts and $122 fixed services.
5. Why retain per-destination receipts? One asset can have different delivery outcomes, and retries need to target the actual failure.

**Completion** · A reviewer can identify the approved revision, distinguish generation from distribution, and reproduce the cost calculation. This is a proposed exercise, with no real publishing or paid generation.

**References** · [Content-processing caption passage](https://www.youtube.com/watch?v=QHFrRAKgulE&t=444s) · [Approval passage](https://www.youtube.com/watch?v=QHFrRAKgulE&t=750s)

