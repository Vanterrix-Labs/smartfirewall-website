# Website design

[`site-prototype.html`](site-prototype.html) is the source of truth for how smartfirewall.app looks. It is one file that works on its own: open it in a browser. It is never published and may use scripts; the site may not.

**Status: the whole redesign is proposed and waiting for the owner's approval. The live site still has the old look.** Update this line, and the label at the top of the prototype, when that changes.

## Changing how the site looks

This covers any visual or layout change: colours, type, spacing, sections, components, the menu, the order of a page.

1. **Prototype first.** Make the change in the prototype and mark it as proposed (below). Leave `src/` and `privacy/` alone.
2. **The owner approves it.** Show it at phone, tablet and desktop widths. Only the owner's clear yes counts, not a merged pull request.
3. **Then build it in Astro**, in its own pull request. Match the prototype, then run `npm run check` and `npm run layout`.
4. **Keep the two in step.** In that same pull request, remove the proposal marker, and delete any choice that lost.

If the site and the prototype disagree on something that isn't marked as proposed, treat it as a bug: ask the owner which one is right.

Text changes don't start here. The FAQ and the privacy policy come from the app ([decision record](../adr/0001-policy-and-faq-come-from-the-app.md)); after they change on the site, copy the new text into the prototype.

## Marking a proposal

- Put `data-issue="Short name"` on the changed element. Use the issue number if there is one, such as `data-issue="#21 Menu"`. "Outline the parts below" in the side panel draws a dashed line around every marked part.
- Add it to the list in the side panel, with the same name, so the owner can jump to it.
- If the owner has to choose between versions, add a group to "To decide" with the recommended one first. Its styles go in `template#proto-css`, never in `template#site-css`.
- No marker means approved and built. The one exception is this first redesign, which is all proposed.

## What the design must keep to

- Everything inside `template#site-css` and the page templates must work without scripts: CSS and native HTML such as `details` only. Scripts belong to the viewer around the page.
- No third-party requests. Fonts and images are the ones in `public/`.
- Side margins of 24px, tap targets of at least 44px, text contrast of at least 4.5:1, no sideways scroll from 280px up.
- Wording follows the app's `docs/wording-guidelines.md`. Orange only ever means Pro.

## Inside the file

The comment at the top lists the parts. Page templates use the site's real paths (`/images/screens/apps.webp`), and the viewer swaps in the copies kept in `script#assets` at the end. When a file in `public/` changes, replace its copy there. Those lines are very long, so read the file only up to `id="assets"`.
