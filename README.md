# tempo

A typing speed test with real-time multiplayer races, daily challenges, and a small obsession with feeling fast.

**Live: [tempogames.net](https://tempogames.net)**

![tempo in action](screenshots/01-mid-test.png)

---

## what's in it

- **6 modes** — time, words, quote, code, zen, custom, and a daily challenge
- **Real-time race rooms** — share a code, race friends, see live progress bars
- **Leaderboards** — global and daily, tied to Google sign-in
- **Friends + DMs + global chat** — moderated, with reporting
- **Badges + achievements** — including a permanent "founding rank" for early users
- **AI essay mode + typing tutor** — generated passages and guided lessons (premium)
- **Themes + sound packs** — 20+ free themes, more on premium
- **Mobile** — works on phones; on-screen keyboard handled cleanly without scroll-trapping

## screens

### race in progress
![race in progress](screenshots/02-race-in-progress.png)

### race result
![race result](screenshots/03-race-result.png)

### stats
![stats](screenshots/04-stats.png)

### themes
![themes](screenshots/05-themes.png)

### modes
![modes](screenshots/06-modes.png)

### account
![account](screenshots/07-account.png)

### mobile
<p align="left">
  <img src="screenshots/08-mobile-test.jpeg" width="240" alt="tap to type on mobile" />
  <img src="screenshots/09-mobile-race.png"  width="240" alt="mobile race lobby" />
</p>

---

## how it's built

- Vanilla JavaScript, plain HTML, plain CSS
- No frameworks, no build step, no TypeScript
- `main.js` is hand-edited and ships unminified — what you see is what runs
- Serverless functions behind the scenes for the leaderboard, races, chat, and moderation
- A managed key-value store for shared state
- Google Sign-In for the leaderboard identity (anonymous typing always works too)
- No analytics, no tracking pixels, no ad networks

The deliberate constraint of "no build step" keeps the project small enough that the team can hold all of it in their heads, and means anyone reading `main.js` is reading the actual production code rather than something compiled from sources they can't see.

## what's open in this repo

This repository mirrors the **publicly-served frontend** of tempo — the same files your browser already downloads when you visit the site. It's here so people can read the typing engine, the rendering loop, the theming system, and the race-progress logic.

The **server-side code** — serverless functions, moderation pipeline, authentication, rate-limiting, anti-cheat, dev tooling — is **not** in this repository. That code is closed-source and lives in a separate private repository.

## license

**Proprietary. All rights reserved.** See [LICENSE](LICENSE).

You may read this source for personal study and submit pull requests with bug fixes or suggestions. You may **not** host, deploy, sell, sublicense, redistribute, mirror, fork-for-redistribution, train machine-learning models on, or create derivative services from this software — in whole or in part — without **prior written permission** from PrecisionWorkz.

Unauthorized hosting, deployment, or redistribution will be pursued.

For licensing inquiries, contact via the [about page](https://tempogames.net/about#contact).

## security

See [SECURITY.md](SECURITY.md). Please **do not** open public issues for security reports — use the contact channel on the about page.

## contributing

This is a closed-source project; we don't accept unsolicited feature pull requests. Bug fixes and small quality-of-life improvements are welcome through PRs that link to an existing issue. Anything larger should start as a conversation — open an issue first.

## team

Built and maintained by the team at [PrecisionWorkz](https://precisionworkz.net). **Precision** is the lead developer and project owner; the rest of the team handles content, moderation, infrastructure, and design.

For business, licensing, or press inquiries, reach us through the [about page](https://tempogames.net/about#contact).
