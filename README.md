# smartfirewall.app

[![Deploy](https://img.shields.io/github/checks-status/Vanterrix-Labs/smartfirewall-website/main?label=deploy&logo=vercel)](https://github.com/Vanterrix-Labs/smartfirewall-website/commits/main) [![Website](https://img.shields.io/website?url=https%3A%2F%2Fsmartfirewall.app&label=smartfirewall.app)](https://smartfirewall.app)

Website for [Smart Firewall](https://play.google.com/store/apps/details?id=com.vanterrixlabs.smartfirewall), the per-app internet blocker for Android. Moved here from `docs/site/` in the app repository, with its history.

A static site built with [Astro](https://astro.build): plain HTML with no scripts, trackers or third-party requests.

```sh
npm ci
npm run dev        # local server with live reload
npm run check      # build, then check the built site (scripts/check-site.mjs)
npm run layout     # measure every built page at phone widths; run `npm run check` first (needs Chrome, like Lighthouse)
npm run lighthouse # Lighthouse on every page (needs Chrome; set CHROME_PATH if it isn't found)
```

Every pull request runs `npm run check`, `npm run layout` and Lighthouse in GitHub Actions (`.github/workflows/ci.yml`). The check fails on any script other than JSON-LD, any third-party request, a missing or duplicate title or description, broken structured data or links, a page missing from the sitemap, or a privacy page that differs from `privacy/index.html`. The layout check (`scripts/check-layout.mjs`) opens every page at 280, 320, 360, 412 and 768px and fails if the page scrolls sideways, a heading, paragraph, list item or FAQ question is less than 24px from the side of the screen, a logo, a menu link or a footer list link is less than 44px tall on phones, or the menu takes more than one line at 320px. Lighthouse fails below 100 for SEO, 95 for accessibility and best practices, and 90 for performance.

## Content

- **FAQ:** generated from the app's `InfoContent.kt`. Run `python3 scripts/faq-from-app.py` after the app's FAQ changes. Don't edit `src/data/faq.ts` by hand.
- **Free vs Pro:** `src/data/plans.ts`, copied from the app's `Entitlement.kt`.
- **Wording:** follow the app repository's `docs/wording-guidelines.md`.
- **Launch day:** set `PLAY_LAUNCHED` to `true` in `src/data/site.ts` and add the official badge from Google as `public/images/google-play-badge.png`.

See [the decision record](docs/adr/0001-policy-and-faq-come-from-the-app.md) for why the policy and FAQ are copied word for word.

## Contributing

Never commit or push to `main`: work on a branch and open a pull request. See [the git workflow](docs/git-workflow.md), and run `git config core.hooksPath .githooks` once per clone. Before you push, run `npm run check` and then `npm run layout`. The layout check needs Chrome; if it isn't found, set `CHROME_PATH` to its full path.

## Deploying

The Vercel project `smartfirewall` (team `vanterrix-labs1`) is connected to this repository. A push to `main` deploys to production; a pull request gets a preview URL. Build settings live in `vercel.json` (Astro, output `dist`).

## Privacy policy

`privacy/index.html` is the public policy that Google Play links to (https://smartfirewall.app/privacy/). It must match the in-app policy in the app repository's `InfoContent.kt`; the app's `InfoContentTest` checks this repository and fails if they drift. Change the policy in the app first, then here. It stays a hand-written file outside Astro; the build copies it unchanged.
