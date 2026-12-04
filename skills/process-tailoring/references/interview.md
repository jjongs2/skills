# Interview

Reference for Step 2. Number every question.

## Format rules

- **Language.** Until the user has written something, use the language of their request that invoked the skill; failing that, the dominant language of the repository's docs; failing that, English. Switch to the user's language as soon as they reply in it.
- **Judgement items carry no recommended answer.** Show observable options and let the user pick or describe. A suggested answer anchors the user, and the same model then judges its own suggestion.
- **Facts from the scan are hypotheses.** Present them pre-filled with their evidence window ("git shows 4 human authors in the last 90 days, shallow clone of 50 commits"), and ask for correction.
- One round = all questions whose answers don't depend on another open question. Wait for answers between rounds.
- "Don't know" is a valid answer: record the item as low-confidence and let the judgement say how much it rests on it.
- Ask about the **team**, never rate individuals. Persist only the derived band (see Privacy).
- **Answers between bands.** Criticality takes the higher band (the conservative reading) and notes the other. Every other axis takes the nearer band by the mapping and records `note:` with the spread. If an axis differs by part of the product (e.g. firmware vs app), record a band per part; that difference is itself evidence for a hybrid.

## Round A (always)

**A1. Team size.** Confirm the scan's hypothesis, or ask: "How many people regularly contribute to this product (developers, testers, PO/PM, designers)? Count humans only." Size band by headcount: ≤5 → 1 (3) · 6–17 → 2 (10) · 18–55 → 3 (30) · 56–170 → 4 (100) · >170 → 5 (300).

**A2. Worst realistic defect impact.** "If a defect reached users, what is the worst realistic outcome?"
- users are inconvenienced or use a workaround → comfort
- money is lost but recoverable (refunds, overtime) → discretionary funds
- loss that threatens the business or users' essential money (payments, payroll, trading) → essential funds
- a person could be injured → single life
- many people could be harmed → many lives

**A3. Obligations.** "Does any of the following apply? (several allowed)": a regulation or standard (medical, automotive, aviation, machinery or functional safety, finance, privacy, security certification, public sector), a certification or audit, contractually mandated deliverables or methodology, none. Ask which one by name, and for each, which role signs off on it. Mandatory follow-up whenever A2 ≥ essential funds, or A5 includes personal or payment data. Feeds [`regulated-domains.md`](regulated-domains.md).

**A4. Delivery form.** hosted service the team runs · app/package users install · firmware or hardware co-development · on-premises delivery to a customer · internal tool. If an installed app talks to a backend, ask whether the team runs that backend (it decides E10).

**A5. Data and exposure.** personal data · payment or financial data · internet-facing · none of these.

**A6. Volatility proxies.** Ask all three; together they set Dynamism.
- "In the last quarter, how often did planned scope or priorities change significantly?" weekly or more · about monthly · a few times · rarely · not at all
- "Is it validated that users want this product as currently conceived?" yes, in use · partly · no, still exploring
- "Is there a fixed specification (contract, standard, legacy behaviour to match)?" yes, frozen · yes, but negotiable · no

Map in three moves:
1. History: weekly → 50 · monthly → 30 · a few times → 10 · rarely → 5 · not at all → 1. Use it whenever the team has planning history, with or without a repository.
2. Validation: still exploring → 50 · partly → 30 · yes, in use → 10. Take the **higher** change rate of moves 1 and 2.
3. Specification: frozen → move one band toward the edge (lower change rate); negotiable or none → no change. "Still exploring" stays at 50 regardless.

**A7. AI agents.** "Do people on the team use AI coding agents on this repository, or plan to?" no · individually, by choice · as an agreed part of the workflow · agents run unattended (e.g. in CI or on issues). Anything but "no" makes E13 and the agent section apply. The scan may already show it (agent config files, agent-authored commits): then confirm instead of asking.

**A8. Current way of working** (brownfield only). "In two or three lines: how does work flow today, from request to release? What works, what hurts?" Needed for the *keep current + minimal deltas* option. If the scan shows no recent activity but the team is active, also ask where the work happens (another repository, branch, or an unpulled clone).

## Fast path check

After Round A: if A1 ≤ 5 people, A2 ≤ discretionary funds, A3 = none, and A5 has no payment data, take the **fast path**: skip Round B, adopt the defaults below as stated assumptions, and list them at the checkpoint so the user can correct any of them.

Fast-path defaults: personnel band 2, culture band 2, stakeholder access weekly, colocated or same time zone, no unprecedented technology, little legacy, internal budget without fixed deadline.

## Round B (standard path)

**B1. Method capability (Personnel).** Team-level, never per person.
- "Is there someone who could redesign how the team works, or lead the technical design, in a situation nobody here has seen before?" yes, several · one · no
- "Roughly how much of the team needs step-by-step guidance to follow the team's practices (new joiners, juniors, people new to the stack)?" almost none · some · about a third · most

Map: start from the second answer (almost none → 1, some → 2, about a third → 3, most → 5); then "one" lead adds 1 and "no" lead adds 2, capped at 5. Raise one more band if B5 reports unprecedented technology (skill is relative to difficulty).

**B2. Change response (Culture).** "When the plan changes mid-iteration, what usually happens?" the team re-plans itself the same day · a lead re-plans · it goes through a change request or management approval. And: "Do approvals and sign-offs feel like protection or friction here?" Map: self-organising → 1, lead → 3, formal change control → 4; then "friction" subtracts 1 and "protection" adds 1, within 1–5.

**B3. Requirements access.** "How often can someone who decides requirements answer the team's questions?" daily · weekly · monthly · only at milestones.

**B4. Distribution.** one room · same time zone remote · multiple time zones · multiple organisations.

**B5. Technical risk.** "Anything the team has not built before: new technology, unprecedented scale or performance, many external systems to integrate?" → E-Tech, E-Cmplx, E-Coord.

**B6. Legacy load** (brownfield). "How much of the work is changing old code that is poorly tested or poorly understood?" little · some · most.

**B7. Commitments.** contract type (fixed price · time and materials · internal budget), fixed deadline (yes/no), reporting to a customer, sponsor or management outside the team (yes/no). Under a contract, also ask for the contract's list of required deliverables. Activates conditional catalogue elements.

**B8. Turnover.** "Has anyone key joined or left in the last six months, or is it expected?" → A-Churn.

## Privacy

- Record only bands and the short reason, never who is at what level, never raw proportions. Leave people's names out of the record and of rationale drawn from free-text answers (A8); use roles.
- Never use the label "Level -1" or ask about unwillingness to collaborate.
- The tailoring record is committed to the repository; write nothing there you would not show every teammate and every future hire.
