# Run Reports: Faster Drafts, Same Facts

Run reports are the quiet part of volunteering that follows you home. The call ends, the truck is washed, and then there is a screen or a paper form waiting for a narrative that is clear, factual, and complete. A rushed report is hard to read. A thin report leaves the next person guessing. A report with the wrong detail can follow the department for years.

This guide is about using AI to make the writing easier without changing the facts. It is education only. It is not medical advice, legal advice, or a substitute for your department's reporting system, your protocols, your medical director, or your records policy. The report of record is the one you submit through the official system your department uses. An AI draft is scratch paper.

The goal is simple: get a clean first draft faster, catch missing details, and keep patient information out of the chat. You still decide what is true. You still submit the final version. You still follow your protocols.

## The report is the record

A run report is not just a memory aid. It is a record that may be read by your medical director, your billing office, your quality-improvement team, an attorney, an insurer, or a state reviewer. Different departments use different systems and different retention rules, so verify the specifics locally. The general principle is stable: write it as if someone who was not there will need to understand exactly what happened.

That changes how you use AI. You are not asking the tool to invent a story. You are asking it to help you express facts you already have in plain, neutral language, and to help you notice what is missing. The tool is a writing coach and a checklist, not a witness.

## The data fields are not the narrative

A run report has two halves. One half is the structured data: times, response codes, patient disposition, procedures, and the codes your system requires. The other half is the narrative that explains what happened. AI can help with the second half. It should not choose codes or fill required fields for you.

The definitions for those fields come from your official reporting system, your state codebook, or the national standard your department uses. Those documents change. An AI answer about a code may be outdated or simply wrong. If you need help understanding a field, paste the public field definition and ask for a plain-English explanation, then check the original.

A safe prompt:

> Explain this field definition in plain English and give me one example of how a department might use it. Do not choose a code for a specific run. Do not invent a definition. Definition: [paste public field definition].

A useful rule: **AI may explain a field; it may not assign a value.** The value belongs in the official system, chosen by a trained person from the current codebook.

## What AI can and cannot do for a run report

| AI can help with | AI must not do |
| --- | --- |
| Rewriting de-identified notes in plain, neutral language | Receive names, dates of birth, addresses, run numbers, or other identifiers |
| Turning a rough timeline into a readable order | Invent times, findings, interventions, or quotes |
| Generating questions about missing details | Decide what care was needed or given |
| Checking a draft for jargon, blame, or speculation | Replace the official report or the reviewer's judgment |
| Building a department QA checklist | Certify that a report is complete, legal, or compliant |
| Creating a de-identified training case study | Turn a real patient into a public story without approval |

If a task appears in the right column, stop. The tool is not the right helper for it.

## The privacy line

The rule from the first guide applies with extra force here: no patient information in a general AI chat. That includes:

- Names, initials, dates of birth, ages combined with other details, and addresses.
- Run numbers, incident numbers, and dispatch times that could be matched to a record.
- Names of hospitals, clinics, care facilities, schools, or workplaces when combined with a patient.
- Rare details that make a person identifiable, even without a name.
- Photos, scans, or screenshots of a report.
- Insurance numbers, billing details, and family contact information.

A de-identified note is not a note with the name crossed out. It is a note where the identifying details are replaced with generic descriptions, and the rare details are changed enough that the person cannot be recognized. When in doubt, change more. De-identification is a privacy habit, not a legal opinion; follow your department privacy officer and retention rules.

Safe example:

> Adult patient found seated on the floor at a private residence after a reported fall. Family present. Patient was alert and speaking. Transported for further evaluation. No names or addresses included.

Unsafe example:

> An exact age, a full name, a street address with an apartment number, the name of the family member who called, and the receiving hospital — all in one note.

The unsafe version is specific in ways that identify a person. The safe version gives the AI enough language to work with and nothing that belongs in a chat.

A practical de-identification test:

1. Remove every name, including family, bystanders, and staff.
2. Remove exact dates, ages, addresses, and run numbers.
3. Replace the location with "a private residence," "a business," or "a roadway."
4. Remove or generalize rare details, such as a specific occupation, a unusual object, or a distinctive vehicle.
5. Read it once more and ask: could a neighbor recognize this person? If yes, change it again.

If you cannot de-identify a note without losing the point, do not use AI for that note. Write it directly in the official system.

## A safe seven-step workflow

Use the same workflow every time. It is short enough to become a habit.

### Step 1: capture the facts first

Before you open a chat, write the facts in your own notes or in the official system: times, dispatch information, arrival, scene description, people present, what you observed, what you did within your scope, how the patient or situation changed, transport or disposition, and who was notified. Facts first, prose second.

### Step 2: de-identify the note

Run the de-identification test. Replace names and specifics. Keep the sequence and the observations, not the identity.

### Step 3: ask for a plain-language rewrite

Use a prompt that limits the AI to rewriting, not adding. Ask it to preserve every fact and flag anything it is unsure about.

### Step 4: compare line by line

Read the AI draft beside your de-identified note. Cross out anything the AI added. Restore anything it dropped. If a sentence is smoother but less accurate, choose accurate.

### Step 5: run the completeness checklist

Use the QA checklist in this guide or the printable version in `templates/run-report-checklist.md`. Look for missing times, unclear sequence, unexplained abbreviations, and conclusions without facts.

### Step 6: restore the real details in the official system

Put the verified, de-identified language back into the official report with the real names, times, and identifiers in the approved system. Do not paste the AI draft directly into the final record without this step.

### Step 7: have a human review when required

Follow your department's review policy. A second reader catches contradictions, omissions, and language that sounds like a conclusion instead of an observation.

## A de-identified example

Here is a rough note that has already been de-identified:

> Dispatched 14:02 for a fall. Arrived 14:09. Found adult seated on floor in living room. Patient said slipped while standing. Alert, talking. No obvious injury seen. Family in room. Moved to cot with help. Left scene 14:31. Arrived facility 14:52. Handoff given.

A plain-language rewrite prompt:

> Rewrite the de-identified note below in clear, neutral, chronological language for a run report. Keep every fact. Do not add findings, times, treatments, or quotes. Do not give medical advice. Use short sentences. If something is unclear, ask me a question instead of guessing. Note: adult patient, private residence, no identifiers. Note: [paste de-identified note].

A useful output might read:

> At 14:02, the crew was dispatched for a reported fall. The crew arrived at 14:09 and found an adult patient seated on the floor in the living room. The patient stated they slipped while standing. The patient was alert and speaking. No obvious injury was observed. Family members were present in the room. The patient was moved to the cot with assistance. The crew left the scene at 14:31 and arrived at the receiving facility at 14:52, where a handoff was given.

Notice what did not happen. The AI did not add a diagnosis. It did not say the patient "denied pain" unless that was in the note. It did not change the times. It did not invent a mechanism beyond what the patient said. That is the standard.

If the AI adds "the patient was cooperative" and your note does not say that, remove it. If it writes "no injuries were found" and your note says "no obvious injury seen," use your wording. Small changes in a report can matter.

## Prompt library for run reports

These prompts are written for de-identified text only. Keep the original note in front of you and compare every line.

### 1. Plain-language rewrite

> Rewrite this de-identified run note in clear, neutral, chronological language. Keep every fact and the original order. Do not add findings, times, treatments, diagnoses, or quotes. Do not give medical advice. Use short sentences. List any place where the note is ambiguous instead of guessing. Text: [paste de-identified note].

### 2. Missing-detail questions

> Read this de-identified run note and list the questions a reviewer might ask about missing details. Group them by time, scene, observations, actions, and disposition. Do not invent answers. Do not suggest medical care. Just give me a checklist of questions to answer from my own memory and records. Text: [paste de-identified note].

This is one of the safest and most useful prompts. It turns the AI into a question generator instead of a author.

### 3. Timeline consistency check

> Check this de-identified note for timeline problems: times out of order, gaps that are not explained, or statements that conflict with each other. Quote the sentences involved. Do not change the times. Do not add events. Text: [paste de-identified note].

### 4. Jargon and blame check

> Review this de-identified note for jargon, blame, speculation, and vague language. Suggest plain-language replacements that keep the facts. Do not add details. Do not soften a fact into something inaccurate. Text: [paste de-identified note].

### 5. Department QA checklist

> Build a one-page run report QA checklist for a volunteer fire and EMS department. Include items for times, dispatch and arrival, scene description, observations, actions within scope, disposition, handoff, signatures, and narrative clarity. Keep it generic and educational. Do not include medical advice or state-specific rules. Mark anything that must be verified with our medical director or state office.

### 6. De-identified training case

> Turn this fully de-identified run summary into a short training case study for a volunteer crew. Remove any detail that could identify a person or place. Focus on documentation lessons, not clinical treatment. End with three discussion questions about report quality. Do not present the case as medical guidance. Text: [paste de-identified summary].

Use prompt 6 only with approval from your training officer and only after a careful de-identification pass. A training case is still a record of a real event, even when the name is gone.

## The run report QA checklist

A good report is complete, clear, and consistent. Use this list before you submit. The printable version is in `templates/run-report-checklist.md`.

### Times and dispatch

- [ ] Dispatch time, en route time, arrival time, departure time, and facility arrival time are present and in order.
- [ ] Any delay is explained by a fact, not a guess.
- [ ] The time source is consistent across the report.

### Scene and people

- [ ] The location is described in a way that is useful without exposing private details in a draft.
- [ ] The people present are identified by role, not by unnecessary personal details.
- [ ] The scene description matches the observations in the narrative.

### Observations

- [ ] Observations are separated from conclusions.
- [ ] The report says what was seen, heard, and reported, not what the writer assumed.
- [ ] Quotes, if used, are accurate and necessary.
- [ ] The report does not include a diagnosis the writer is not qualified to make.

### Actions and scope

- [ ] Actions are described within the writer's scope and protocol.
- [ ] The report does not claim a treatment that was not given.
- [ ] The report does not omit a significant action that was taken.
- [ ] Medical content follows the department's protocol and medical direction, not an AI suggestion.

### Disposition and handoff

- [ ] The disposition is clear: transported, refused, released, or other local category.
- [ ] The receiving facility or handoff person is identified as required by local policy.
- [ ] The handoff is documented.
- [ ] Refusals and against-advice situations are documented according to local policy.

### Narrative quality

- [ ] The narrative is chronological and uses plain language.
- [ ] Abbreviations are standard for the department or spelled out.
- [ ] The report avoids blame, emotion, and speculation.
- [ ] The report avoids copying and pasting text that does not match this run.
- [ ] The report is free of contradictions.

### Signatures and submission

- [ ] Required signatures and credentials are present.
- [ ] The report is submitted through the official system.
- [ ] The report is filed according to the department's retention policy.
- [ ] A reviewer has checked it if local policy requires review.

## Common run report errors

**Speculation.** "The patient probably fell because of the rug." If the patient did not say that and you did not observe it, leave it out or attribute it clearly: "The patient stated they tripped on the rug."

**Diagnosis by the writer.** "The patient was dehydrated." Unless your scope and protocol support that assessment, describe what you observed and what you did. Follow your documentation standards.

**Blame.** "The family was not helpful." This adds judgment without a fact. Describe what happened: "Family members remained in the room and spoke with the patient."

**Copy-paste drift.** A sentence from the last report that does not fit this one. Read every line as if it were new.

**Missing times.** A narrative without times is hard to review. Put the key times in the report and keep them consistent.

**Jargon.** "Pt c/o SOB, DIB, ambulated to cot." Some departments accept standard abbreviations. If yours does, use them consistently. If not, write it out. The goal is clarity for the next reader.

**Unclear pronouns.** "He said she was fine." Who is he, and who is she? Use roles or names as local policy allows.

**Conclusions without facts.** "The scene was safe." What did you check? "The scene was checked for hazards before entry" is more specific.

**Too much detail about the wrong thing.** A page about the weather and one line about the patient is not balanced. Focus on the facts a reviewer needs.

## Medical content and the protocol boundary

Run reports often contain medical information. This guide does not tell you what to assess, document, or do. Those decisions belong to your protocols, your medical director, and your local EMS system.

The AI boundary is equally clear. AI can help you write a clearer sentence about a fact you already have. It cannot tell you what care to provide, what a symptom means, or what diagnosis to document. If a prompt starts to turn into a clinical question, stop and use your protocol.

A safe rule: **AI may edit the language of a de-identified note; it may not add clinical content.** If the AI suggests a finding, an intervention, or an interpretation, treat it as a question for you to verify, not a fact to paste.

## Plain language without losing precision

Plain language is not vague language. It is clear about who, what, when, and where. A few habits help.

- Prefer short sentences. One fact per sentence is easier to review.
- Use the active voice when it is accurate: "The crew applied oxygen" rather than "oxygen was applied."
- Name the actor when it matters: "The patient refused" is different from "transport was refused."
- Keep the sequence visible with times or clear transitions.
- Replace vague words like "stable" with the observations that support them, following your local documentation standards.
- Avoid adjectives that carry judgment: "difficult," "uncooperative," "frequent flyer." Describe behavior instead.

An AI can suggest plainer wording, but you decide whether the new sentence is still true. A smoother sentence that loses a fact is not an improvement.

## Using de-identified runs for training

De-identified runs can be powerful training material. They let a crew talk about documentation, communication, and decision-making without exposing a patient. But they require care.

- Get approval from your training officer and follow your department's policy.
- Remove names, dates, locations, run numbers, and rare details.
- Change details that are not essential to the lesson.
- Do not post the case publicly or in a group chat.
- Do not turn the case into clinical guidance.
- Focus the discussion on documentation and process, not on judging the crew.
- Keep the case in the training folder with a note on how it was de-identified.

A prompt for a discussion case:

> Create a short documentation discussion case from this fully de-identified summary. Focus on report clarity, timeline, and handoff. Do not include clinical treatment advice. End with three questions about what a reviewer would want to know. Text: [paste de-identified summary].

Then review the case yourself. If any detail could identify the person or the call, remove it.

## The group-chat handoff

Group chats are convenient and risky. Do not discuss patient details, run numbers, or report content in a general group chat. If you need help with a report, use the official system, a secure department channel, or a direct conversation with the person who is authorized to help.

A safe group-chat message sounds like this:

> "I have a report question about documentation wording. Can I call you in ten minutes?"

An unsafe message sounds like this:

> "Did anyone else think the patient on the fall call last night was confused? I can't remember what we wrote."

The first asks for help without exposing a person. The second shares identifying and clinical details in a place that may be archived, forwarded, or seen by people who should not have access.

## No-overclaim review of your report process

Do not describe your report as "AI-reviewed," "AI-certified," or "compliant" just because a tool helped with wording. AI is not a reviewer of record. If your department uses a second-reader process, describe it accurately: "Reviewed by Lt. Chen before submission." That is a fact. "AI-verified" is not.

The same rule applies to training and grants. A tool can help you draft a checklist. It cannot certify that the report meets a legal, medical, or accreditation standard. The signature belongs to a person.

## Retention and records

Keep reports and related records for as long as your state, department, and legal counsel require. When in doubt, keep them longer and ask before deleting. Do not store report drafts, de-identified notes, or screenshots in a personal AI chat history. Use the official system and the department's approved storage.

If you use AI for a de-identified draft, delete the chat when you are done if the tool allows it, and do not rely on the chat as a record. The official report is the record.

## A weekly run-report habit

You do not need a big process. A small habit prevents most problems.

- **After each call:** capture the facts while they are fresh.
- **Before submission:** run the QA checklist.
- **Once a week:** review one de-identified report as a documentation exercise.
- **Once a month:** look for patterns, such as missing times or vague dispositions, and share one improvement tip with the crew.
- **Once a quarter:** check your retention and review process with the officer team.

A crew that talks about reports for ten minutes a month gets better faster than a crew that only talks about them after a problem.

## Run report checklist

- [ ] I captured the facts before drafting.
- [ ] I removed all identifiers before using any AI tool.
- [ ] I asked the AI to rewrite, not invent.
- [ ] I compared every line to my notes.
- [ ] I ran the completeness checklist.
- [ ] I followed my protocol and medical direction for all clinical content.
- [ ] I restored the real details in the official system.
- [ ] A human reviewed the report if local policy requires it.
- [ ] I did not call the report "AI-verified" or "compliant."
- [ ] I deleted any de-identified chat draft when finished, if the tool allows it.

## The bottom line

AI can make a run report easier to read, but it cannot make it true. You are the witness. You are the writer of record. Use the tool to clear the fog, then put the facts back where they belong: in the official report, in plain language, with a human signature.

Continue to [Verify Before You Trust: NFPA, State Rules, and AI](04-verify-nfpa-and-state.md), or open [the run report checklist](../templates/run-report-checklist.md) and [the source log](../templates/source-log.md).
