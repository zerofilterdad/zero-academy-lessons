# ZA-011: Prove a browser-data backup with synthetic records

Original reviewed teaching, November 18, 2026. Windows/learner execution remains untested.

Browser-local records can disappear. A persistence request may reduce eviction risk, but an independent backup and a checked restore answer a different question: can you recover the actual data?

Storage behavior depends on the browser, mode and origin. MDN documents storage-pressure eviction and persistence requests. WebKit described a separate usage counter for Home Screen apps in its 2020 ITP article; this is not a current-device guarantee or a substitute for backup.

## 1. Choose a disposable test app

Use a lab copy/profile containing no personal records. Identify its exact origin and document the export/import controls. Do not clear a production site.

Expected: An isolated synthetic-data target.

Checkpoint: The site/profile is not your only copy of real work.

Recovery: If isolation or import capability is unavailable, stop and record the missing prerequisite.

## 2. Create a known fixture

Add three synthetic records with different Unicode text, an empty optional field and a relationship or tag. Record their exact expected values in an external note.

Expected: A small baseline with distinguishable fields.

Checkpoint: You can reconstruct all expected values independently of the app.

Recovery: Reduce to supported fields without using live customer data.

## 3. Inspect storage support

Record browser version, mode and origin. Inspect navigator.storage availability before calling its methods. Run the block in the owned lab page console.

Expected: A result or a clearly recorded unsupported/error case.

Checkpoint: Do not treat a denied or unavailable persistence request as a backup failure or success.

Recovery: Record the error and continue only with export/restore if the lab supports it.

```
if (navigator.storage?.persisted && navigator.storage?.persist) {
  console.log('persisted before', await navigator.storage.persisted());
  console.log('request result', await navigator.storage.persist());
} else { console.log('Storage persistence API unavailable here'); }
```

## 4. Export before deleting anything

Export the lab records, save the file outside browser storage and retain a second copy. Reopen its data representation and check required fields/schema.

Expected: Two readable backup copies independent of the origin.

Checkpoint: All fixture records and relationships are represented.

Recovery: If export is incomplete, do not clear any data; record the missing fields.

## 5. Exercise the destructive step only in the lab

Verify the independent backup and synthetic origin again. Clear only that lab origin using the browser control and reload.

Expected: The lab starts without its saved fixture records.

Checkpoint: No real app/profile data was selected.

Recovery: If there is any uncertainty about the selected origin, cancel before clearing.

## 6. Restore and compare content

Import the saved backup. Compare IDs, text, optional values, tags/relationships and schema, not just counts.

Expected: The known fixture is reconstructed exactly within the specified scope.

Checkpoint: A same-count but changed-value result is a failed restore.

Recovery: Keep both the original backup and mismatch notes; fix the importer before relying on it.

## 7. Test a rejected bad import

In a separate copy of the exported fixture, remove a required field or change its schema to an unsupported value. Import into a fresh disposable lab.

Expected: A clear rejection with existing good state preserved.

Checkpoint: No false-success message or silent partial replacement.

Recovery: Record partial writes as a defect and recover using the retained valid backup.

## 8. Retain a scoped receipt

Save environment, fixture, export location, field comparison, rejected-input outcome and untested devices.

Expected: A reproducible backup/restore receipt.

Checkpoint: No universal Safari or persistence guarantee appears in the conclusion.

Recovery: Mark the exercise blocked or failed when observations do not meet the written criteria.

## Glossary

- Origin: The scheme, host and port defining a web storage boundary.
- Best-effort storage: Browser-managed storage that can be evicted under applicable policies.
- Persistence grant: An accepted request reducing browser eviction, not protection from user deletion or every failure.
- Export: A separate serialized representation of the required app data.
- Restore: Reconstructing data from a retained backup.
- Synthetic record: An invented record that cannot expose private information.
- Schema version: The format revision used to interpret exported data.
- Field comparison: Checking values and relationships, not merely record totals.

## Knowledge check

1. Does a granted persistence request replace backup?

No; it does not protect against every deletion or failure Persistence and an independently verified restore address different risks.

2. Where should the clearing exercise run?

Only in a disposable synthetic-data origin/profile The recovery exercise deliberately removes data, so isolation and a verified external copy are prerequisites.

3. What is missing from a count-only restore check?

Field values, IDs and relationships may still be wrong Equal counts do not establish that the original information was reconstructed.

4. What does the dated Home Screen article establish?

A documented historical mechanism that still needs current-device validation The WebKit explanation must retain its date and scope; it is not a substitute for a tested backup plan.

5. An export lacks required fields. What next?

Preserve data and fix the export before clearing anything A known incomplete backup is not an acceptable prerequisite for a destructive restore trial.

## Sources

- https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria
- https://webkit.org/blog/10218/full-third-party-cookie-blocking-and-more/
