# ZA-009: Prove one form-to-record handoff

Original saved exercise, imported November 18, 2026 Central. Learner execution remains untested.

## C · Prove one form-to-record handoff

**Goal** · Describe and test a small intake workflow with visible ownership and reliable retries.

**Estimated time** · 30–45 minutes for a paper simulation. Runtime implementation is a separate development task.

**Prerequisites** · A spreadsheet or disposable development fixture. Use synthetic addresses under example.com and synthetic contact names.

1. Define one accepted submission with fields for submission ID, created time, synthetic name, synthetic email, source, requested help, record ID, owner, state and next action.
2. Describe the expected result before building anything. A successful submission produces one visible record, an assigned owner and a confirmation tied to that record. A confirmation message alone does not prove the record was saved.
3. Submit the first synthetic request in the paper ledger or approved disposable fixture. Record the submission ID, the resulting record ID and its owner.
4. Simulate the connection dropping after the server saved the request but before the caller received confirmation. Retry the same submission ID with the same content. Expect the existing record to be returned with no additional record.
5. Send a genuinely new request from the same synthetic email with a new submission ID and different requested help. Preserve that separate request. An email address alone is an insufficient retry identifier.
6. Simulate a required field being absent. Record a clear validation failure and a correction path. Avoid a false success receipt.
7. Assign the accepted record an owner and a next action. If a worker cannot act, record the reason and hand it back to the owner.
8. If the workflow is implemented in a disposable local app, inspect the resulting record through its normal UI. Phone or second-device testing should use the project's approved access method. Record any device acceptance that remains untested.

**Expected result** · A ledger showing one initial accepted request, one retry mapped to the same record, one distinct second request and one rejected invalid request.

**Recovery** · If retrying creates a second record, capture both IDs and the repeated submission ID as evidence. If every request from one email collapses into a single record, separate request identity from contact identity. If a UI reports success but the record is missing, mark the check failed and inspect persistence.

**Five-question check**

1. What proves a completed handoff? The visible saved record, its owner and the matching confirmation.
2. What should a retry of the same request do? Reuse the original outcome when the same submission was already accepted.
3. Can one contact make two legitimate requests? Yes. Distinct submissions can belong to the same contact.
4. What should happen to an incomplete submission? A validation result should explain what is missing.
5. Does a paper simulation prove a deployed service works? It specifies expected behavior. Runtime and device checks must establish actual behavior.

**Completion** · A second reader can distinguish retry, new inquiry and invalid submission and locate the owner of each accepted request.

**References** · [Public CRM build-day acceptance example](https://simpletechskills.com/crm-day/) · [GitHub guidance for handling credentials](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)
