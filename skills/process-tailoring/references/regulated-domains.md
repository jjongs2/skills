# Regulated domains

Reference for Steps 2–4, read when interview A3 names an obligation or A2 ≥ essential funds.

List checked 2026-12. **This is a prompt to consult the original, never a compliance mapping.** Every output that relies on this file says so, names the obligation, and leaves a sign-off field for a named human responsible for quality or regulatory affairs.

## How an obligation acts on the process

In the tables, *What it constrains* / *Typically constrains* is background for the conversation; the elements to lock are the default set below plus the *Extra locks* column, nothing else.

Obligations constrain **evidence**, not sequence. The safety standards below do not prescribe a waterfall; they require that certain activities happen and leave records. So:

1. Leave the lifecycle choice open (L1–L3 in [`lifecycle-layers.md`](lifecycle-layers.md)).
2. Raise L4 (V&V rigour) to at least *structured* (audits of change management and security) or *evidential* (safety, medical, aviation). L4 takes only the three values in [`lifecycle-layers.md`](lifecycle-layers.md); express anything extra as element decisions.
3. **Lock** the catalogue elements the obligation constrains: they may be adopted, modified upward or added, never omitted or lightened below the obligation.
4. Name the obligation in the tailoring record, with the locked elements and the sign-off field.

Default locked elements for every obligation, listed below or not: E04 verification gates, E05 configuration and release, E06 risk management, E11 traceability and records. Add the elements listed per obligation below, and ask the user whether the obligation names further required activities or deliverables.

Locks survive the user's choices. If the user picks a combination or decision that would lighten a locked element, keep the lock, say which obligation requires it, and record both the user's choice and the lock.

## Safety

| Obligation | What it constrains | Extra locks | Status notes |
|---|---|---|---|
| **Medical device quality system and market access**: ISO 14971 risk management, ISO 13485 / FDA quality system requirements, EU MDR | risk management file, design controls, design history, post-market feedback | E06, E10 | pointer only; usually applies together with IEC 62304 |
| **IEC 62304** medical device software [IEC62304] | development planning, requirements, architecture, design, unit/integration/system verification, release, maintenance, risk management (with ISO 14971), configuration management, problem resolution; rigour scales with software safety class A/B/C | E03, E10 (problem resolution) | does not prescribe a lifecycle model; agile use is described in AAMI TIR45:2023, FDA-recognised [TIR45]; edition 2 is in draft and is reported to replace classes A/B/C with two rigour levels |
| **ISO 26262** road vehicles, part 6 software [ISO26262] | software safety requirements, architecture, unit design and verification, integration, testing; requirements depend on ASIL (A–D, QM) | E03 | V-model is the reference phase model; tailoring is possible within the standard; next edition in progress |
| **Machinery and functional safety**: ISO 13849-1 (performance levels), IEC 62061 and IEC 61508 (SIL), EU Machinery Regulation 2023/1230 | safety requirements specification, verification and validation of safety functions, software development rigour by PL/SIL, documentation for conformity assessment | E03, E08 (independence at higher PL/SIL) | pointer only; not verified by this skill's fact check |
| **DO-178C** airborne software [DO178C] | objectives with evidence by software level A–E; independence required for more objectives at higher levels; MC/DC coverage at level A | E03, E08 (independence) | objective-based; agile is possible within its objectives; tool qualification per DO-330 (levels TQL-1 to TQL-5) |

## Finance, privacy, security, AI

Pointers only. The fact check behind this skill did not verify their content; consult the original and the organisation's compliance function.

| Area | Examples | Typically constrains | Extra locks |
|---|---|---|---|
| Payments and finance | PCI DSS; Korea Electronic Financial Supervisory Regulation (전자금융감독규정); EU Digital Operational Resilience Act; SOX for financial reporting systems | E05 change control and segregation of duties, E09, E10 incident handling, E11 records | E09, E10 |
| Privacy | Korea Personal Information Protection Act (개인정보 보호법); EU GDPR | E09, E13 data entering agent context, E11 processing records | E09, E13 |
| Security certification and audit | Korea ISMS-P; SOC 2; ISO/IEC 27001; EU Cyber Resilience Act; NIS2 | E09, E10 vulnerability handling and reporting, E05 | E09, E10 |
| AI systems | EU AI Act (for products that *are* AI systems) | E02, E04, E11 documentation and testing of the AI system | E02 |

## Public-sector contracts (Korea)

Public-sector system projects follow the Ministry of the Interior and Safety guideline on building and operating information systems (행정기관 및 공공기관 정보시스템 구축·운영 지침, notice 2025-1), which governs procedures, standard deliverables (표준산출물), audit (감리) and secure coding [KR-PUB]. It is a contract and deliverable obligation, not a lifecycle model: treat the required deliverables as E15 contract deliverables and E11 records, and ask the user for the contract's deliverable list. Methodologies such as 마르미 and the eGovFrame are references the contract may name; the fact check did not confirm that any single methodology is mandated.

## When an obligation applies, the output must

- state the obligation and the locked elements in PROCESS.md and the tailoring record;
- state that the skill's output does not establish compliance;
- include a sign-off line for the responsible human;
- in E13, restrict agents to drafting for evidence artefacts, and raise the tool-qualification warning for life-critical work.
