## Git workflow

Never commit or push to `main`. Do every change on its own branch from `main` and open a pull request. Merge without rebasing. Read [the git workflow](docs/git-workflow.md) before committing.

## Site rules

- This is a static site with no scripts, trackers or third-party requests. Keep it that way.
- `privacy/index.html` must stay at `/privacy/` and match the in-app policy word for word: the app repository's `InfoContentTest` checks it against `main`. Change the policy in the app first, then here. See the [README](README.md).

## Agent skills

### Issue tracker

Track issues and specs in GitHub Issues. Read [the issue tracker guide](docs/agents/issue-tracker.md) before creating, updating, or triaging issues.

### Triage labels

Use [the default triage labels](docs/agents/triage-labels.md) when changing an issue's triage state.

### Domain docs

The product's terms and wording live in the app repository (`Vanterrix-Labs/smart-firewall`). Read [the domain guide](docs/agents/domain.md) before writing site copy.
