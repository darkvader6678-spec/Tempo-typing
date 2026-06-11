# Security Policy

## Reporting a Vulnerability

Contact us via the contact section on our about page — https://tempogames.net/about#contact — with a description, reproduction steps, and impact. Please do **not** open a public GitHub issue for security reports.

We aim to acknowledge reports within 3 business days and to coordinate disclosure with the reporter where appropriate.

## Scope

- Score submission and leaderboard integrity (`/api/submit`, `/api/room`)
- Account / authentication flow (`/api/register`, `/api/account`, `/api/merge`)
- Privileged endpoints behind dev authentication
- Chat & DM moderation bypass
- Client-side anti-cheat bypass

## Out of Scope

- Denial-of-service attacks
- Social engineering
- Issues in third-party services we rely on (please report those upstream)
- Self-XSS that requires the user to paste code into their own console
