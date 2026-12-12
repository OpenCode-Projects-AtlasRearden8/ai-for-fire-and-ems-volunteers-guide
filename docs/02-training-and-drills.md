# Training Hours, Study Plans, and Drill Nights

Training is where the admin load and the volunteer's real life collide. You want to keep your skills sharp, your state requires a certain number of hours, and your members have jobs, kids, and a two-hour round trip to the station. The result is predictable: a burst of training in November, a scramble to find the last four hours, and a binder that does not quite match the spreadsheet.

This chapter shows how to use AI to plan training and drills without pretending the AI is your training officer. The pattern is the same as the first chapter: draft with AI, verify with an official source, and let a qualified person sign off. The difference is that training has more moving parts, so the workflow needs a little more structure.

## Start with the requirement, not the tool

Before you build a plan, write down the actual requirement. Not what you remember from last year. Not what a neighboring department does. The actual current rule for your state and your certification level.

For each member category, capture:

- Certification level and expiration date.
- The annual training hours required by your state or certifying body.
- Any topic-specific requirements, such as hazardous materials refreshers, CPR, or bloodborne pathogen training.
- Any online or self-study hours the state accepts.
- Any documentation the state requires, such as a signed roster or a course certificate.
- The deadline and the person who submits the report.

You can use AI to help you build the intake checklist, but the answers must come from your state training office, your certifying body, or your department's official records. This is exactly the kind of fact that AI will guess if you let it. The verification chapter covers this in detail; for now, treat the requirement as a blank you fill from the official source.

A simple way to record it is a one-page table in your `training` folder:

| Member type | Hours required | Special topics | Accepted formats | Proof needed | Deadline |
| --- | --- | --- | --- | --- | --- |
| Firefighter, interior | 24 | Hazmat, SCBA | Classroom, hands-on, approved online | Signed roster | Dec 31 |
| EMT | 24 | CPR, protocol update | Classroom, skills, approved online | Certificate + roster | Dec 31 |
| Probationary member | 32 | Orientation, safety | Classroom, hands-on | Signed roster + checkoffs | 12 months |

The numbers above are examples. Replace them with what your state actually says. The point is to have one page that everyone can see, instead of five people remembering five different versions.

## The training log that actually gets used

A training log fails for three reasons: it has too many columns, nobody knows who owns it, and it lives in a format that cannot be printed or searched. Fix all three.

Use a simple table with these columns:

- Date.
- Member name or member ID.
- Topic.
- Hours.
- Format: classroom, hands-on, online, drill, or self-study.
- Instructor or lead.
- Verification: roster, certificate, or sign-in sheet.
- Notes.

That is eight columns. Resist the urge to add fifteen more. You can keep a separate roster file for certifications and expiration dates. The log answers one question: who did what, for how many hours, and where is the proof? If a column does not help answer that question, it does not belong in the main log.

The printable version in `templates/training-log.md` uses this structure. Print a stack for the station and keep a digital copy in `training/training-hours-2026.csv` or a shared spreadsheet. If you use a spreadsheet, name one owner. A shared file with no owner becomes a rumor.

A useful AI prompt for setting up the file:

> I run training records for a 22-member volunteer fire and EMS department. Design a simple training log with no more than eight columns that answers: who did what, how many hours, and where is the proof? Give me the column names, a one-line description of each, and a short set of rules for who enters data and when. Do not include patient information or member private data.

Then adapt the answer to your paper and digital workflow. The AI is designing the shape; you are deciding the rules.

## Build the annual training calendar

Once you know the requirement and the log, build a calendar. The goal is to spread the hours across the year so that November is not a crisis. A good calendar has four properties:

1. **Every required topic has a home.** Nothing is left to "we'll cover it later."
2. **The load is uneven on purpose.** You leave room for fundraising season, harvest, holidays, and the months when your call volume spikes.
3. **There is a mix of formats.** Classroom, hands-on, online, and self-study serve different schedules.
4. **There is a buffer.** Leave one or two open slots for make-up sessions, weather cancellations, and new members who join mid-year.

A simple annual planning prompt:

> Act as a training planning assistant for a volunteer fire and EMS department. We have 22 members, two drill nights a month, and a state requirement of 24 hours per member per year. Our busy months are June through August because of fundraising and tourism. Build a 12-month calendar that covers the required topics below, leaves two buffer slots, and keeps each drill night to two hours. Do not invent state rules or claim that the plan meets any standard; mark those items for our training officer to verify. Required topics: [list]. Format: a table with month, topic, hours, format, and a one-sentence note.

The AI will produce a draft. Your training officer adjusts it. Then you publish it where members can see it: a shared calendar, a printed page on the station board, or both. The calendar is not a contract; it is a shared expectation that reduces the "nobody told me" problem.

One caution: do not let the AI decide what is required. Give it the list you verified. Ask it to arrange, not to invent.

## Study plans for individual members

Not all training happens at the station. Some of the most valuable hours happen at the kitchen table: a refresher before a recertification exam, a new EMT reviewing anatomy, a firefighter studying for a promotion, a probational member learning the apparatus. AI is genuinely useful here because it can turn a big textbook into a sequence of small sessions.

### The four-week refresher plan

A four-week plan works well for a 12- to 16-hour refresher. The structure:

- **Week one:** high-level review and a baseline self-quiz. Identify the two weakest areas.
- **Week two:** focused review of the weakest areas, with practice questions after each session.
- **Week three:** mixed practice and a hands-on session with an instructor or experienced partner.
- **Week four:** a full practice test, a review of missed questions, and a light final pass. No new material in the last two days.

The key is retrieval practice. Reading and highlighting feel productive, but answering questions and explaining concepts out loud is what makes knowledge stick. AI can generate practice questions from material the member provides, but the member must check the answers against the textbook or protocol. A generated question with a wrong answer key is worse than no question at all.

A prompt for the plan:

> Build a four-week study plan for a volunteer EMT preparing for a refresher exam. The member works full time and can study in 30-minute blocks, five days a week, plus one 60-minute hands-on session each weekend. Use retrieval practice and spaced review. Do not write medical facts; instead, tell the member which chapter or topic to review in our own textbook. Include a practice-question day on Wednesday and Friday, a review day on Sunday, and a final light day before the exam. End with a printable checklist.

### The twelve-month maintenance plan

For a member who is not facing an exam, a maintenance plan keeps skills from going stale. A good pattern is one short session each week, one hands-on session each month, and one scenario each quarter.

- **Weekly:** 20 to 30 minutes on a single topic, with five practice questions.
- **Monthly:** one hands-on skill session, documented on the log.
- **Quarterly:** one scenario that combines several skills, with a short after-action note.

AI can generate the weekly topic rotation and the practice questions. It cannot substitute for the hands-on repetition. A plan that is all reading is not a skills maintenance plan.

### Study plans for a whole crew

If you are a company officer, you can build a shared plan for the crew. Give the AI the topics, the number of weeks, and the constraint that everyone has different schedules. Ask for a plan where each member can complete the weekly work on their own and the crew comes together for the hands-on piece. Then post the weekly topic in the group chat and use the drill night for the part that needs people in the same room.

A useful rule: **async for knowledge, sync for skills.** Reading, videos, and practice questions can happen on the member's own time. Lifting a ladder, stretching a hose, and running a scenario need the crew.

## Drill night planning that respects the clock

A two-hour drill night has maybe 90 usable minutes after setup, the safety brief, and cleanup. Most drill plans fail because they try to do three things badly instead of one thing well. Pick one primary objective and build the night around it.

A solid two-hour structure:

- **0:00–0:10 — Setup and sign-in.** Equipment staged, roster started.
- **0:10–0:20 — Safety brief.** Hazards, traffic, weather, PPE, stop-the-line authority, medical plan.
- **0:20–0:35 — Demonstration.** Instructor models the skill or walks the scenario.
- **0:35–1:15 — Hands-on rotations.** Two or three stations, small groups, everyone reps the skill.
- **1:15–1:35 — Scenario or discussion.** Apply the skill under a little pressure, then debrief.
- **1:35–1:50 — Cleanup and reset.** Equipment back, notes captured.
- **1:50–2:00 — Short after-action.** What worked, what to change, who owns follow-up.

The safety brief is not optional. Neither is the after-action. They are the parts that turn an activity into training.

A drill planning prompt:

> Help me plan a two-hour drill for 14 volunteer firefighters on ground ladders. We have two engines, a small training yard, and limited space for a full extension. Build a timed outline with a safety brief, a demonstration, two hands-on rotations, a short scenario, and a cleanup block. Include a equipment list, three discussion questions, and a stop-the-line reminder. Do not claim the drill meets a specific NFPA standard; mark that for our training officer to verify. Keep the language plain.

The AI gives you a draft. You walk the apparatus floor with the training officer and adjust for your actual space, staffing, and equipment. A plan that ignores the fact that your ladder truck is out of service is not a plan.

## No-overclaim safety drills

The phrase "no-overclaim" means the drill does not promise more than it delivers. It does not claim to certify anyone, does not claim to meet a standard unless your training officer has verified it, and does not pretend a tabletop discussion is the same as hands-on competence. This matters because volunteers and boards make decisions based on training records, and inflated language can create real risk.

A no-overclaim drill has five markers:

1. **A stated objective** that describes what participants will practice, not what they will "master."
2. **A clear scope** that names what is not covered.
3. **A safety plan** with hazards, PPE, stop-the-line authority, and a medical contingency.
4. **A documentation plan** that records attendance, hours, and skills practiced.
5. **An honest after-action** that names gaps instead of declaring success.

A prompt to pressure-test a draft:

> Review this drill outline for overclaims. List any sentence that promises certification, standards compliance, mastery, or outcomes the drill cannot guarantee. Suggest plain-language replacements that describe what participants actually practice. Also list any safety items that are missing, without inventing department policy.

Run that prompt before you post the drill. It is a cheap way to catch language that sounds impressive but says more than you can support.

A few common swaps make the habit concrete:

| Overclaim | Plain, defensible wording |
| --- | --- |
| "This drill certifies members." | "Members practice the skill and the training officer documents attendance." |
| "Meets NFPA requirements." | "The training officer checks this outline against the edition our department adopted." |
| "Members will master the skill." | "Members complete two rotations and one scenario." |
| "This makes the department compliant." | "This drill adds practice hours to the training file." |
| "Guaranteed safe technique." | "The safety brief covers hazards and stop-the-line authority." |

Use the printable [no-overclaim drill audit](../templates/no-overclaim-drill-audit.md) when a drill will be reviewed by an officer or kept as a record. It turns the five markers into a sign-off page and gives the reviewer a place to note wording changes.

## Tabletop and discussion drills

Not every drill needs apparatus. A tabletop drill can be run in a classroom, a bay, or a kitchen, and it is useful when weather, staffing, or equipment limits the hands-on options. The format:

- Present a short scenario with the facts a crew would have at dispatch.
- Ask the crew to talk through size-up, assignments, communication, and safety.
- Introduce one complication at a time.
- Debrief: what did you assume, what did you miss, what would you do differently?

AI is good at generating scenario cards and complications. It is not good at knowing your local response model. Give it the ground rules: no patient care decisions, no made-up policies, and a clear note that the scenario is fictional.

A scenario prompt:

> Create three tabletop scenario cards for a volunteer fire department. Each card should include a dispatch summary, the first-arriving conditions, two complications to introduce, and four discussion questions. Keep the scenarios fictional and generic: a residential fire, a vehicle crash with a fuel leak, and a shed fire near a fence line. Do not include medical treatment instructions or claim to follow a specific standard. Mark any assumption for the training officer to review.

Then your instructor adjusts the details to match your district. The scenario is a conversation starter, not a script.

## Skill sheets and hands-on checkoffs

A drill is not complete just because people showed up. For hands-on skills, use a short skill sheet with the steps in order, the critical points, and a place for the evaluator to mark "done," "needs practice," or "not yet." The sheet protects the member and the department: it shows what was actually practiced and who observed it.

You can ask AI to turn a list of steps from your own training materials into a clean skill sheet, but it must not add steps or standards on its own. A safe prompt:

> I will paste the steps for a ground ladder raise from our department training packet. Reformat them into a one-page skill sheet with a numbered list, a critical-point column, and a place for the evaluator's initials and date. Do not add, remove, or reorder steps. Flag anything that looks incomplete so I can check the original.

Then compare the output line by line to the packet. If the AI quietly drops a step, you catch it before the sheet goes into a binder. The same pattern works for hose loads, SCBA donning, patient movement, and apparatus checks. The value is the format, not new content.

Keep completed skill sheets in the same `training` folder as the sign-in rosters. When a member asks "have I checked off that skill this year?", the answer should take one search, not a phone tree.

## Documenting hours without losing your weekend

The annual report is where sloppy records become visible. The fix is to document in small batches instead of one giant reconstruction.

A workable rhythm:

- **After every drill:** the lead enters the date, topic, hours, and roster in the log within 48 hours.
- **Monthly:** the training coordinator scans the sign-in sheets into the `training` folder and checks that every sheet has a matching log entry.
- **Quarterly:** reconcile the log against certificates and online course records. Fix gaps while people still remember.
- **Annually:** generate the report from the log, not from memory. Attach the proof.

AI can help with the report format and the narrative summary, but the data must come from your log. A prompt for the annual summary:

> I have a training log with columns for date, member, topic, hours, format, instructor, verification, and notes. Write a short annual training summary for our board using only the totals I provide. Do not invent numbers or trends. Include one paragraph on what went well, one on gaps, and a short table of hours by member type. I will paste the totals next.

Then paste the totals. The AI writes the prose; you check the numbers.

A note on retention: keep the proof as long as your state and department require. When in doubt, keep it longer. Scans are cheap; a missing certificate from three years ago is not.

## Fitting training around fundraising and call volume

A volunteer department's training calendar competes with everything else. Do not pretend it does not. Build the calendar with the real constraints:

- Put lighter training months where your fundraising events land.
- Put hands-on sessions where the weather is reliable.
- Avoid the week of a major community event.
- Build in a make-up night after each quarter.
- Let online and self-study carry some of the load in the busiest months.

AI can help you model the trade-offs. Give it your real constraints and ask for two versions: a balanced plan and a front-loaded plan. Then choose with your officers. The point is not to optimize perfectly; it is to make the conflict visible before it becomes a missed requirement.

## A monthly training checklist

- [ ] Confirm the month's drill topic and objective.
- [ ] Check the drill plan for safety brief, stop-the-line, and cleanup.
- [ ] Post the date, time, and what to bring in the group chat.
- [ ] Print the sign-in roster and the training log page.
- [ ] Run the drill and capture attendance within 48 hours.
- [ ] Scan the sign-in sheet into the `training` folder.
- [ ] Update the log and reconcile any missing entries.
- [ ] Send a one-paragraph after-action note to the officers.
- [ ] Check the next month's calendar and adjust for conflicts.
- [ ] Remind members with incomplete hours of their remaining requirement.

## What good looks like after a year

You will know the system is working when:

- The annual report takes an afternoon, not a weekend.
- You can answer "how many hours does this member have?" in under a minute.
- Every drill has a written objective and a short after-action.
- New members get a study plan in their first two weeks.
- Nobody is surprised by a recertification deadline.
- The training officer can show an auditor the proof behind every hour.

That is the goal. Not a perfect software stack. A calm, defensible record and a crew that keeps getting better.

## Where AI fits, in one sentence

Use AI to draft the plan, generate practice questions, and organize the paperwork; use your training officer, your state office, and official sources to decide what is true and what counts.

Continue to [Grants, Fundraising, Flyers, and Recruitment](03-grants-fundraising-recruitment.md), or keep [the training log](../templates/training-log.md) and [the drill plan](../templates/drill-plan.md) handy.
