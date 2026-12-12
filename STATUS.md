# Status

**Project:** AI for Fire and EMS Volunteers — a beginner manual for volunteer firefighters and EMTs
**Author:** Asdale Dynamics, LLC
**Date:** 2026-12-12
**License:** MIT

## What was built

A self-contained, offline-friendly beginner manual with five substantive guides, an eight-piece printable field pack, a static HTML site, and an automated verification suite.

- `idea.md` — completed quality gate with a specific problem, audience, alternatives, and a BUILD verdict.
- `docs/01-start-here.md` — safe AI setup, privacy rules, tool choice, weekly admin habit, prompt pattern, five starter prompts.
- `docs/02-training-and-drills.md` — training logs, annual plans, study plans, drill nights, skill sheets, no-overclaim safety drills, documentation.
- `docs/03-grants-fundraising-recruitment.md` — grant readiness, funder rules, need statements, budgets, fundraising, flyers, recruitment pipeline, group-chat boundaries.
- `docs/04-verify-nfpa-and-state.md` — source hierarchy, NFPA and state verification, source log, AI overclaim patterns, red-team prompts, medical-education boundary.
- `docs/05-run-reports.md` — de-identified run report wording, a seven-step workflow, a prompt library, a QA checklist, common documentation errors, and the protocol boundary.
- `templates/` — training log (Markdown + CSV), drill plan, four-week study plan, fundraiser checklist, recruitment tracker, source log, run report checklist, and no-overclaim drill audit.
- `site/` — responsive static hub, printable 20-minute quick start, and field pack with print styles, reduced-motion support, skip link, and local links.
- `scripts/check-docs.mjs` — dependency-free checker for the gate, coverage, word counts, links, templates, stubs, secrets, and site content.
- `test/` — 22 offline tests using Node's built-in test runner.
- `README.md`, `LICENSE`, `package.json` — usage commands, credit, MIT license with the required copyright line.

## Coverage against the original goal

| Goal area | Where it is covered |
| --- | --- |
| Training hours | `docs/02`, training log, annual calendar, documentation rhythm |
| Run reports | `docs/05`, run report checklist, de-identification workflow |
| Fundraising | `docs/03`, fundraiser checklist, money-handling rules |
| Recruitment | `docs/03`, recruitment tracker, follow-up scripts |
| Group chats and binders | `docs/01`, `docs/03`, binder-to-digital handoff, group-chat boundaries |
| AI-assisted study plans | `docs/01`, `docs/02`, study plan template, prompt library |
| Plain-English grant drafts | `docs/03`, readiness file, need statement, budget narrative |
| Plain-English flyer drafts | `docs/03`, flyer structure and three-version prompt |
| Drill planning | `docs/02`, drill plan template, tabletop scenarios |
| Verifying NFPA/state guidance | `docs/04`, source hierarchy, verification loop, source log |
| Printable training logs | `templates/training-log.md`, `templates/training-log.csv` |
| Fundraising checklists | `templates/fundraiser-checklist.md` |
| No-overclaim safety drills | `docs/02`, `docs/04`, drill plan check, no-overclaim audit |
| Warm, step-by-step plain English | Tone throughout, 30-minute habits, checklists, fictional examples |
| Education only, never medical advice | README, site footer, `docs/04`, `docs/05`, run report checklist |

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

No install step is needed. Tests use Node 18 or newer and have no external dependencies. The site is plain HTML and CSS. There is no separate compiled build; the static files are the build output, and `npm run check` is the verification step before publishing.

## Verification results

- `npm test` — 22 tests passed, 0 failed (Node v20.19.2).
- `npm run check` — all 11 check groups passed.
- Word counts before Markdown stripping: `docs/01` 3,881; `docs/02` 3,323; `docs/03` 3,185; `docs/04` 3,351; `docs/05` 3,687. All five guides exceed 3,000 words; total 17,427.
- Checker word counts after stripping Markdown syntax: 16,513 total, five docs at 3,000+.
- All relative Markdown links resolve to existing files, including the new run report and no-overclaim documents.
- All local HTML `href` and `src` targets resolve.
- HTTP server smoke test returned 200 for `/site/`, `/site/quick-start.html`, `/site/printables.html`, `/site/styles.css`, `/docs/05-run-reports.md`, `/templates/run-report-checklist.md`, and `/templates/no-overclaim-drill-audit.md`.
- Stub scan and secret-shaped string scan passed.
- LICENSE contains exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- No `.github/workflows` files, no remote repositories, no push.

## Known gaps

- The manual is intentionally state-agnostic. Training hours, certification rules, grants, run report retention, and fundraising rules must be verified with the reader's state office, funder, medical director, and department.
- The run report guide improves wording and completeness only. It does not provide clinical, legal, or billing advice, and it is not a substitute for the official reporting system.
- No automated accessibility audit is included. The site uses semantic landmarks, a skip link, focus styles, sufficient contrast, and reduced-motion support, but a manual screen-reader pass is still worthwhile.
- No PDF build is included. Users print from the browser using the provided print styles.
- Markdown links served by some static hosts may download or display as plain text rather than render as pages. GitHub renders them normally; the local HTTP smoke test only checks that the files are reachable.
- AI tools and their privacy settings change frequently. The prompts are written to be tool-neutral, but readers should recheck each tool's current settings.
- No CI workflow is included by design. All checks are local and offline.
- Education only. The project does not provide medical advice, legal advice, financial advice, incident command direction, or certification.

## Git

Initialized as a local git repository and committed with the existing git identity. Nothing was pushed and no remote was created.
