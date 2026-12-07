# Grow on X

X changed both its recommendation engine and its creator payout program in 2026. Many viral tips online still quote old 2023 algorithm charts that no longer match how X works. In this lesson, you will learn how X's Grok-based ranker evaluates posts, why old weight claims are outdated, how the Original Content Rewards Program works as of December 2026, and how to test post formats for free.

## How X ranks posts with Grok

X first open-sourced its recommendation code in **March 2023** with explicit hand-tuned action weights. In **2025 to 2026**, X replaced those hand-tuned heuristics with a Grok-based transformer ranker called **Phoenix**. Part of the code is public on GitHub at `xai-org/x-algorithm`, though the trained model weights and training data are not released.

Based on public summaries of the repository and industry coverage:

- **Recent history:** Phoenix looks at roughly the last **128 posts** a user engaged with to understand their interests.
- **Probability predictions:** For each candidate post (from accounts you follow and accounts you do not follow), Phoenix predicts the probability that you will like, reply, repost, or spend **dwell time** reading it.
- **Following feed:** Industry reporting notes that X ended the chronological Following feed on **November 30, 2025**, applying Grok ranking there as well.

![Flowchart of X's Grok Phoenix ranking pipeline from candidate posts to predicted probabilities and weighted score to the For You feed](media/x-phoenix-ranking-flow.svg)

## Why old weight claims are outdated

You will still see social media posts claiming that "a reply equals 75x or 150x a like on X." **Those numbers are outdated.** They came from X's March 2023 code release.

In the 2026 Grok ranker, weights multiply **predicted probabilities**, not raw action counts. That means a post does not win by collecting hollow engagement-bait replies. Instead, write clear, original posts that make real readers pause to read (dwell time) and genuinely reply.

## Original Content Rewards Program as of December 2026

X replaced its older payout system in 2026:

- **Creator Revenue Sharing** stopped accepting new enrollments on **August 7, 2026**, and closed on **September 7, 2026**. (The old program required X Premium or Verified Organizations plus 5 million organic impressions in 3 months.)
- The **Original Content Rewards Program** replaced it, with applications opening on **September 8, 2026** for existing members.

Official X Help snippets confirm these core rules as of December 2026:

- Payouts are based on **unique impressions from Premium users on the Home Timeline feed**.
- Content must be **original**, and meeting the requirements does not guarantee admission.
- Baseline rules for all X monetization require being **age 18 or older**, living in a **supported country**, and following X's **Creator Monetization Standards**.
- You can check your status at **Profile > Creator Studio > Original Content Rewards**.

## Unconfirmed payout thresholds and realistic expectations

Because X's full Original Content Rewards help page could not be read directly during our research pass, the specific numbers below come from **unconfirmed press reports** (TechCrunch, Digital Trends, and The Next Web) as of December 2026. Confirm them inside **Creator Studio > Original Content Rewards** before making any spending decision:

- An active **X Premium** subscription.
- At least **500 verified followers**.
- **500,000 Home Timeline impressions from verified users** in the past 90 days.
- Repeat impressions from the same account and paid or promoted impressions are reported as excluded from payouts.

Because payouts depend on Premium-user impressions and strict originality rules, direct payouts are a long shot for small creators. Treat X as a **free community and discovery channel**—share short clips, quick lessons, and real conversations—rather than paying for Premium expecting quick money. Also check the X app directly for current character and video length limits, as those vary by tier.

## Try it: run a 48-hour post format test

Test what actually gets replies from your audience using free posts.

1. Write **3 original posts** in your niche over two or three days: one genuine question, one short actionable tip, and one post with a link.
2. Wait **48 hours** after each post goes live.
3. Open post analytics for all three posts and compare their impressions and replies.
4. Check **Profile > Creator Studio > Original Content Rewards** so you know where the live rules sit inside the app.

You should finish with real data on which format starts the best conversations in your niche.

## Common mistakes

- **Quoting 2023 weight numbers as current fact:** X's 2026 Phoenix ranker uses Grok to weight predicted probabilities, not 2023 multipliers.
- **Reposting other creators' videos:** The Original Content Rewards Program requires original content.
- **Buying X Premium expecting guaranteed payouts:** Meeting thresholds does not guarantee admission, and payouts depend on unique Home Timeline impressions from Premium users.
- **Treating press reports as official policy:** Always verify current payout thresholds directly inside Creator Studio.
