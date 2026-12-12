# Status

**Project:** AI for Fire and EMS Volunteers — a beginner manual for volunteer firefighters and EMTs
**Author:** Asdale Dynamics, LLC
**Date:** 2026-12-12
**License:** MIT

## What was built

A self-contained, offline-friendly beginner manual with four substantive guides, a printable field pack, a static HTML site, and an automated verification suite.

- `idea.md` — completed quality gate with specific problem, audience, alternatives, and a BUILD verdict.
- `docs/01-start-here.md` — safe AI setup, privacy rules, tool choice, weekly admin habit, prompt pattern, five starter prompts.
- `docs/02-training-and-drills.md` — training logs, annual plans, study plans, drill nights, skill sheets, no-overclaim safety drills, documentation.
- `docs/03-grants-fundraising-recruitment.md` — grant readiness, funder rules, need statements, budgets, fundraising, flyers, recruitment pipeline, group-chat boundaries.
- `docs/04-verify-nfpa-and-state.md` — source hierarchy, NFPA and state verification, source log, AI overclaim patterns, red-team prompts, medical-education boundary.
- `templates/` — printable training log (Markdown + CSV), drill plan, four-week study plan, fundraiser checklist, recruitment tracker, source log.
- `site/` — responsive static hub and printable pack with print styles, reduced-motion support, skip link, and local links.
- `scripts/check-docs.mjs` — dependency-free checker for the gate, word counts, links, templates, stubs, secrets, and site content.
- `test/` — 18 offline tests using Node's built-in test runner.
- `README.md`, `LICENSE`, `package.json` — usage commands, credit, MIT license with the required copyright line.

## How to run it

```bash
# Run the offline test suite
npm test

# Run the standalone checker with a summary
npm run check

# Serve the static site from the repository root, then open:
# http://localhost:8080/site/
npm run serve
```

No install step is needed. Tests use Node 18 or newer and have no external dependencies. The site is plain HTML and CSS.

## Verification results

- `npm test` — 18 tests passed, 0 failed (Node v20.19.2).
- `npm run check` — all 10 check groups passed.
- Word counts before Markdown stripping: `docs/01` 3,835; `docs/02` 3,183; `docs/03` 3,185; `docs/04` 3,333. All four guides exceed 3,000 words; total 13,536.
- Checker word counts after stripping Markdown syntax: 12,865 total, four docs at 3,000+.
- All relative Markdown links resolve to existing files.
- All local HTML `href` and `src` targets resolve.
- HTTPS server smoke test returned 200 for `/site/`, `/site/printables.html`, `/site/styles.css`, `/docs/01-start-here.md`, and `/templates/training-log.md`.
- Stub scan and secret-shaped string scan passed.
- LICENSE contains exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- No `.github/workflows` files, no remote repositories, no push.

## Known gaps

- The manual is intentionally state-agnostic. Training hours, certification rules, grants, and fundraising rules must be verified with the reader's state office, funder, and department.
- No automated accessibility audit is included. The site uses semantic landmarks, a skip link, focus styles, sufficient contrast, and reduced-motion support, but a manual screen-reader pass is still worthwhile.
- No PDF build is included. Users print from the browser using the provided print styles.
- Markdown links served by some static hosts may download or display as plain text rather than render as pages. GitHub renders them normally; the local HTTP smoke test only checks that the files are reachable.
- AI tools and their privacy settings change frequently. The prompts are written to be tool-neutral, but readers should recheck each tool's current settings.
- No CI workflow is included by design. All checks are local and offline.
- Education only. The project does not provide medical advice, legal advice, financial advice, incident command direction, or certification.

## Git

Initialized as a local git repository and committed with the existing git identity. Nothing was pushed and no remote was created.
