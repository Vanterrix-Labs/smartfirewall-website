# smartfirewall.app

[![Deploy](https://img.shields.io/github/checks-status/Vanterrix-Labs/smartfirewall-website/main?label=deploy&logo=vercel)](https://github.com/Vanterrix-Labs/smartfirewall-website/commits/main) [![Website](https://img.shields.io/website?url=https%3A%2F%2Fsmartfirewall.app&label=smartfirewall.app)](https://smartfirewall.app)

Website for [Smart Firewall](https://play.google.com/store/apps/details?id=com.vanterrixlabs.smartfirewall), the per-app internet blocker for Android. Moved here from `docs/site/` in the app repository, with its history.

A static site with no scripts, trackers or third-party requests. Open `index.html` locally to check a change.

## Contributing

Never commit or push to `main`: work on a branch and open a pull request. See [the git workflow](docs/git-workflow.md), and run `git config core.hooksPath .githooks` once per clone.

## Deploying

The Vercel project `smartfirewall` (team `vanterrix-labs1`) is connected to this repository. A push to `main` deploys to production; a pull request gets a preview URL.

## Privacy policy

`privacy/index.html` is the public policy that Google Play links to (https://smartfirewall.app/privacy/). It must match the in-app policy in the app repository's `InfoContent.kt`; the app's `InfoContentTest` checks this repository and fails if they drift. Change the policy in the app first, then here.
