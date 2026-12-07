# Use Git on Windows without losing your work

Copying folders named `site-final-v3-REAL` quickly turns into a mess. **Git** saves clean snapshots of your website right on your Windows computer so you can see every line you changed and roll back mistakes safely. By the end of this lesson, you will configure Git for Windows, make clean commits, and undo staged or local changes without wiping your files.

## Install and configure Git on Windows

Download **Git for Windows** from the official page at `https://git-scm.com/downloads/win`. Once installed, Git works in Windows PowerShell, Command Prompt, and **Git Bash** (which comes with Git for Windows and matches the Unix-style examples in the official Pro Git book).

Run these four setup commands once. Git saves them in `your home folder/.gitconfig`:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
git config --global init.defaultBranch main
git config --global core.autocrlf true
```

Setting `core.autocrlf true` is essential on Windows: it checks out Windows `CRLF` line endings locally while storing clean Unix `LF` line endings inside the repository, preventing phantom line-ending diffs across operating systems.

## Picture Git's three states

Git tracks files across three clear areas. Understanding this flow removes almost all Git confusion.

![Diagram of Git's three states: Working Directory to Staging Area via git add, then to Repository History via git commit, with safe undo commands](media/git-three-states.svg)

1. **Working Directory:** The normal files sitting on your disk that you edit in your code editor.
2. **Staging Area (Index):** A prepared checklist of exact changes you want in your next snapshot. You add files here with `git add`.
3. **Repository History (`.git`):** The permanent local history of saved snapshots. You save staged changes here with `git commit`.

## Learn the six daily Git commands

You will use these six commands every day:

- `git init`: Starts a new local repository and creates a hidden `.git/` folder. Run this inside your project root folder—never inside your home folder.
- `git status`: Shows your current branch plus staged, modified, and untracked files. It is read-only and tells you the exact next command to run.
- `git add <file>` or `git add .`: Stages new or modified files for the next commit. Check `git status` and `git diff` before running `git add .`.
- `git commit -m "message"`: Saves your staged snapshot permanently in local history. Write short, imperative messages such as `"Add responsive navbar"`.
- `git diff` and `git diff --staged`: Show line-by-line unstaged changes (`git diff`) or staged changes (`git diff --staged`).
- `git log` and `git log --oneline`: Show your commit history chronologically. Press `q` to quit the pager when you are done reading.

## Undo changes safely with git restore and git reset

Mistakes happen. Use the safest command that fits what you want to undo:

1. **Unstage a file safely (keeps your edits on disk):**

```bash
git restore --staged styles.css
```

2. **Discard unstaged edits in one file (warning: overwrites your working copy with the last committed version):**

```bash
git restore styles.css
```

3. **Undo your last local commit while keeping all edits:** Use `--soft` to keep edits staged, or omit it (`--mixed`, the default) to keep edits unstaged in your working directory:

```bash
git reset --soft HEAD~1
git reset HEAD~1
```

**Danger zone warning:** Avoid `git reset --hard`, because it permanently destroys uncommitted local edits. Also never rewrite commits that you have already pushed to a shared remote repository.

## Try it: version-control your profile website

Put the website folder from `WB-05` under Git control and practice a safe undo.

1. Open PowerShell or Git Bash and `cd` into your profile website folder.
2. Run `git init` and then `git status` to see `index.html` and `styles.css` listed as untracked files.
3. Run `git add index.html styles.css`, then run `git status` to confirm both files are staged.
4. Run `git commit -m "Add initial profile page and styles"`.
5. Make a small edit to `styles.css`, run `git diff` to see your changed line, stage it with `git add styles.css`, and then practice unstaging it with `git restore --staged styles.css` (confirm your edit is still on disk).
6. Stage and commit the change cleanly, then run `git log --oneline` to see both commits.

You should see two clean snapshots in `git log --oneline` and a clean working tree in `git status`.

## Common mistakes

- **Running `git init` in your home folder:** This makes Git try to track every document and download on your PC. Always open your project folder first.
- **Writing vague commit messages like `"stuff"` or `"update"`:** Future you will not remember what changed. Use clear action phrases like `"Fix mobile navbar wrapping"`.
- **Panicking when `git log` pauses at the bottom:** Git is only waiting inside a text viewer. Press `q` to return to your prompt.
- **Reaching for `git reset --hard` too quickly:** Double-check whether `git restore --staged` or `git reset --soft HEAD~1` solves the problem without deleting your work.
