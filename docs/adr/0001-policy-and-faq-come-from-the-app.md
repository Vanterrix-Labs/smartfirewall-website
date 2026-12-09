# The privacy policy and FAQ come from the app, word for word

Date: 2026-12-09. Status: accepted.

## Context

The app's Privacy Policy, FAQ and About text live in the app repository (`InfoContent.kt`, `AppInfo.kt`), which is private. Google Play links to `https://smartfirewall.app/privacy/`, and that URL is hard-coded in the app. If the site's policy or FAQ drifted from the app's, users would read two different versions, and the VPN declaration in Play Console has to match the policy.

The app's `InfoContentTest` already reads `privacy/index.html` from this repository (a sibling checkout locally, the `main` branch in the app's CI) and fails if the in-app policy text isn't in it.

## Decision

- The privacy policy stays a hand-written HTML file at `privacy/index.html`, outside the static generator. The build copies it into the site byte for byte (`astro.config.mjs`), and `scripts/check-site.mjs` fails if the copy differs.
- The FAQ is generated word for word from the app's `faqGroups` by `scripts/faq-from-app.py` into `src/data/faq.ts`. It is never edited by hand. The About text and Free vs Pro rows are copied the same way, by hand, with a comment naming their source.
- Text changes start in the app, then come here.

## Consequences

- Restyling the policy page, or moving it into Astro, needs an app-repository PR first that updates `InfoContentTest`.
- Planned: extend `InfoContentTest` to check `/faq/` too, so FAQ drift fails the app's CI as policy drift does.
- The site can't reword an FAQ answer for search. Search-specific copy goes in the guides and the home page instead.
