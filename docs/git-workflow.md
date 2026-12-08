# Git workflow

Rules for everyone who changes this repository, people and agents alike.

1. **Never commit or push to `main`.** Start every piece of work on its own branch from the latest `main`:
   ```sh
   git fetch origin
   git switch -c <short-name> origin/main
   ```
2. **Open a pull request** into `main` when the branch is ready, and merge only through the pull request. Vercel posts a preview URL on the pull request; check the change there.
3. **Merge with a merge commit or a squash, never a rebase.** Rebase merging is turned off on GitHub. Don't rebase or force-push branches that others may have pulled.
4. **Branches are deleted automatically** on GitHub after their pull request merges. Delete your local copy with `git branch -d <short-name>`.

Merging into `main` deploys to production at https://smartfirewall.app.

## Enforcement

`main` is protected on GitHub: changes reach it only through a pull request, and force-pushes and deletion are blocked.

The hooks in `.githooks/` also refuse commits on `main` and pushes to `main`, so a mistake fails locally before it reaches GitHub. Turn them on once per clone:

```sh
git config core.hooksPath .githooks
```
