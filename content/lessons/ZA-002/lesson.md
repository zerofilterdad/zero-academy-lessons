# ZA-002: Inspect a workflow JSON file without activating it

Original Zero Academy lesson | Version 1.0 | Last verified 2026-11-17

Course: ZA-FOUNDATIONS | Difficulty: Beginner | Estimated time: 45 minutes | Device: Windows computer

Evidence status: DOCUMENTED. The original scanner passed six synthetic tests in the research environment. This lesson’s Windows execution is not claimed observed. No real community workflow was imported or executed.

## What you will accomplish

- Run a local static checker on two harmless synthetic fixtures.
- Interpret exit codes 0, 1 and 2 without calling them security certificates.
- Document what must be manually reviewed before a later sandbox import.

## Plain-English explanation

A workflow JSON file describes an automation. Importing or activating it can give software the ability to call websites, run commands or use account connections. Here you will read a file with an original local checker before any import. The finished result is a report of capabilities needing human review. This checker does not certify that a workflow is safe.

## Technical explanation

JSON stores arrays, objects and primitive values. The checker parses a single workflow-shaped object, validates limited structure and inspects node types and strings. It rejects malformed JSON, duplicate keys, unsupported input shape and files above 10 MiB. It neither evaluates expressions nor executes code, resolves the graph, validates n8n’s complete schema, imports a workflow or makes a network request. Its redacted output intentionally omits full destination paths and credential identifiers; manual inspection of the original remains necessary.

## Requirements and cost

Prerequisites: ZA-001.

Software: Windows File Explorer; PowerShell or Windows Terminal; Python 3.10+; the lab_tools folder from Zero_Academy_Practice_Files.zip.

Supported systems: Windows 10/11, supported 64-bit Python.

No paid account, API key, n8n, Docker or third-party Python dependency. Existing hardware and setup internet are still resources.

## Terms you need

- **JSON**: A plain-text format for structured data such as a list of nodes.
- **Node**: One described operation in an automation.
- **Static analysis**: Reading a file without running its described operations.
- **Terminal**: A window that runs commands typed at its prompt.
- **PowerShell**: The Windows command shell used in this lesson.
- **Exit code**: A numeric result returned by a command: its meaning depends on the program.
- **Credential reference**: A pointer to a stored account connection; not necessarily the secret itself.
- **Webhook**: An address that another system can call to start or notify a workflow.
- **Fixture**: A deliberately constructed sample input used by a test.
- **Sandbox**: An isolated test environment, separately approved and configured.

## Visual walkthrough

![Sequential lesson workflow](../../assets/diagrams/ZA-002.svg)

This original schematic shows the flow. It is not a screenshot of a tested installation.

## Guided implementation

### 1. Extract and locate the practice files

In the Academy, open Downloads and get Zero_Academy_Practice_Files.zip. If you do not see Downloads, install the newest version of the program first. In File Explorer right-click it, choose Extract All, then Extract. Open the extracted folder containing lab_tools. Enable View > Show > File name extensions so candidate.json.txt is not mistaken for JSON. Do not run a downloaded template author’s scripts, installer or Docker file.

Expected result: The original checker, tests and two fixture JSON files are visible under lab_tools.

Checkpoint: You can see check_workflow.py, test_check_workflow.py and fixtures.

Recovery: If the folder is nested, open the inner folder before continuing.

### 2. Open a terminal in that folder

Click the File Explorer address bar, type powershell and press Enter. A window opens with a prompt beginning PS and the folder path. Type the command below and press Enter. If python is unavailable, try py --version. If py works, use py in place of python for this lesson.

```powershell
python --version
```

Expected result: Python 3.x.y, version 3.10 or newer.

Checkpoint: The command runs in PowerShell, not at a Python >>> prompt.

Recovery: If >>> appears, type exit() then press Enter. If no interpreter exists, use the next step.

### 3. Install Python only if needed

Open https://www.python.org/downloads/. Select the Windows Python install manager offered there, or the Microsoft Store route linked by Python’s Windows documentation. Open its downloaded MSIX and choose Install. Close and reopen PowerShell in the extracted folder and repeat the version command. Do not uninstall working project runtimes or change global PATH to force this lesson.

Expected result: A supported Python interpreter can print its version.

Checkpoint: Record the actual version in lesson notes.

Recovery: If the manager or existing launcher conflicts, consult the official Windows guide. Do not download a random executable from a search ad.

### 4. Confirm the file path

Run the command below. Keep quotation marks around the path. No administrator terminal, API key, environment variable or n8n account is required.

```powershell
Get-Item ".\lab_tools\check_workflow.py"
```

Expected result: A file listing for check_workflow.py.

Checkpoint: The listed file is inside your extracted practice folder.

Recovery: If the path is missing, return to File Explorer, locate lab_tools, and reopen PowerShell from its parent.

### 5. Run the no-marker fixture

Run the first line below, then run $LASTEXITCODE immediately. A later command can replace that code. This synthetic fixture is data for this checker only, not a certified importable n8n workflow.

```powershell
python ".\lab_tools\check_workflow.py" ".\lab_tools\fixtures\benign_synthetic.json"
$LASTEXITCODE
```

Expected result: Two node types, empty structural-error and flag arrays, RESULT: NO_FLAGS_DETECTED (not proof of safety), followed by 0.

Checkpoint: Record the actual output and code. Do not translate zero into safe.

Recovery: An input error requires checking the path and extracted fixture. Do not alter the checker to manufacture the expected result.

### 6. Run the review-marker fixture

Run the next two lines. The fixture contains harmless example markers for HTTP, credentials, code, command, trigger, non-core node and dynamic expression capabilities. The checker does not visit its example.invalid URL.

```powershell
python ".\lab_tools\check_workflow.py" ".\lab_tools\fixtures\review_synthetic.json"
$LASTEXITCODE
```

Expected result: RESULT: REVIEW_REQUIRED and exit code 1. Flags include HTTP_CAPABILITY, HTTP_URL, CREDENTIAL_REFERENCE, CODE_NODE, COMMAND_CAPABILITY, TRIGGER_ENDPOINT, NONCORE_NODE and DYNAMIC_EXPRESSION. The printed example URL has a redacted path and no query token.

Checkpoint: The query value, credential ID and embedded command text are not shown in the report.

Recovery: Exit code 1 is expected here. If private values appear or a test fails, stop and request a code review before using reports for real intake.

### 7. Run the regression tests

Enter the command below. These six tests check scanner behavior, invalid inputs, redaction and non-mutation. They do not establish Windows compatibility until you run them there, and do not validate real workflow behavior.

```powershell
python -m unittest discover -s ".\lab_tools" -p "test_check_workflow.py" -v
```

Expected result: Six tests complete with OK.

Checkpoint: Save date, Python version and the actual test result in notes.

Recovery: If a test fails, keep the error text and ask the engineer to investigate. Do not send an actual private workflow, token or account data with the error.

### 8. Inspect the original fixture as text

Open Notepad from Start. Choose File > Open, change the file selector to All files, and open lab_tools/fixtures/review_synthetic.json. Locate the nodes array. Index zero means the first array item. Compare node order and type to the checker report. Do not click embedded destinations or run code.

Expected result: You can locate the described markers in their original data context.

Checkpoint: You can explain why the checker report omits the full path and why the local original still needs review.

Recovery: If formatting is dense, use Notepad search for nodes and type. Avoid uploading an unreviewed private file to an online formatter.

### 9. Make a review decision

In lesson notes record fixture source, actual results, scanner limitations and decision. For a future real candidate use reject, needs clarification, or eligible for separate sandbox review. A future candidate must have its author, original URL, date, license and data flows recorded first. Do not import or activate a real template in this exercise.

Expected result: A short report showing what the scanner found and what humans must still inspect.

Checkpoint: You distinguish 0: no implemented markers, 1: review flags, 2: invalid input or structure.

Recovery: If a source or license is missing, choose needs clarification and leave execution blocked.

### 10. Connect the skill to a streaming tool safely

Describe a draft-only caption preparation workflow on paper: approved clip metadata in, candidate captions out, human approval before publication. List every external destination and account permission it would need. This is a design exercise; do not connect a publishing account.

Expected result: A small proposed automation with a source record and permission checklist.

Checkpoint: Nothing was activated, published, installed into n8n or connected to a real credential.

Recovery: If a tutorial uses its author’s webhook, replace it only in a later reviewed sandbox design; never call it merely to see what happens.

## Common mistakes

- **Reading the checker’s zero exit code as approval**: Zero means only that implemented markers did not match. Unknown node behavior and expressions can be missed.
- **Running fixture node code**: Fixtures are read as JSON. No node code or embedded command should execute.
- **Pasting a private workflow into a formatter**: Use an approved local editor and keep private data inside the authorized environment.
- **Treating a familiar service domain as authorization**: Identify exact operation, scope, recipient and data flow, not just the hostname.
- **Assuming root repository license covers collected items**: Trace the selected file’s provenance and applicable restrictions separately.

## Troubleshooting

- **python is not recognized**. Check: Does py --version work? Is installation complete? Recovery: Use the official Python Windows guide and reopen the terminal.
- **can’t open file**. Check: Does Get-Item find the checker and fixture? Recovery: Open PowerShell in the extracted parent folder and quote paths.
- **INVALID_INPUT**. Check: Is the file UTF-8 JSON, below 10 MiB, with no duplicate keys? Recovery: Inspect locally or obtain a fresh single-workflow export. Do not import it.
- **INVALID_STRUCTURE**. Check: Is the input a supported single-workflow object, rather than a bundle or array? Recovery: Request an individual export; do not modify the source solely to silence the check.
- **Many flags**. Check: Which capabilities require review? Recovery: Review each flag. A marker is neither proof of malware nor permission to execute.
- **Tests fail**. Check: Which actual test and environment failed? Recovery: Stop use for real intake, retain the failure, and request independent engineering review.

## Practice assignment

Run both synthetic fixtures and all six tests. Write a three-column record: command, actual outcome, what the outcome does not prove. Add one example of a data destination or expression the scanner cannot fully validate.

## Practical challenge

Without importing anything, draft an intake checklist for an automation that turns clip metadata into captions. Include source, license, node capabilities, data destinations, credential scope, triggers, test plan, rollback and a separate human approval before later publishing.

## Real-world applications

- Streaming tools: inspect a potential caption-preparation workflow before any provider connection.
- Publishing: keep evidence and approval separate from automation execution.
- Research notes: preserve candidate source, review result and unresolved questions.

## Five-question knowledge check

1. The checker returns exit code 0. What does it mean?

   A. The workflow is safe
   B. Its limited checks found no markers
   C. n8n imported it successfully
   D. Its license allows commercial resale

2. Why run the review fixture?

   A. To execute its command node
   B. To connect its example credentials
   C. To confirm expected markers and redaction behavior
   D. To test a live webhook

3. Which action belongs before a real workflow import?

   A. Connect production accounts
   B. Inspect source, license, nodes, destinations and permissions
   C. Activate all triggers
   D. Publish a test post

4. A credential reference appears. What does this prove?

   A. A password was definitely leaked
   B. The workflow needs review of a connection reference and scope
   C. The workflow is harmless
   D. The scanner connected the account

5. What should you do when a checker regression test fails?

   A. Ignore it because the JSON looks normal
   B. Edit the expected result until it passes
   C. Stop real intake decisions and request review with the failure evidence
   D. Upload all private files to a public forum

## Answer explanations

1. **B**. Zero is a scanner result. It does not prove behavior, credentials, licensing or successful import.

2. **C**. The fixture is harmless data consumed by a static checker, not an automation to activate.

3. **B**. Reading and scoping come first. A later sandbox import is a separate reviewed action.

4. **B**. A reference is usually a pointer. Parameters can still contain secrets, so inspect locally.

5. **C**. A failed test undermines the checker’s documented behavior. Preserve the actual failure without leaking private inputs.

## Completion checklist

- [ ] Python version recorded.
- [ ] Both fixture files found.
- [ ] Benign fixture exit 0 observed without a safety claim.
- [ ] Review fixture exit 1 and markers observed.
- [ ] Six tests actually ran and passed, or failure is recorded honestly.
- [ ] Fixture outputs were reviewed for redaction.
- [ ] Scanner limitations explained in your own words.
- [ ] No workflow import, activation or external endpoint call occurred.
- [ ] Five quiz answers reviewed.

## Sources

- [Python Windows guide](https://docs.python.org/3/using/windows.html)
- [Python downloads](https://www.python.org/downloads/)
- [n8n security advisories](https://github.com/n8n-io/n8n/security/advisories?state=published)
- [n8n license](https://github.com/n8n-io/n8n/blob/master/LICENSE.md)

## Stop and resume

Save your current step, notes and actual result in My Learning. Reopen the same lesson and resume at the last checkpoint. A saved checkbox is a learner declaration, not independent proof that software ran.

## What’s next

Continue with ZA-003. Learner owns the exercise; the assigned engineer handles unresolved technical failures. Do not publish, deploy or connect production accounts from this lesson.
