# Contributing to tempo

Thanks for taking the time to look at the project.

tempo is a closed-source product developed by PrecisionWorkz. The public source in this repository is mirrored from the live frontend bundle so anyone can read what's actually running in their browser. The server-side code is not in this repository and is not open for contribution.

## what we'll happily accept

- **Bug reports.** Open a GitHub issue. Include the URL, the steps to reproduce, your browser and OS, and what you expected to happen vs. what did.
- **Security issues.** Do **not** open a public issue. See [SECURITY.md](SECURITY.md).
- **Small fixes** (a typo, a broken link, a minor accessibility tweak). PRs welcome — please keep them focused on one change.
- **Suggestions.** Open an issue with the `idea` label. We may or may not pursue it; we'll always reply.

## what we won't accept

- **Unsolicited large feature PRs.** Please open an issue first to talk about it. Big PRs that arrive with no prior conversation will be closed without merging, no matter how good they are — not because the contribution isn't valuable, but because we can't promise to maintain code we didn't plan for.
- **PRs that change the license, add telemetry, add ads, add tracking, or alter the privacy/ToS pages.** These have to come from the project owner.
- **Forks deployed publicly.** The license forbids hosting or redistributing this code in any form. If you fork the repo on GitHub, keep the fork non-public and use it only to prepare PRs.

## code style

If you do open a PR, match the existing style:

- No frameworks, no TypeScript, no build step.
- `main.js` is one file; keep it that way.
- Two-space indent in JS, four-space indent in HTML and CSS — match the surrounding code.
- No semicolon-at-end-of-line crusades; the code is already consistent.
- No dependency additions without prior discussion.

## license

By submitting a contribution, you agree that your contribution may be incorporated into tempo under the project's proprietary license and that you grant PrecisionWorkz a perpetual, irrevocable, worldwide, royalty-free license to use, modify, and distribute your contribution as part of the project.
