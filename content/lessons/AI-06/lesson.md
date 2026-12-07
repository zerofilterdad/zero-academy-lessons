# Build a second brain for your projects

A **second brain** is a trusted, organized place outside your head for video ideas, clip timestamps, research, and project plans. When everything lives in one clean folder of plain text files, you spend less time hunting for notes and more time making things.

## Sort by actionability with PARA

Tiago Forte's **PARA** method sorts notes into four top-level folders based on how soon you will act on them, not by school-style subjects:

![Diagram of PARA four folders ordered by actionability above the CODE workflow loop](media/para-and-code.svg)

1. **Projects:** Short-term efforts with a clear goal and a finish line (for example, "Dec 12 Collab Stream" or "Write Research Report").
2. **Areas:** Ongoing responsibilities that do not finish (such as Channel Marketing, Finances, or Health).
3. **Resources:** Topics of ongoing interest you may use later (such as OBS Audio Tips, Thumbnail Ideas, or Web Design).
4. **Archives:** Inactive items moved out of the other three folders once finished or paused.

Forte's key tips: break never-ending tasks into concrete projects, move finished work to Archives right away, and do not over-organize. The system should save you time, not cost you time.

## Run the weekly CODE loop

**CODE** is the four-step habit that keeps your second brain moving instead of turning into a digital junk drawer:

1. **Capture:** Drop stream ideas, clip timestamps, and viewer questions into an Inbox or Daily note without stopping to sort them.
2. **Organize:** Once a week, move captured notes into the right PARA folder.
3. **Distill:** Boil long notes down using **Progressive Summarization**. Highlight or bold the key lines when you return to a note, then highlight the best highlights in a later pass. Add a layer each time you reuse the note, not all at once.
4. **Express:** Turn a distilled project note into a finished script, post, or thumbnail brief.

## Connect ideas with Zettelkasten basics

PARA tells you **where** project files live. **Zettelkasten** is a complementary idea about **how** notes connect:

- Write small **atomic notes** with one clear idea each, in your own words.
- Give each note a clear title or unique ID.
- Link related notes together (for example, `[[Audio Noise Gate]]` inside a stream setup note).

Keeping each fact in **one source of truth** and linking to it stops copies from drifting out of date.

## Choose free local Markdown tools

Plain Markdown (`.md`) files stored locally on your computer work offline, open in any text editor, and are easy for both humans and AI tools to read.

- **Obsidian (as of December 2026):** Free with no limits and no sign-up required, including for commercial use (an optional commercial license costs $50/user/year). Data is stored locally on your device. Paid add-ons are optional: **Sync** is $4/user/month billed annually ($5 monthly), and **Publish** is $8/site/month billed annually ($10 monthly).
- **Other options:** You can also open the exact same folder in any plain text editor, or explore open-source local outliners like Logseq.

![Diagram of the SecondBrain folder tree synced safely with a private Git repository](media/vault-folder-git.svg)

If you want free version history and backup across devices, put your `SecondBrain` folder in a **Git** repository and push to a **private** remote. Always add a `.gitignore` file to exclude secrets and large media files, and never push passwords to a public repo.

## Build your vault structure step by step

1. Create a folder named `SecondBrain` on your computer.
2. Inside it, create seven subfolders: `0-Inbox`, `1-Projects`, `2-Areas`, `3-Resources`, `4-Archives`, `Templates`, and `Daily`.
3. Open `SecondBrain` as a vault in Obsidian (or open it in any text editor).
4. Inside `Templates`, create `daily.md` with four headings: `Captured today`, `Did`, `Next`, and `Ideas`.
5. Each day, make a file like `Daily/2026-12-06.md` from that template and capture quick notes there.
6. Once a week, sort Inbox and Daily notes into PARA folders and link related notes with `[[Note name]]`.
7. Add a 3-line summary at the top of active project notes so you can resume work in seconds.

## Try it

Build your own starter second brain and 3 linked notes right now:

1. Create the `SecondBrain` folder with `0-Inbox`, `1-Projects`, `2-Areas`, `3-Resources`, `4-Archives`, `Templates`, and `Daily`.
2. Create `Templates/daily.md`.
3. Create **Note 1** in `1-Projects` for one real upcoming video, stream, or build.
4. Create **Note 2** in `3-Resources` with 3 useful tips or links for that project, and link to it from Note 1 using `[[Note 2 title]]`.
5. Create **Note 3** in `Daily` for today's date, write one capture bullet, and link to Note 1.

## Common mistakes

- **Sorting by topic instead of project:** Topic folders grow huge while active project files stay scattered.
- **Capturing everything and never distilling:** Unread bookmarks are not a second brain until you boil them down and express them.
- **Building complex tag trees:** Start with the four PARA folders and simple links instead of inventing 50 tags on day one.
- **Duplicating facts:** Keep one source of truth and link to it instead of pasting copies across five notes.
- **Pushing secrets to a public Git repo:** Keep vaults private and leave passwords and API keys out of your notes.
