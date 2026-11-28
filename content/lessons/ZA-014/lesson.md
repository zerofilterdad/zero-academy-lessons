# ZA-014: Check that a test detects a deliberate defect

Original reviewed teaching, November 18, 2026. Windows/learner execution remains untested.

A passing suite is more useful when you know it catches a relevant failure. In a disposable lab, replace one rule with a known defective version, observe a failing test, then restore the correct version.

A mutation is a controlled change intended to violate a rule. A failing test kills that mutation for the exercised case. A surviving mutation needs investigation: it may expose a gap, be equivalent for all relevant inputs, or lie outside exercised code. It is not a proof of universal correctness or independent production review.

## 1. Copy the self-contained lab

In the Academy, open Downloads and get Zero_Academy_Practice_Files.zip. Extract it. Use academy/labs/review-quality/mutation_lab.py as read-only input in a fresh disposable workspace. Do not edit a running app or production branch.

Expected: An isolated lab location.

Checkpoint: No customer, publishing or paid-service connection is involved.

Recovery: Stop if the selected directory is a live project.

## 2. State the rule and counterexample

The lab compares two strings by their full content. The mutant compares only length. Predict the outcome for ab versus cd before running it.

Expected: A written same-length/different-content counterexample.

Checkpoint: Your expected result distinguishes content from length.

Recovery: Choose a different same-length pair if the distinction is unclear.

## 3. Run the correct implementation

Run the helper with --mode good. It runs named standard-library unittest cases.

Expected: A passing suite and exit code zero.

Checkpoint: Record the actual test names and process result.

Recovery: An environment error is not a rule check; resolve it before interpreting the result.

```
python PATH_TO_PRACTICE_FILES\academy\labs\review-quality\mutation_lab.py --mode good
```

## 4. Run the deliberately defective implementation

Run --mode mutant in the same isolated lab. A nonzero exit is the expected failure signal; preserve the assertion report.

Expected: The same-length/different-content test fails.

Checkpoint: The failure corresponds to the intended rule, not a missing import or syntax error.

Recovery: If it passes, inspect the test inputs and implementation rather than claiming the rule is protected.

```
python PATH_TO_PRACTICE_FILES\academy\labs\review-quality\mutation_lab.py --mode mutant
```

## 5. Return to the correct implementation

Run --mode good again; the helper selects the correct behavior without modifying the source file.

Expected: Passing tests return.

Checkpoint: No original file or production data was changed.

Recovery: Retain the prior failure evidence instead of deleting it.

```
python PATH_TO_PRACTICE_FILES\academy\labs\review-quality\mutation_lab.py --mode good
```

## 6. Investigate a surviving mutation conceptually

Write why a mutation that changes whitespace handling might survive tests using only plain strings. Identify a missing case or an equivalence argument.

Expected: A reasoned investigation plan.

Checkpoint: Do not automatically classify every survivor as a broken test.

Recovery: Define intended behavior before adding an assertion.

## 7. Build a scoped evidence matrix

Record each requirement as observed pass, simulated pass, partial, not tested or design claim. Link actual output for every observed pass.

Expected: A truthful evidence matrix.

Checkpoint: A design claim is not labeled PASS by construction or counted as runtime validation.

Recovery: Downgrade unsupported rows and name the missing check.

## 8. Save the lab receipt

Retain predictions, good/mutant/good results, environment, counterexample and next test idea.

Expected: A reproducible controlled-defect demonstration.

Checkpoint: No prior source claim of 130 tests, Windows behavior or live providers is imported as your result.

Recovery: Mark limitations and repeat only the missing scoped check.

## Glossary

- Test: An executable check with a specified expected observation.
- Assertion: A condition a test requires to hold.
- Mutation: A deliberate implementation change used to evaluate a test.
- Killed mutation: A mutant detected by a failing test under the stated setup.
- Surviving mutation: A changed implementation not detected by that run.
- Equivalent mutation: A syntactic change without a meaningful behavior change in scope.
- Fixture: A controlled setup/input for repeatable tests.
- Rollback: Restoring the known good lab state and confirming its behavior.

## Knowledge check

1. The mutant exits nonzero on the intended assertion. What does that establish?

That test detected this deliberate defect in this setup Controlled failure is scoped evidence about the check, not a general correctness certificate.

2. What should happen after the mutant trial?

Restore/select the correct implementation and rerun Recovery and a final passing baseline are part of a complete controlled-defect exercise.

3. A mutation survives. What is the next step?

Investigate gaps, equivalence and exercised scope Different reasons can produce a survivor; the result requires analysis rather than an automatic verdict.

4. Where should this experiment run?

A disposable isolated lab or appropriate throwaway checkout Deliberate defects belong in controlled environments without live side effects.

5. How should an unexecuted design invariant appear in the evidence matrix?

Design claim, with its validation gap Design reasoning is useful, but must not be presented as an observation of runtime behavior.

## Sources

- https://docs.python.org/3/library/unittest.html
