# Home grounds and the risk-based judgement

Reference for Step 3 (Judge). Citation keys resolve in [`sources.md`](sources.md).

## Polar profile: five axes [BT-OBS]

Each axis has five bands. Band 1 is the chart's **centre** (agile home ground), band 5 its **edge** (plan-driven home ground). [`interview.md`](interview.md) maps answers to bands.

| Axis | Measures | Band 1 → 5 |
|---|---|---|
| Size | people regularly contributing | 3 · 10 · 30 · 100 · 300 |
| Criticality | loss caused by a defect | comfort · discretionary funds · essential funds · single life · many lives |
| Dynamism | % of requirements changing per month | 50 · 30 · 10 · 5 · 1 |
| Personnel | share of Level 2–3 vs Level 1B method skill | 35/0 · 30/10 · 25/20 · 20/30 · 15/40 (%L2-3 / %L1B) |
| Culture | % of people thriving on chaos vs order | 90 · 70 · 50 · 30 · 10 |

**Reading tendency** [BT-OBS] (a non-binding default, shown to the user beside the verdict):

- every axis near the centre → agile territory;
- every axis near the edge → plan-driven territory;
- mixed → treat each outlying axis as a **risk** to manage, which is the input to the risk method below.

Asymmetries the reading must respect [BT-OBS]:

- **Dynamism**: agile methods cope with low change as well as high; plan-driven methods suffer under high change. Low dynamism alone is weak evidence for plan-driven.
- **Personnel**: plan-driven methods tolerate a weaker skill mix; agile methods need a richer share of Level 2–3 people. Agile home ground has ≥30 % Level 2–3 and no Level 1B; plan-driven works with ~30 % Level 1B given enough Level 3 early on.
- **Personnel is relative to problem difficulty**: the same person is Level 2 on simple work and Level 1A on unprecedented work.
- **Size and criticality** are Cockburn's two factors [COCK-SEL]; count them once, here. The Cockburn grid is used again only for ceremony weight (below).

Method-skill levels [BT-OBS], used internally only (never shown as labels about people):

| Level | Can… |
|---|---|
| 3 | revise a method, breaking its rules, for an unprecedented situation |
| 2 | tailor a method for a precedented new situation |
| 1A | perform discretionary method steps with training |
| 1B | perform procedural method steps with training |

## Risk-based judgement [BT-RISK]

The polar chart screens; this method decides. Run all five steps and write each down.

1. **Rate risks.** For each category, note which apply and how strongly (high / medium / low / n.a.), each with the interview evidence behind it.
   - Environmental: **E-Tech** (technology uncertainty), **E-Coord** (many diverse stakeholders), **E-Cmplx** (complex system of systems).
   - Agile-specific: **A-Scale** (size and criticality beyond agile's reach), **A-YAGNI** (simple design leading to costly rework), **A-Churn** (tacit knowledge lost through turnover), **A-Skill** (too few agile-capable people).
   - Plan-driven-specific: **P-Change** (rapid change), **P-Speed** (need for fast results), **P-Emerge** (emergent requirements), **P-Skill** (too few plan-driven-capable people).
2. **Compare.** If agile-specific risks dominate, lean plan-driven (risk-based). If plan-driven-specific risks dominate, lean agile (risk-based).
3. **Mixed risks → hybrid.** Encapsulate the volatile parts (by architecture or by work stream) and run them adaptively; run the rest predictively. When genuinely in doubt the reference leans plan-driven; say so if you follow or override it.
4. **One strategy.** Every high risk from step 1 gets a mitigation that appears somewhere in the recommended combination or the tailoring decisions.
5. **Monitor and readjust.** Becomes the re-tailoring triggers in the record.

Principle carried into Step 4 [BT-OBS]: **build the method up, don't tailor it down**. Start from the smallest practice set the verdict needs and add elements only where a named risk or constraint earns them.

## Verdict block (write this, in order)

1. Polar profile table: axis, band, evidence (answer or scan fact), confidence.
2. Reading tendency (centre / edge / mixed and which axes are outliers).
3. Risk table from step 1.
4. **Decisive axes or risks** (1–2), named before the verdict.
5. Verdict: the recommended layered combination ([`lifecycle-layers.md`](lifecycle-layers.md)). If it departs from the reading tendency, one sentence on why.
6. **Counterfactual**: "If <axis or risk> became <value>, the verdict would flip to <alternative>."
7. Citations: only keys present in [`sources.md`](sources.md).

## Where an AI agent sits on the axes

The skill's own position, not from the references; label it as such when used.

- **Size**: count humans only. Agents raise throughput, not coordination load among humans; but every agent's output needs a human reviewer, so note reviewer capacity as a constraint.
- **Personnel**: treat an agent as a fast contributor that follows explicit procedure well and tailors method poorly. Heavy agent use therefore raises the value of written procedure (definitions of done, review protocol) even on an agile verdict.
- **Dynamism**: cheap regeneration of code lowers the cost of change for code, not for requirements or for released interfaces.
- **Evidence**: DORA's 2025 report associates AI adoption with higher throughput but lower delivery stability [DORA]. Read this as a reason to keep verification gates (E04) and AI review rules (E13) at least as strong as without agents, not as a reason to avoid agents.

## Ceremony and document weight [COCK-SEL]

Used in Step 4, not in the verdict. Place the project on Cockburn's grid: criticality letter (C comfort, D discretionary money, E essential money, L life; both "single life" and "many lives" map to L) plus team-size column (6, 20, 40, 100, 200, 500, 1000), taking the smallest column at or above the headcount, since each cell means "up to N people" (12 people → 20). Cockburn's principles:

- a larger group needs a larger methodology (more coordination elements);
- a more critical system needs more publicly visible correctness ("density": more reviews, records, verification evidence);
- each step up in weight costs disproportionately;
- face-to-face, interactive communication is most effective, so weight can be traded against communication richness (a colocated team needs fewer written artefacts than a distributed one of the same size).

Use the cell (e.g. `D6`, `E40`) to set each element's weight level (light / standard / heavy) in [`tailoring-catalog.md`](tailoring-catalog.md). Crystal Clear's three required properties [COCK-CC] (frequent delivery, reflective improvement, close communication) are a sound floor for any small-team verdict.
