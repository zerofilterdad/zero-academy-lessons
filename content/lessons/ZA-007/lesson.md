# ZA-007: Find the reason an image disappears

Original saved exercise, imported November 18, 2026 Central. Learner execution remains untested.

## A · Find the reason an image disappears

**Goal** · Diagnose an asset failure, fix the smallest cause and record a reproducible check.

**Estimated time** · 20–30 minutes.

**Prerequisites** · A disposable local project folder, an existing local preview method, and one image you own or may use. Keep the exercise outside a production repository.

1. Create an exercise folder with an assets subfolder. Copy the approved image into it and give it a simple lowercase filename, such as preview.png. Confirm the actual extension in File Explorer.
2. Ask Codex or Claude Code to create a single local HTML page with an image element referring to assets/preview.png. Use the existing preview method to open it. The image should display.
3. Save the working path and a screenshot of the result in the exercise notes. Record the preview environment.
4. Change the reference in the HTML to assets/missing-preview.png. Refresh the page. The image should fail to load.
5. Open the browser's developer tools and inspect the image request in the Network panel. Record the requested URL and the returned status. A normal local server will report a missing-file response. Record what your environment actually shows.
6. Compare the exact URL with the file tree. Check directory, basename, extension and case. Correct the reference to the file that exists, then refresh.
7. Confirm the image loads and record the corrected request. Check that the page's other behavior still works.
8. Write a short note explaining why checking capitalization matters before deploying to a case-sensitive host. Windows may resolve a capitalization difference successfully in some setups, so this exercise uses a definitely missing filename to produce the first failure.

**Expected result** · One reproducible missing-file failure and its corrected version, with the actual request and filename recorded.

**Recovery** · If the browser shows an old result, refresh with the developer tools open and inspect the network request. If the extension is hidden, enable File Explorer's filename-extension display. If no local preview is available, mark execution blocked and ask the implementer to use the project's documented preview entry point.

**Five-question check**

1. Why record the URL the browser requested? It reveals the path the page is trying to load, which may differ from the intended path.
2. Does a file loading on Windows prove its case is correct for every server? Different filesystems and servers may resolve case differently.
3. Why change a definitely missing filename for the initial test? It produces a clear failure independent of local case handling.
4. What evidence shows the correction? The successful request and displayed asset after fixing the path.
5. What should remain in the completion note? The original failure, cause, exact correction, environment and observed result.

**Completion** · Another person can reproduce the failure and explain why the corrected path succeeds. Production release remains a separate project action.

**References** · [Public deployment guide](https://simpletechskills.com/build/deploy-an-app-with-claude-code/) · [Official Windows development setup](https://code.claude.com/docs/en/setup)

