# GitHub Issues

Use `gh repo view --json nameWithOwner` from the checkout to confirm the destination is `Vanterrix-Labs/smartfirewall-website` before writing. Use GitHub Issues for issues and specs. App bugs and features belong in `Vanterrix-Labs/smart-firewall`.

- Read tickets with `gh issue view <number> --json number,title,body,labels,comments`.
- List work with `gh issue list` and the relevant state and label filters.
- Create issues with `gh issue create --title "<title>" --body-file <file>`. Use `--body-file` for multiline comments as well.
- Use GitHub sub-issues and native blocking dependencies when planning related work. Use the GitHub API if the local CLI lacks the corresponding options.
- Record the outcome on the issue before closing it.

## Pull requests as a triage surface

**PRs as a request surface: no.**
