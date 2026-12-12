# AI for Fire and EMS Volunteers

A plain-English starter manual for volunteer firefighters and EMTs who already juggle training hours, run reports, fundraising, and recruitment in group chats and binders. This guide shows how to use everyday AI chat tools for the admin side of volunteering: study plans, drill outlines, grant and flyer drafts, checklists, and a verification habit that keeps AI output honest against NFPA and state sources.

Built by [Asdale Dynamics, LLC](https://dylanasdale.github.io) as beginner-friendly AI education. Education only. Nothing here is medical advice, incident command direction, legal advice, or a substitute for your department's SOPs, your training officer, or your state fire/EMS authority.

## Who this is for

- Volunteer and combination fire/EMS departments with about 8 to 40 members.
- Officers, training coordinators, secretaries, treasurers, and recruitment leads.
- New members who want a calm, step-by-step path instead of a 40-tab browser.
- Anyone who has ever rebuilt a training report from a paper binder and three group chats.

## What you get

| Piece | What it helps with |
| --- | --- |
| `docs/01-start-here.md` | Set up a safe AI workflow, choose tools, protect privacy, and run a 30-minute weekly admin habit |
| `docs/02-training-and-drills.md` | Build study plans, plan drill nights, log hours, and run no-overclaim safety drills |
| `docs/03-grants-fundraising-recruitment.md` | Draft grant narratives, flyers, fundraising checklists, and a recruitment follow-up pipeline |
| `docs/04-verify-nfpa-and-state.md` | Verify AI claims against NFPA and state guidance, keep a source log, and spot overclaims |
| `templates/` | Printable training log, drill plan, study plan, fundraiser checklist, recruitment tracker, and source log |
| `site/` | Static HTML hub and printable pack that works offline |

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
```

No install step is required. The project has no runtime dependencies and the tests use only Node's built-in test runner.

### Start in 20 minutes

1. Open `docs/01-start-here.md` and read the privacy rules first.
2. Copy the weekly admin prompt into an AI chat you already use. Replace the fictional example department details with your own.
3. Print `templates/training-log.md` and `templates/drill-plan.md`, or fill them in digitally.
4. Before you send anything official, run the verification loop in `docs/04-verify-nfpa-and-state.md`.

## The one rule that matters

AI is a drafting assistant, not an authority. Every number, standard reference, grant requirement, medical claim, and state rule must be checked against the current official source before it goes into a report, a grant, a flyer, or a training record. The guides call this the **verify-before-you-send** habit, and `docs/04-verify-nfpa-and-state.md` walks through it line by line.

## Privacy and safety boundaries

- Never paste patient names, dates of birth, addresses, run numbers, insurance details, or any protected health information into a general AI chat.
- Never paste member Social Security numbers, driver's license numbers, medical restrictions, or payroll data.
- Use fictional or de-identified examples when asking for wording help.
- Treat AI-generated drill content as a draft for your training officer to review, not as a certified lesson plan.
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
│   └── 04-verify-nfpa-and-state.md
├── templates/
│   ├── training-log.md
│   ├── drill-plan.md
│   ├── study-plan.md
│   ├── fundraiser-checklist.md
│   ├── recruitment-tracker.md
│   └── source-log.md
├── scripts/
│   └── check-docs.mjs
├── site/
│   ├── index.html
│   ├── printables.html
│   └── styles.css
└── test/
    ├── docs.test.mjs
    └── site.test.mjs
```

## Verification suite

`npm test` uses Node's built-in test runner and checks that:

- The idea gate exists and ends in `VERDICT: BUILD`.
- At least three guides have 3,000 words or more.
- All relative Markdown links point to files that exist.
- The static site's local links and stylesheet resolve.
- No unfinished task notes or filler text remain.
- The LICENSE copyright line matches the required text.
- The README has a Usage section with copy-paste commands and credits Asdale Dynamics, LLC.

## Contributing

Small, practical improvements are welcome. Keep the tone warm and plain. Do not add protected health information, member data, or secrets. If you add a guide, include a printable companion and a link back to the verification chapter.

## License

MIT. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

Built and maintained by [Asdale Dynamics, LLC](https://dylanasdale.github.io).
