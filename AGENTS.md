## Git workflow

Never commit or push to `main`. Do every change on its own branch from `main` and open a pull request. Merge without rebasing. Read [the git workflow](docs/git-workflow.md) before committing.

## Site rules

- This is a static Astro site with no scripts, trackers or third-party requests. Keep it that way. Run `npm run check`, then `npm run layout`, before opening a PR.
- The FAQ is generated from the app (`scripts/faq-from-app.py`); never edit `src/data/faq.ts` by hand. See `docs/adr/0001-policy-and-faq-come-from-the-app.md`.
- `privacy/index.html` must stay at `/privacy/` and match the in-app policy word for word: the app repository's `InfoContentTest` checks it against `main`. Change the policy in the app first, then here. See the [README](README.md).

## Agent skills

### Issue tracker

Website issues and specs live in this repo's GitHub Issues; app issues go to `Vanterrix-Labs/smart-firewall`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default triage labels, each named after its role. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context; product terms and wording come from the app repo. See `docs/agents/domain.md`.
