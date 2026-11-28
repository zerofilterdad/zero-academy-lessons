# ZA-013: Check a static website change without false confidence

Original reviewed teaching, November 18, 2026. Windows/learner execution remains untested.

Review a disposable static page at two viewport sizes, inspect actual requests and check local links. A small link checker is useful only when its coverage limits are clear.

Serve only an isolated synthetic static folder on loopback. The bundled helper uses HTMLParser over nested HTML files and resolves page-relative and root-relative href/src paths. It excludes query/fragment components and rejects resolved paths outside the root. It does not validate JavaScript routes, CSS dependencies, remote targets, anchor existence, layout or srcset.

## 1. Prepare an isolated static folder

Copy an owned page and synthetic assets into a fresh lab without credentials, repositories, private records or symlinks. In the Academy, open Downloads and get Zero_Academy_Practice_Files.zip. Extract it. Locate static_linkcheck.py under academy/labs/review-quality.

Expected: A disposable static fixture.

Checkpoint: Only intended public-safe files are in the served tree.

Recovery: Do not preview a home directory or a production data folder.

## 2. Serve on loopback explicitly

In that lab folder start the command below. This standard-library server is for local static inspection only, not authentication, protected POST endpoints or production use.

Expected: A local preview at http://127.0.0.1:8123/.

Checkpoint: The bind is explicitly 127.0.0.1 and the selected directory is correct.

Recovery: If the port is occupied choose another and record it; do not stop an unrelated service.

```
python -m http.server 8123 --bind 127.0.0.1
```

## 3. Inspect a narrow viewport

Open the owned lab page, Developer Tools and device emulation. Use width 390 as one sample, then inspect overflow and actual content.

Expected: A saved observation for one narrow width.

Checkpoint: A desktop-emulated width is not claimed to be a real phone.

Recovery: Record overflow and the affected element instead of hiding it without investigation.

```
document.documentElement.scrollWidth > window.innerWidth
```

## 4. Inspect a wider viewport and errors

Use width 1280 as a second sample. Check Console and Network on each changed page; distinguish relevant new errors from unrelated environment noise.

Expected: A viewport/environment record and request/error list.

Checkpoint: The same interaction works in both sampled layouts.

Recovery: Retain the failing request, status and reproduction steps before changing code.

## 5. Run the bounded static checker

Run the helper against the disposable root using its actual path. It reads files locally and does not fetch URLs. Inspect every finding.

Expected: A report of missing or escaping local targets, or no findings within its limited scope.

Checkpoint: Nested and page-relative paths are interpreted correctly.

Recovery: A flagged application route may be outside a static-file checker; do not invent a file to silence it.

```
python PATH_TO_PRACTICE_FILES\academy\labs\review-quality\static_linkcheck.py PATH_TO_DISPOSABLE_SITE
```

## 6. Check content and cache assumptions

Compare prices, buy links and claims against approved records. For assets intentionally cached immutably, use the project documented versioned/content-hashed URL process.

Expected: An attributed content check and scoped cache decision.

Checkpoint: No universal cache rule or guessed product price is introduced.

Recovery: Mark unapproved content pending rather than publishing placeholders as facts.

## 7. Prove one failure and repair

Change a copied href to a deliberately missing local file. Confirm the helper reports it, then repair it and rerun. Preserve both results.

Expected: Before/after evidence for the checker and the page.

Checkpoint: The broken fixture fails and the repaired fixture clears that finding.

Recovery: If the checker misses it, inspect the parser scope before accepting a clean report.

## 8. Save the exact tested scope

Record served root, browser, widths, pages, interaction, request results, helper output and remaining gaps. Stop the server when done.

Expected: A reviewer-ready QA receipt.

Checkpoint: No hosted site, real phone or external link validation is claimed unless actually performed.

Recovery: Keep release pending when required acceptance remains untested.

## Glossary

- Viewport: The browser layout area used for a particular check.
- Loopback bind: Listening on the current machine rather than every network interface.
- Document root: The disposable directory served by the static preview.
- Relative URL: A reference resolved against the containing page.
- Root-relative URL: A path beginning at the served document root.
- Static link check: File/reference validation without executing application routing.
- Console: Browser reporting of script messages and errors.
- Test scope: The exact pages, environments and behavior actually checked.

## Knowledge check

1. Why add --bind 127.0.0.1?

The default static server binds all interfaces Explicit loopback binding limits the listening interface; it does not provide a complete security design.

2. What does a clean static href/src report prove?

Only that its specified local-reference checks found no issue The helper is deliberately bounded and cannot replace runtime, layout or external-service checks.

3. How is ../assets/a.png resolved from pages/demo.html?

Relative to the containing pages directory URL references in a nested document must use that document as the base, not the checker working directory.

4. What does a 390-pixel desktop preview establish?

One emulated viewport result Viewport testing is useful but has a different scope from a real-device run.

5. How do you check that the checker can detect a defect?

Use a known missing fixture, observe failure, repair and rerun A controlled failing input helps establish the behavior of the check itself.

## Sources

- https://docs.python.org/3/library/http.server.html
