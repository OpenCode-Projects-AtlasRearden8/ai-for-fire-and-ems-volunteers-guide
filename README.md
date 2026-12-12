# AI for Fire and EMS Volunteers

A warm, plain-English manual for volunteer firefighters and EMTs who juggle training hours, run reports, fundraising, and recruitment in group chats and binders. It shows how to use everyday AI chat tools for the administrative side of volunteering — study plans, drill outlines, run report wording, grant and flyer drafts, checklists, and a verification habit that keeps AI output honest against NFPA and state sources.

Built by [Asdale Dynamics, LLC](https://dylanasdale.github.io) as beginner-friendly AI education. **Education only.** Nothing here is medical advice, legal advice, incident command direction, or a substitute for your department's SOPs, your training officer, your medical director, or your state fire/EMS authority.

## Who this is for

- Volunteer and combination fire/EMS departments with about 8 to 40 members.
- Officers, training coordinators, secretaries, treasurers, and recruitment leads.
- New members who want a calm, step-by-step path instead of a 40-tab browser.
- Anyone who has rebuilt a training report from a paper binder and three group chats.

## What this is — and is not

This is a beginner manual for the admin load: the training file, the run report, the fundraiser, the flyer, the recruit who is still waiting for a callback. It is designed to help you draft, organize, and ask better questions.

It is **not** medical advice, legal advice, financial advice, or a certification program. It does not replace your protocols, your medical director, your training officer, your treasurer, or the official reporting system your department uses. Every standard reference, state rule, grant requirement, and number still needs to be checked against the current official source.

## What you get

| Guide | What it helps with |
| --- | --- |
| [01 — Start Here](docs/01-start-here.md) | Set up a safe AI workflow, choose tools, protect privacy, and run a 30-minute weekly admin habit |
| [02 — Training & Drills](docs/02-training-and-drills.md) | Build study plans, plan drill nights, log hours, write skill sheets, and run no-overclaim safety drills |
| [03 — Grants, Fundraising & Recruitment](docs/03-grants-fundraising-recruitment.md) | Draft grant narratives and budgets, run a fundraiser, write honest flyers, and follow up with recruits |
| [04 — Verify NFPA & State Guidance](docs/04-verify-nfpa-and-state.md) | Verify AI claims, keep a source log, spot overclaims, and stay inside the medical-education boundary |
| [05 — Run Reports](docs/05-run-reports.md) | Use AI on de-identified notes to improve clarity and completeness without changing the facts |

## Printable field pack

Every printable is plain Markdown (plus one CSV) so it opens anywhere and prints cleanly.

| Template | Use it for |
| --- | --- |
| [Training log](templates/training-log.md) · [CSV](templates/training-log.csv) | Who did what, how many hours, and where the proof lives |
| [Drill plan](templates/drill-plan.md) | A timed two-hour drill with objective, scope, safety brief, and after-action |
| [Study plan](templates/study-plan.md) | A four-week refresher with retrieval practice and weak-topic tracking |
| [Fundraiser checklist](templates/fundraiser-checklist.md) | Seven phases from board approval to deposit and review |
| [Recruitment tracker](templates/recruitment-tracker.md) | First contact to 90-day check-in, with follow-up targets |
| [Source log](templates/source-log.md) | Claim, source, page, edition, date checked, and checker |
| [Run report checklist](templates/run-report-checklist.md) | De-identification, timeline, narrative, and submission review |
| [No-overclaim drill audit](templates/no-overclaim-drill-audit.md) | The five markers and wording swaps for an honest drill record |

## Usage

Everything works offline except opening an AI chat tool you already use. You need Node.js 18 or newer for the tests, and Python 3 only if you want a local web server.

```bash
# 1. Run the offline verification suite (docs, links, word counts, safety gate)
npm test

# 2. Optional: print the checklist for the whole repo to the terminal
npm run check

# 3. Open the static site locally in your browser
npm run serve
# then visit http://localhost:8080/site/

# 4. Read the manual in order
# docs/01-start-here.md
# docs/02-training-and-drills.md
# docs/03-grants-fundraising-recruitment.md
# docs/04-verify-nfpa-and-state.md
# docs/05-run-reports.md
```

No install step is required. The project has no runtime dependencies and the tests use only Node's built-in test runner.

The static site has three pages: the [hub](site/index.html), a printable [20-minute quick start](site/quick-start.html), and the [field pack](site/printables.html).

### Start in 20 minutes

1. Read [Start Here](docs/01-start-here.md) and the privacy rules first.
2. Copy the weekly admin prompt into an AI chat you already use. Replace the fictional example department details with your own.
3. Print the [training log](templates/training-log.md) and [drill plan](templates/drill-plan.md), or fill them in digitally.
4. Before anything official, run the verification loop in [Verify NFPA & State Guidance](docs/04-verify-nfpa-and-state.md).
5. For a run report, read [Run Reports](docs/05-run-reports.md) before you paste anything into a chat.

## The one rule that matters

AI is a drafting assistant, not an authority. Every number, standard reference, grant requirement, medical claim, and state rule must be checked against the current official source before it goes into a report, a grant, a flyer, or a training record. The guides call this the **verify-before-you-send** habit, and [Verify NFPA & State Guidance](docs/04-verify-nfpa-and-state.md) walks through it line by line.

## Privacy and safety boundaries

- Never paste patient names, dates of birth, addresses, run numbers, insurance details, or any protected health information into a general AI chat.
- De-identify run notes before using AI for wording. A de-identified note changes the details, not just the name.
- Never paste member Social Security numbers, driver's license numbers, medical restrictions, or payroll data.
- Use fictional or de-identified examples when asking for wording help.
- Treat AI-generated drill content as a draft for your training officer to review, not as a certified lesson plan.
- Do not describe a report, drill, or grant as "AI-certified" or "AI-compliant." A human signs the record.
- This repository contains no API keys, credentials, or personal data. Keep it that way in your own copy.

## Repository layout

```text
.
├── README.md
├── LICENSE
├── idea.md
├── STATUS.md
├── docs/
│   ├── 01-start-here.md
│   ├── 02-training-and-drills.md
│   ├── 03-grants-fundraising-recruitment.md
│   ├── 04-verify-nfpa-and-state.md
│   └── 05-run-reports.md
├── templates/
│   ├── training-log.md
│   ├── training-log.csv
│   ├── drill-plan.md
│   ├── study-plan.md
│   ├── fundraiser-checklist.md
│   ├── recruitment-tracker.md
│   ├── source-log.md
│   ├── run-report-checklist.md
│   └── no-overclaim-drill-audit.md
├── scripts/
│   └── check-docs.mjs
├── site/
│   ├── index.html
│   ├── quick-start.html
│   ├── printables.html
│   └── styles.css
└── test/
    ├── docs.test.mjs
    └── site.test.mjs
```

## Verification suite

`npm test` uses Node's built-in test runner and checks that:

- The idea gate exists and ends in `VERDICT: BUILD`.
- All five guides have 3,000 words or more, and the guide set exceeds 15,000 words.
- All relative Markdown links point to files that exist.
- The static site's local links and stylesheet resolve.
- The run report guide includes the de-identification and education-only boundaries.
- Every printable template is present and linked.
- No unfinished task notes or filler text remain.
- The LICENSE copyright line matches the required text.
- The README has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC.

## Contributing

Small, practical improvements are welcome. Keep the tone warm and plain. Do not add protected health information, member data, or secrets. If you add a guide, include a printable companion and a link back to the verification chapter.

## License

MIT. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

Built and maintained by [Asdale Dynamics, LLC](https://dylanasdale.github.io).
