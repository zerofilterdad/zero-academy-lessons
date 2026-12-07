# Build your first automation on Windows

Before paying for any cloud automation tool, learn what your Windows PC can already do for free and offline. **Windows Task Scheduler** runs small local scripts on a timer with no account and no monthly quota. In this lesson you will build a safe script that creates a fresh dated note file every day, schedule it, test it, and know how to recover if any step goes wrong.

Note: This walkthrough is a lesson design whose exact button labels may vary slightly across Windows 10 and Windows 11 builds. Follow the recovery check under each step if something looks different on your screen.

## How a local Windows automation works

A local scheduled task follows the same trigger-and-action pattern from AI-04, except everything stays on your own hard drive:

![Diagram of Windows Task Scheduler triggering a safe batch script to create a dated Markdown note and checking 0x0 success](media/task-scheduler-flow.svg)

1. **Trigger:** A daily clock time (for example, 8:00 AM).
2. **Action:** Task Scheduler starts your small `.bat` script.
3. **Result:** The script checks whether today's note already exists. If not, it creates a clean Markdown file and leaves existing files untouched.

You can use this exact same pattern for other local creator chores, such as a nightly `backup_notes.bat` script that copies your Notes folder to a backup drive using Windows `robocopy`.

## Step 1: Create a clean folder with no spaces

Simple folder paths without spaces prevent most beginner script errors.

1. Open File Explorer and go to your `C:\` drive (or your user folder if you prefer).
2. Create a folder named `CreatorAutomation`.
3. Inside `CreatorAutomation`, create a subfolder named `DailyNotes`.

**Recovery:** If Windows asks for administrator permission on `C:\`, create `CreatorAutomation` inside your normal Documents folder instead and use that full path in the script below.

## Step 2: Write a safe daily-note script

Open **Notepad** from the Start menu and paste these exact lines:

```bat
@echo off
set "NOTE_DIR=C:\CreatorAutomation\DailyNotes"
if not exist "%NOTE_DIR%" mkdir "%NOTE_DIR%"
for /f %%I in ('powershell -NoProfile -Command "Get-Date -Format yyyy-MM-dd"') do set "TODAY=%%I"
set "NOTE_FILE=%NOTE_DIR%\%TODAY%.md"
if not exist "%NOTE_FILE%" (
  echo # Daily Notes %TODAY%> "%NOTE_FILE%"
  echo.>> "%NOTE_FILE%"
  echo ## Captured today>> "%NOTE_FILE%"
  echo - >> "%NOTE_FILE%"
)
```

Notice the `if not exist "%NOTE_FILE%"` safety line. If you run the script twice in one day, it does nothing and never overwrites notes you already typed.

1. In Notepad, click **File** then **Save As**.
2. Browse to `C:\CreatorAutomation`.
3. Change **Save as type** from Text Documents to **All Files**.
4. Name the file `make_daily_note.bat` and click **Save**.

**Recovery:** If the file icon still looks like a text document, open File Explorer, turn on **File name extensions** in the View menu, and rename `make_daily_note.bat.txt` to `make_daily_note.bat`.

## Step 3: Test the script by hand first

Always test a script manually before you hand it to a scheduler.

1. Double-click `make_daily_note.bat` in `C:\CreatorAutomation`.
2. A black window will flash briefly and close.
3. Open `C:\CreatorAutomation\DailyNotes` and confirm a file named with today's date (such as `2026-12-06.md`) appeared.
4. Open the file in Notepad, add a test line, save it, and double-click `make_daily_note.bat` a second time. Confirm your test line is still there.

**Recovery:** If no file appeared, open Command Prompt, type `C:\CreatorAutomation\make_daily_note.bat`, and press Enter so the window stays open and shows the exact error message.

## Step 4: Schedule the script in Windows Task Scheduler

Now connect the working script to a daily trigger:

1. Open the Start menu, type **Task Scheduler**, and open it.
2. In the right-hand Actions panel, click **Create Basic Task...**.
3. Name it `Daily Notes Creator` and click **Next**.
4. Choose **Daily**, pick a start time (such as 8:00 AM), and click **Next**.
5. Choose **Start a program** and click **Next**.
6. Click **Browse...**, select `C:\CreatorAutomation\make_daily_note.bat`, and click **Next**.
7. Click **Finish**.

**Recovery:** If you do not see the right-hand Actions panel, click **Action** in the top menu bar and choose **Create Basic Task...** from there.

## Step 5: Run it now and check Last Run Result

Do not wait until tomorrow to verify your task.

1. Click **Task Scheduler Library** in the left panel.
2. Find `Daily Notes Creator` in the middle list.
3. Right-click it and click **Run**.
4. Click **Refresh** in the right panel (or press F5) and check the **Last Run Result** column.
5. A result of `0x0` (The operation completed successfully) confirms the task ran cleanly.

**Recovery:** If Last Run Result shows an error code instead of `0x0`, double-click the task, open the **Actions** tab, and check that the script path has no typos. If your computer is often asleep at 8:00 AM, open the **Settings** tab and check **Run task as soon as possible after a scheduled start is missed**.

## Try it

1. Delete the test `YYYY-MM-DD.md` file you created in Step 3.
2. Right-click `Daily Notes Creator` in Task Scheduler and click **Run**.
3. Verify that Task Scheduler recreated today's dated `.md` file automatically and shows `0x0` in **Last Run Result**.
4. Once you are comfortable with this pattern, you can also explore **Power Automate for desktop** (built into Windows 11) for visual desktop workflows, keeping in mind that premium RPA features require a paid plan.

## Common mistakes

- **Skipping the manual test:** Scheduling an untested script makes it hard to tell whether the bug is in your script or in Task Scheduler.
- **Forgetting the non-destructive guard:** Without `if not exist`, a second run can erase a day's work.
- **Hidden `.txt` extensions:** Saving as `make_daily_note.bat.txt` causes Windows to open Notepad instead of running the script.
- **Ignoring missed runs when the PC is asleep:** Enable the missed-start setting if your computer is not awake at the scheduled hour.
