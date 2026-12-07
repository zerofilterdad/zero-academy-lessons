# Use GitHub branches, pull requests, and .gitignore safely

Even when you build a site by yourself, branches, Pull Requests, and a solid `.gitignore` keep your live `main` branch clean and stop accidental secret leaks. By the end of this lesson, you will follow solo GitHub Flow, ignore junk and secret files properly, and understand how GitHub push protection guards your repositories.

## Follow GitHub Flow as a solo builder

**GitHub Flow** is a lightweight six-step loop that keeps `main` always ready to publish.

![Diagram of solo GitHub Flow from main to feature branch, push, Pull Request self-review, merge, and local pull](media/github-flow-solo.svg)

1. Keep `main` always deployable.
2. Create a short-lived feature branch for one focused task:

```bash
git switch -c feat/contact-form
```

3. Make small, clear commits and push your branch to GitHub:

```bash
git push -u origin feat/contact-form
```

4. Open a **Pull Request (PR)** on GitHub. Read your own diff line by line to catch typos, broken links, or stray files, and check any automated previews or checks.
5. Merge the PR into `main` and click **Delete branch** on GitHub to keep your repo tidy.
6. Switch back to `main` locally and pull the merged result:

```bash
git switch main
git pull
```

## Create a .gitignore before your first commit

A `.gitignore` file tells Git which untracked files should never be staged or committed. Create it in your project root before your first commit.

Here is a practical starter `.gitignore` for solo web builders:

```text
.env
.env.local
*.key
*.pem
node_modules/
dist/
.DS_Store
Thumbs.db
```

**Important gotcha:** `.gitignore` only ignores **untracked** files. If you already committed a file earlier, adding it to `.gitignore` does not untrack it. Remove it from Git tracking (while keeping the local file) with:

```bash
git rm --cached path/to/file
```

Deleting a secret file in a later commit does **not** erase it from earlier Git history. Always rotate any exposed secret right away.

## Protect API keys and secrets with defense in depth

Never rely on memory alone to keep private keys out of public repositories. Use two layers of protection:

1. **Layer 1 (Local hygiene):** Never hardcode API keys or private tokens in HTML, CSS, or JavaScript. Remember that anything inside client-side static HTML or JS is publicly readable by anyone who opens DevTools. Keep local development secrets inside `.env` and list `.env` in `.gitignore`.
2. **Layer 2 (GitHub Secret Scanning and Push Protection):** On free public repositories and personal accounts (`Push protection for users`), GitHub enables **secret scanning** and **push protection** by default. If you accidentally run `git push` with a recognized API key or token in a commit, GitHub blocks the push right at your command line and tells you the exact file and commit so you can strip it out before it ever becomes public.

If a secret ever does get pushed to a public repo, treat it as immediately compromised: **revoke and rotate** the key at the service provider first, before cleaning up Git history.

## Try it: run one complete solo Pull Request

Practice the full solo workflow on your profile website repository.

1. Create a free repository on GitHub and connect your local repo from `WB-06` (follow the remote setup commands GitHub displays on the new empty repo page).
2. Add the starter `.gitignore` file to your project root, commit it on `main`, and push `main`.
3. Create a feature branch: `git switch -c feat/footer-links`.
4. Add a helpful footer link or small copy improvement to `index.html`, then run `git status` and `git diff`.
5. Stage, commit, and push your branch with `git push -u origin feat/footer-links`.
6. On GitHub, open a Pull Request, inspect the **Files changed** tab line by line, merge it into `main`, delete the branch, and run `git switch main` followed by `git pull`.

You should see your clean merged commit on `main` and a tidy branch list with no leftover feature branches.

## Common mistakes

- **Putting API keys in static frontend JavaScript:** Even if a repo were private, browsers download your JavaScript to every visitor's machine. Keep secrets off the frontend.
- **Creating `.gitignore` only after committing `node_modules/` or `.env`:** Add `.gitignore` first, or use `git rm --cached` to stop tracking already-committed junk files.
- **Assuming deleting a secret in a new commit hides it:** Git keeps old commits in history. Always revoke and rotate any leaked key at the provider first.
- **Leaving dozens of stale feature branches around:** Delete each feature branch right after merging its Pull Request.
