# ZA-010: Use build vocabulary without misleading shortcuts

Original reviewed teaching, November 18, 2026. Windows/learner execution remains untested.

Recognize common build terms, then explain what each means in a real task. A plain definition should help you ask a better question without promising more than the technology does.

OAuth delegates authorization; authentication can be supplied by a related protocol. A Git branch is a movable reference to a commit, not a separate full copy or an automatic safety boundary. Dry-run behavior depends on what the implementation actually suppresses.

## 1. Prepare a non-sensitive vocabulary note

Create a disposable note. Use a synthetic build conversation; do not copy a private chat into a shared folder.

Expected: A fresh note containing only synthetic work.

Checkpoint: The note has no credentials or personal identifiers.

Recovery: Replace sensitive input with invented examples.

## 2. Sort connection terms

Group API, endpoint, JSON, MCP, connector, SDK, webhook, credential and OAuth. Write one use for each.

Expected: Nine concise uses.

Checkpoint: OAuth describes approved access rather than a secret-password exchange.

Recovery: Read the definitions again and mark unknowns instead of inventing capabilities.

## 3. Sort application terms

Group frontend, backend, database and HTML/CSS/JavaScript. Describe how a synthetic form reaches storage.

Expected: A short component map.

Checkpoint: You distinguish user-visible confirmation from actual persistence.

Recovery: Draw the input, request, saved record and readback separately.

## 4. Sort change terms

Explain repository, branch, commit, pull request and deployment using one imaginary change.

Expected: A five-part change description.

Checkpoint: You do not assume a branch guarantees safety or a PR implies approval.

Recovery: Use the official Git reference and retain the scope of the example.

## 5. Identify a dry-run claim

Write a synthetic tool description claiming dry run. List the exact operations suppressed and possible logs/network reads that still occur.

Expected: An explicit effects checklist.

Checkpoint: Unknown effects remain unknown.

Recovery: Do not run an actual external tool simply to prove its dry-run promise.

## 6. Create two synthetic local files

On Windows create original.txt and changed.txt in a fresh lab. Write one different character in changed.txt. Save both before hashing.

Expected: Two saved files with known different content.

Checkpoint: The original is unchanged.

Recovery: Use fresh filenames and avoid production folders.

## 7. Compare the final bytes

Run the PowerShell commands below only after all edits. Record the returned hashes in a separate note.

Expected: Two 64-character hexadecimal digests, expected to differ.

Checkpoint: Compare the actual file paths and saved contents.

Recovery: If the hashes match, check whether both paths identify the same file or an edit was not saved.

```
Get-FileHash -Algorithm SHA256 -LiteralPath .\original.txt
Get-FileHash -Algorithm SHA256 -LiteralPath .\changed.txt
```

## 8. Explain the limits

Explain OAuth versus a token, a branch versus a copy and hash equality versus requested corrections.

Expected: Three accurate explanations and a saved note.

Checkpoint: A reader can identify what the examples do not prove.

Recovery: Revise only the misunderstood term and ask a fresh example.

## Glossary

- API: An interface through which software requests data or actions.
- Endpoint: A particular API operation/address, commonly including method and path.
- JSON: A structured text format; it is one possible API representation.
- MCP: Model Context Protocol: a protocol for clients and servers exposing tools, resources or prompts.
- Connector: An integration whose reachable operations depend on scopes, account rights and runtime support.
- SDK: Libraries and tools for developing against a platform or interface.
- Webhook: An event notification delivered to a configured receiver.
- API key / access token: A credential granting a defined scope of access; protect it as a secret.
- OAuth: An authorization framework for delegated access; not by itself a complete sign-in protocol.
- Frontend: The interface and client behavior a user interacts with.
- Backend: Server-side application behavior; it may talk to storage or other services.
- Database: An organized persistent data store; SQLite commonly uses a database file.
- HTML / CSS / JavaScript: Web structure, presentation and programming behavior.
- Repository: Version-controlled project history; unsaved/untracked work is not necessarily recorded.
- Branch: A movable reference to a commit; isolation still depends on the actual checkout and workflow.
- Commit: A version-control snapshot with metadata and parent history.
- Pull request: A proposed change/merge and its review conversation; not deployment approval by itself.
- Deploy: Deliver an application to an execution environment, including private/local environments.
- Localhost: A host name usually resolving to the current machine; not an authentication boundary.
- Dry run: A mode intended to suppress specified effects; inspect its implementation and residual effects.
- Rate limit: A restriction on operations over a defined interval.
- SHA-256 hash: A content digest useful for comparing bytes; it is neither encryption nor proof of correctness.

## Knowledge check

1. What does OAuth primarily specify?

Delegated authorization OAuth controls delegated access. A sign-in experience requires the appropriate additional identity mechanisms.

2. What is a Git branch?

A movable reference to a commit A branch names a line of history. Actual safety depends on how the repository and execution environment are used.

3. What does an equal SHA-256 digest support in a file comparison?

The compared bytes match with extremely strong practical confidence A digest checks content identity in practice; a reviewer must still inspect whether the intended correction exists.

4. What should you ask about a dry-run mode?

Which effects it suppresses and which still occur A label does not establish behavior. Inspect the documented and tested effect boundary.

5. Which statement about a connector is sound?

Its access depends on granted scopes, account rights and supported tools Permission and runtime boundaries matter independently of the connected account name.

## Sources

- https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell
- https://www.rfc-editor.org/rfc/rfc6749
- https://docs.python.org/3/library/hashlib.html
