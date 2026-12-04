# Reference facts for a process-selection / tailoring skill

> Research notes compiled by an AI agent on 2026-12-03 while writing `process-tailoring` 1.0.0. Everything is paraphrased; nothing here is quoted from the sources beyond short phrases. The status the skill relies on is in [`skills/process-tailoring/references/sources.md`](../../../../skills/process-tailoring/references/sources.md). Links to third-party copies of papers were replaced with DOIs before publication.

Compiled 2026-12-03. Everything below is paraphrased. **Verified** means I read the primary text, or a faithful copy of it. **Secondary** means the fact came from a reputable summary but not the original. **Unverified** means I could not confirm it.

**Currency warnings (read first)**
- **ISO/IEC/IEEE 12207:2017 has been superseded** by ISO/IEC/IEEE 12207:2026 (Edition 2). IEEE board approval was 2026-02-12 and publication was 2026-04-15. The new edition is fully aligned with 15288:2023. Cite 2017 only as "the 2017 edition", or move to 2026. Sources: https://standards.ieee.org/standard/12207-2026.html and https://www.iso.org/standard/90219.html.
- **PMBOK Guide 8th edition was published in November 2025.** It has 6 principles and 7 performance domains, and PMI says the 7th edition stays on sale only until 2026-07-08. The 7th-edition facts below are still correct as citations to that edition. Source: https://www.pmi.org/standards/pmbok.
- **IEC 62304 Edition 2 is in draft.** It is reported to replace safety classes A/B/C with two "process rigour levels" and to widen scope to all health software. Sources conflict on its publication date, so treat it as not yet published unless you confirm with IEC. Sources: https://www.vde.com/topics-en/health/expertise/iec-62304-edition-2-changes and https://blog.johner-institute.com/iec-62304-medical-software/iec-62304-2nd-edition-all-areas-of-application-and-changes/.
- **SWEBOK v4.0** is dated 2024. A minor revision labelled v4.0a (2025) is reported but I did not verify it.

---

## 1. Boehm & Turner: home grounds, polar chart, Cockburn levels, 5-step risk method

### Bibliographic (verified or secondary)
- **Book:** B. Boehm & R. Turner, *Balancing Agility and Discipline: A Guide for the Perplexed*, Addison-Wesley, 2003 (August), ISBN 0-321-18612-5, 304 pp. Forewords are by Booch, Cockburn and Pyster. Source: O'Reilly listing https://www.oreilly.com/library/view/balancing-agility-and/0321186125/.
- **Article:** B. Boehm & R. Turner, "Using Risk to Balance Agile and Plan-Driven Methods", *IEEE Computer* 36(6), June 2003, pp. 57–66, DOI 10.1109/MC.2003.1204376. Bibliographic data comes from index records; I could not retrieve the full article text.
- **Companion paper (verified, full text read):** Boehm & Turner, "Observations on Balancing Discipline and Agility", *Proc. Agile Development Conference (ADC'03)*, IEEE, 2003. It contains Figure 1 (the polar chart) and Table 2 (the Cockburn levels). DOI: https://doi.org/10.1109/ADC.2003.1231450
- **Precursor (verified):** B. Boehm, "Get Ready for Agile Methods, with Care", *IEEE Computer*, Jan 2002, pp. 64–69. Its Table 1 gives the agile vs plan-driven home grounds:
  - Developers
  - Customers
  - Requirements
  - Architecture
  - Refactoring
  - Size
  - Primary objective (rapid value vs high assurance)

  DOI: https://doi.org/10.1109/2.976920

### Polar chart: five axes and scale values (verified from ADC'03 Figure 1)
The agile home ground is at the **centre**. The plan-driven (disciplined) home ground is at the **periphery**. Values are listed centre to periphery.

| Axis | Label in the figure | Scale values (centre to edge) |
|---|---|---|
| **Personnel** | % Level 1B / % Level 2&3 | 0/35 → 10/30 → 20/25 → 30/20 → 40/15 |
| **Dynamism** | % requirements change per month | 50 → 30 → 10 → 5 → 1 |
| **Culture** | % thriving on chaos vs order | 90 → 70 → 50 → 30 → 10 |
| **Size** | number of personnel | 3 → 10 → 30 → 100 → 300 |
| **Criticality** | loss due to impact of defects | Comfort → Discretionary funds → Essential funds → Single life → Many lives |

Interpretation from the paper (paraphrased):
- Size and Criticality mirror Cockburn's Crystal factors.
- Culture is symmetric: agile suits a culture that thrives on chaos, plan-driven one that thrives on order.
- Dynamism and Personnel are asymmetric:
  - Agile copes with both high and low change rates; plan-driven prefers low change.
  - Plan-driven can work with both high and low skill mixes; agile needs a richer mix of higher-level skills.
- How to read a profile:
  - All ratings near the centre: agile territory.
  - All ratings near the edge: disciplined approach.
  - Mixed: treat the outliers as risks and manage them.
- The Personnel scale is relative to application complexity. Someone can be Level 2 on simple applications and Level 1A on very complex ones.
- **Home-ground staffing figures:**
  - Agile: at least 30% full-time Level 2/3 experts, and no Level 1B or −1.
  - Plan-driven: 50% Level 3 early and 10% throughout. 30% Level 1B is workable. No Level −1.

### Cockburn method-skill levels, as extended by Boehm & Turner (verified, ADC'03 Table 2)
Boehm & Turner built on Cockburn's three Shu-Ha-Ri levels. They split Level 1 into 1A and 1B, and added Level −1.

| Level | Characteristics (paraphrase) |
|---|---|
| 3 | Can revise a method, breaking its rules, to fit an **unprecedented** new situation. |
| 2 | Can **tailor** a method to fit a **precedented** new situation. |
| 1A | With training, can perform **discretionary** method steps, such as sizing stories to fit increments, composing patterns, compound refactoring and complex COTS integration. With experience, can become Level 2. |
| 1B | With training, can perform **procedural** method steps, such as coding a simple method, simple refactoring, following coding standards and CM procedures, and running tests. With experience, can master some 1A skills. |
| −1 | May have technical skills but is unable or unwilling to collaborate or follow shared methods. |

Guidance from the paper (paraphrased):
- Level −1 people should be moved to other work.
- Level 1B roughly matches the "1975-average" developer. They do well on stable, well-structured disciplined teams but slow down agile teams, especially when they are the majority.
- Level 1A people work on agile or disciplined teams if there are enough Level 2s to guide them. Agilists' claim of about 5 Level-1 people per Level-2 person refers to 1As.
- Level 2 people can lead small, precedented projects. Large or unprecedented projects need Level 3 guidance.

### Five-step risk-based method (secondary: two university course decks summarising the book and the IEEE article; not read in the original)
1. **Step 1: rate the risks.** Rate environmental, agile and plan-driven risks. If uncertain, prototype or collect data. Use the polar chart to visualise. Risk categories:
   - **Environmental:**
     - E-Tech: technology uncertainty
     - E-Coord: many diverse stakeholders to coordinate
     - E-Cmplx: complex system of systems
   - **Agile:**
     - A-Scale: scalability and criticality
     - A-YAGNI: simple/YAGNI design leading to costly refactoring
     - A-Churn: loss of tacit knowledge through turnover
     - A-Skill: not enough agile-capable people
   - **Plan-driven:**
     - P-Change: rapid change
     - P-Speed: need for rapid results
     - P-Emerge: emergent requirements
     - P-Skill: not enough plan-driven-capable people
2. **Step 2a / 2b: pick the dominant approach.**
   - If agility risks dominate, use a **risk-based plan-driven** method.
   - If plan-driven risks dominate, use a **risk-based agile** method.
3. **Step 3: if the risks are mixed, build a hybrid.** Architect the system to **encapsulate the agile parts**. Use risk-based agile inside them and risk-based plan-driven elsewhere. Plan-driven is the safer default when in doubt.
4. **Step 4: write one overall project strategy.** It integrates the mitigation plan for each risk identified in Step 1. A Life Cycle Architecture review is suggested next.
5. **Step 5: monitor and readjust.** Keep monitoring progress, risks and opportunities, and readjust the balance and process. This is akin to agile reflection. The book also frames it as continually improving capabilities.

Sources for the steps:
- https://people.eecs.ku.edu/~hossein/810/Readings/Stu-Workshops/Underwood-agility-vs-discipline.pdf
- https://people.eecs.ku.edu/~saiedian/811/Papers/Stu-Presentations/Agility-vs-Discipline/wishnie-agililty-discipline.pdf

**Not verified:** the exact wording of the steps in the IEEE Computer article. I could not get the full text: IEEE Xplore and O'Reilly returned empty or 403. Do not confuse these with the ADC'03 paper's separate *organisational* adoption steps 1–5, which cover assessment, improvement and handling anomalies.

**Related point (verified, ADC'03 Observation 5):** "build your method up, don't tailor it down". Start from a minimal practice set and add practices only when their cost-benefit is justified.

---

## 2. Cockburn: Crystal family

### Selection grid (verified: Cockburn, "Selecting a Project's Methodology", IEEE Software, Jul/Aug 2000, pp. 64–71)
DOI: https://doi.org/10.1109/52.854070

**Criticality: defects cause loss of...** (from lowest to highest)
- **C** = Comfort: people are inconvenienced and do work by hand.
- **D** = Discretionary money: lost money stays within the range of discomfort, as with invoicing.
- **E** = Essential (irreplaceable) money: a bankruptcy-like effect.
- **L** = Life: people may die, as with power plants, space shuttles or aircraft control.

**Team size columns** (number of people): 1–6, 7–20, 21–40, 41–100, 101–200, 201–500, 501–1,000.

**Cell naming:** a cell is written as criticality letter plus maximum size. For example, C6 is a loss-of-comfort project with up to 6 people, and D40 is a loss-of-discretionary-money project with 21–40 people. A third dimension is the project priority, such as productivity, legal liability or visibility.

**Four principles** (paraphrased):
1. A larger group needs a larger methodology.
2. A more critical system needs more publicly visible correctness, which Cockburn calls greater density.
3. A small increase in methodology size or density adds a relatively large cost.
4. Interactive, face-to-face communication is the most effective.

Corollary: methodology weight can be traded against richness of communication.

### Crystal colours
- **Secondary:** colour indicates methodology "weight", which tracks team size. The commonly cited order is Clear, Yellow, Orange, Red, Maroon (with further, darker colours after that). Criticality is said to be expressed as "hardness".
- **Unverified (sources conflict):** the exact headcount band for each colour. Secondary sources give:

  | Colour | Reported team size |
  |---|---|
  | Clear | 1–6 (or up to 8) |
  | Yellow | 7–20 (or 10–20) |
  | Orange | 21–40 (or 20–50) |
  | Red | 40–80 (or 50–100) |
  | Maroon | 80–200 |

  The safest citable statement is that colours roughly follow Cockburn's 2000 size columns (6/20/40/100/200...). The ADC'03 paper (verified) does mention Crystal Orange as a "balanced" method.

### Crystal Clear properties (verified: Cockburn, *Crystal Clear*, Addison-Wesley 2004, ch. 2 sample)
Source: https://ptgmedia.pearsoncmg.com/images/0201699478/samplechapter/cockburn_ch02.pdf

There are seven properties. **The first three are required**; better teams add the other four to get further into the "safety zone". All except Osmotic Communication apply to projects of any size.
1. **Frequent Delivery:** running, tested code delivered to real users every few months. Cockburn found nothing longer than about four months still safe; two months is safer.
2. **Reflective Improvement:** the team periodically meets to discuss what works and what doesn't, then changes the next iteration.
3. **Osmotic Communication:** information flows into background hearing, normally because the team shares a room. It is the small-team form of "Close Communication".
4. **Personal Safety:** people can speak up without fear of reprisal; it is an early step toward trust.
5. **Focus:** people know their top priorities and get uninterrupted time to work on them.
6. **Easy Access to Expert Users.**
7. **Technical Environment with Automated Tests, Configuration Management and Frequent Integration.**

The whole Crystal family centres on Frequent Delivery, Close Communication and Reflective Improvement. Cockburn presents Crystal Clear as reaching **properties** rather than following procedures.

---

## 3. ISO/IEC/IEEE 12207:2017 (superseded by 12207:2026; see the warning at the top)

Verified from the official sample (front matter, table of contents, clauses 1–3): https://cdn.standards.iteh.ai/samples/63712/0bc6d9107eeb46d88dbc7b628b12cf4b/ISO-IEC-IEEE-12207-2017.pdf. The edition is the first edition, 2017-11.

### Process groups and processes (verified from the 2017 table of contents)
There are **4 groups and 30 processes**.

**Agreement (6.1)**
- Acquisition
- Supply

**Organizational Project-Enabling (6.2)**
- Life Cycle Model Management
- Infrastructure Management
- Portfolio Management
- Human Resource Management
- Quality Management
- Knowledge Management

**Technical Management (6.3)**
- 6.3.1 Project Planning
- 6.3.2 Project Assessment and Control
- 6.3.3 Decision Management
- 6.3.4 Risk Management
- 6.3.5 Configuration Management
- 6.3.6 Information Management
- 6.3.7 Measurement
- 6.3.8 Quality Assurance

**Technical (6.4)**
- Business or Mission Analysis
- Stakeholder Needs and Requirements Definition
- System/Software Requirements Definition
- Architecture Definition
- Design Definition
- System Analysis
- Implementation
- Integration
- Verification
- Transition
- Validation
- Operation
- Maintenance
- Disposal

### Other facts (verified)
- Clause 1.2: "Annex A provides normative direction regarding the tailoring".
- **Annex A is normative.** Its structure is A.1 Introduction, A.2 Tailoring process, A.2.1 Purpose, A.2.2 Outcomes, A.2.3 Activities and tasks.
- Clause 5.5.4 is titled "Tailoring". Annex H (informative) is titled "Application of Agile".
- Clause 1.4: the standard does **not** prescribe a life cycle model or method. Users select a life cycle model and map the processes onto it.
- The processes can be applied concurrently, iteratively, recursively and incrementally (clause 1.3).
- 12207 and 15288:2015 share process purposes and outcomes; they differ in activities and tasks.
- Usage modes: by an organisation, by a project, by an acquirer and supplier, and by process assessors.
- The standard defines "agile development", with the definition taken from ISO/IEC/IEEE 26515:2011.

### Conformance (clause 4)
- **Verified headings:**
  - 4.1 Intended usage
  - 4.2 Full conformance
    - 4.2.1 Full conformance to outcomes
    - 4.2.2 Full conformance to tasks
  - 4.3 Tailored conformance
- **Secondary (Wikipedia) meaning:**
  - Full conformance to tasks: every activity and task requirement of the declared processes is met.
  - Full conformance to outcomes: every required outcome of the declared processes is met, which allows more variation in how.
  - Tailored conformance: clauses are selected or modified through the Annex A tailoring process.
- **Not verified:** the exact clause text.

### Annex A tailoring activities
- **Secondary:** a study deck derived from the INCOSE SE Handbook, which mirrors the harmonised 15288 Annex A. I could not read the 12207 Annex A text itself. The activities are:
  1. Identify and record the circumstances that influence tailoring.
  2. Take due account of the life cycle structures recommended or mandated by standards.
  3. Obtain input from the parties affected by the tailoring decisions.
  4. Make tailoring decisions.
  5. Select the life cycle processes that require tailoring.
- **Unverified (from memory of 15288/12207):**
  - Purpose: roughly "to adapt the processes of the standard to satisfy particular circumstances or factors".
  - Outcome: roughly "modified or new life cycle processes are defined to achieve the purposes and outcomes of the life cycle processes".
  - Final task: selected outcomes, activities or tasks are deleted or modified.
  - Check all of these against the standard before quoting.

---

## 4. SWEBOK Guide v4.0 (verified: full PDF read)

- **Citation:** H. Washizaki (ed.), *Guide to the Software Engineering Body of Knowledge (SWEBOK Guide) v4.0*, IEEE Computer Society, **2024**. It has 18 knowledge areas (KAs).
- **Sources:** https://www.computer.org/education/bodies-of-knowledge/software-engineering. Full text read.
- **New KAs in v4** (stated in the preface): Software Architecture, Software Engineering Operations, Software Security.
- **Other preface changes:** Agile and DevOps are worked into almost all KAs. AI, ML and IoT are added to the foundation KAs.

**The 18 KAs:**
1. Requirements
2. Architecture
3. Design
4. Construction
5. Testing
6. SE Operations
7. Maintenance
8. Configuration Management
9. SE Management
10. **SE Process**
11. SE Models and Methods
12. Quality
13. Security
14. SE Professional Practice
15. SE Economics
16. Computing Foundations
17. Mathematical Foundations
18. Engineering Foundations

### Chapter 10, Software Engineering Process: topic breakdown
1. **Software Engineering Process Fundamentals**
   - 1.1 Introduction
   - 1.2 Process definition
2. **Life Cycles**
   - 2.1 Definition, process categories, terminology. This lists the 12207 groups and processes.
   - 2.2 Rationale for life cycles
   - 2.3 Process models vs life cycle models
   - 2.4 Paradigms for development life cycle models
   - 2.5 Development life cycle models and their engineering dimension
   - 2.6 Management of software life cycle processes (SLCPs)
   - 2.7 SE process management
   - **2.8 Software Life Cycle Adaptation**
   - 2.9 Practical considerations
   - 2.10 Process infrastructure, tools, methods
   - 2.11 Process monitoring and its relationship with the product
3. **Software Process Assessment and Improvement**
   - 3.1 Overview, including PDCA
   - 3.2 GQM
   - 3.3 Framework-based methods
   - 3.4 Assessment and improvement in Agile

### What chapter 10 says (paraphrased)
**Life cycle types.** It distinguishes:
- **predictive**: scope, time and cost fixed early (using PMI's definition);
- **iterative**;
- **incremental**: can still be predictive;
- **evolutionary**;
- **continuous development**.

A life cycle is "open to change" if it allows requirement changes after sign-off.

**Named models:**
- waterfall (document-driven, predictive)
- V-model
- incremental
- spiral (Boehm; evolutionary and risk-driven)
- rapid prototyping
- Unified Process / RUP / OpenUP
- Agile
- DevOps

**Points it makes about Agile:**
- Agile is a mindset of values and principles, separate from practices.
- Agile is not itself a method.
- Agile does not mean "no documents".
- Scaling Agile to large projects remains a challenge.

**Generic life cycle stages:** Concept, Development, Production, Utilization, Support, Retirement. They are not necessarily sequential.

**§2.8 Adaptation.** Each system's distinctive characteristics plus stakeholder needs lead to a specific life cycle. Adaptation means:
- identifying the relevant characteristics;
- selecting the applicable standards or internal documents;
- selecting a development strategy or life cycle model, stages and processes;
- **documenting the decisions and rationale**.

The adapted life cycle need not keep the standard process names or include them all. ISO/IEC 29110 (very small entities) is cited as an example derived from 12207.

**§2.9 Practical considerations.**
- Defining a life cycle means addressing all four process categories.
- Consider product characteristics (needs, size, complexity) and external ones (stakeholders).
- Estimation and measurement are essential.
- Predictive vs Agile debates should rest on realistic measurement.

---

## 5. Supporting frameworks

### PMBOK Guide 7th ed. (PMI, 2021; ISBN 978-1-62825-664-2)
Verified against the published text; cite the book itself. Superseded by the 8th edition (see the warning at the top).

**§2.3 Development Approach and Life Cycle Performance Domain**

Approaches lie on a spectrum from predictive through hybrid to adaptive.
- **Predictive** (also called waterfall): requirements can be defined up front, and scope, schedule, cost and risk are stable early.
- **Hybrid**: a mix of the two. Useful when requirements carry uncertainty or risk, or deliverables can be modularised. It often uses iterative or incremental development.
- **Adaptive**: requirements are highly uncertain or volatile. Iterative and incremental. Agile approaches count as adaptive.

**§2.3.4 Considerations for selecting a development approach**
- **Product, service or result:**
  - degree of innovation
  - requirements certainty
  - scope stability
  - ease of change
  - delivery options
  - risk
  - safety requirements, which push toward predictive
  - regulations, which push toward predictive
- **Project:**
  - stakeholders
  - schedule constraints
  - funding availability
- **Organization:**
  - organizational structure
  - culture
  - organizational capability
  - team size and location. Adaptive approaches favour teams of 7 ± 2 who are colocated.

**Section 3, Tailoring. §3.4 The tailoring process:**
1. **Select initial development approach.** A suitability filter helps here.
2. **Tailor for the organization.** Align with governance and policy. Large, safety-critical or contracted projects may need more oversight. A PMO or VDO may approve.
3. **Tailor for the project.** Consider the product or deliverable, the project team and the culture.
4. **Implement ongoing improvement.** Inspect and adapt through review points, phase gates and retrospectives.

Project-tailoring attributes:
- **Product/deliverable:**
  - compliance/criticality
  - type of product
  - industry market
  - technology
  - time frame
  - stability of requirements
  - security
  - incremental delivery
- **Team:**
  - size
  - geography
  - organizational distribution
  - experience
  - access to customer
- **Culture:**
  - buy-in
  - trust
  - empowerment
  - organizational culture

Minor quirk: the intro refers to §3.4.4 for step 4, but the text numbers it 3.4.3.4.

### Stacey matrix
- **Secondary:** Ralph Stacey's agreement × certainty matrix. Source: https://www.complexsystemsframeworks.ca/framework/stacey-matrix/, citing Stacey, *Strategic Management and Organisational Dynamics*, 3rd ed., 2002.
- **Axes:**
  - degree of agreement among those involved;
  - degree of certainty about cause and effect.
- **Zones:**
  - Simple: close to both.
  - Complicated: one is moderate. This splits into technically rational "political" vs "judgmental" decision-making.
  - Complex: far from both.
  - Chaos/anarchy: very far from both.
- **Secondary:** Stacey later distanced himself from the matrix as an oversimplification.
- **Unverified:** the agile adaptation. Its axes are requirements (close to / far from agreement) vs technology (close to / far from certainty), and it is commonly attributed to Schwaber & Beedle, *Agile Software Development with Scrum* (2002). I could not confirm this from primary text. Cite it as "as adapted in Scrum literature" or check the book.

### Cynefin (Dave Snowden)
- **Secondary:** Wikipedia, citing Snowden & Boone, "A Leader's Framework for Decision Making", HBR, Nov 2007. https://en.wikipedia.org/wiki/Cynefin_framework

| Domain | Response pattern | Practice type |
|---|---|---|
| **Clear** (earlier Known → Simple → Obvious) | sense–categorise–respond | best practice |
| **Complicated** (earlier Knowable) | sense–analyse–respond | good practice |
| **Complex** | probe–sense–respond | emergent practice |
| **Chaotic** | act–sense–respond | novel practice |
| **Confused** (earlier Disorder) | break the situation into parts and assign each to another domain | n/a |

- **Verified, The Cynefin Co. 2020 post:** "Obvious" is being replaced by "Clear". "Disorder" became "Confused", which is split into Aporetic and Confused. https://thecynefin.co/cynefin-st-davids-day-2020-cynefin-framework/
- **Process fit:** this is an interpretation commonly drawn in agile literature, not stated by Snowden as a process rule.
  - Clear: defined or predictive process.
  - Complicated: expert analysis or plan-driven with reviews.
  - Complex: iterative, empirical or agile with safe-to-fail experiments.
  - Chaotic: act first to stabilise.

### Disciplined Agile (DA): "Choose your WoW"
- **Authors and status (secondary):** Scott Ambler & Mark Lines, *Choose Your WoW!* (2nd ed., PMI). PMI acquired DA in August 2019. https://en.wikipedia.org/wiki/Disciplined_agile_delivery
- **The six lifecycles (secondary, consistent across PMI blog posts and Wikipedia):**
  - **Agile:** Scrum-based project lifecycle, with Inception, Construction and Transition phases.
  - **Lean:** Kanban-based project lifecycle.
  - **Continuous Delivery: Agile:** for long-lived product teams that release frequently.
  - **Continuous Delivery: Lean.**
  - **Exploratory:** Lean Startup-based, for when the real user need is unknown; uses experiments.
  - **Program:** a team of teams for very large initiatives. Similar to LeSS, but sub-teams may follow different lifecycles.
- **Guidance on choosing:**
  - **Secondary:**
    - Teams choose their own lifecycle; "one approach does not fit all".
    - Agile needs more skill and discipline than Lean.
    - Program requires solid small-team agile experience first.
    - Teams often evolve from one lifecycle to another.
    - A flowchart suggests an initial lifecycle; Ambler revised it in Nov 2020 to ask about the team's existing agile background.
  - **Unverified:** the exact flowchart questions and branch order. pmi.org returned 403.

---

## 6. Regulated domains: "this domain mandates X; consult the standard"

### Medical device software: IEC 62304:2006 + Amd 1:2015
- Mandates a software life cycle: development planning, requirements, architecture, detailed design, unit implementation and verification, integration, system testing and release. It also mandates maintenance, risk management (with ISO 14971), configuration management and problem resolution.
- How much rigour is required depends on the **software safety class** (secondary: Johner Institute, Wikipedia):
  - **A:** no injury or damage to health is possible.
  - **B:** non-serious injury is possible.
  - **C:** death or serious injury is possible.
- The safety class is distinct from the FDA or EU MDR device class.
- Edition 2 is in draft (see the warning at the top).
- Sources: https://en.wikipedia.org/wiki/Software_safety_classification and https://blog.johner-institute.com/iec-62304-medical-software/safety-class-iec-62304/

### Automotive: ISO 26262 (2018, 2nd ed.)
- Part 6 covers product development at the software level:
  - general topics
  - software safety requirements
  - architectural design
  - unit design and implementation
  - unit verification
  - integration and verification
  - testing of the embedded software
- Clause 4.4 is "ASIL-dependent requirements and recommendations".
- **ASIL A (lowest) to D (highest)**, with **QM** for items with no safety requirement. The ASIL comes from hazard analysis and risk assessment using severity, exposure and controllability (Part 3).
- The ISO page shows ISO 26262-6:2018 confirmed in 2024, with a DIS of the next edition in progress. https://www.iso.org/standard/68388.html
- The ASIL derivation details are standard knowledge and were not re-read in the source.

### Airborne: RTCA DO-178C (2011) / EUROCAE ED-12C
Software level, also called DAL, follows the worst failure condition (secondary: Wikipedia, Wind River):

| Level | Worst failure condition | Objectives (with independence) |
|---|---|---|
| A | Catastrophic | 71 (30) |
| B | Hazardous | 69 (18) |
| C | Major | 62 (5) |
| D | Minor | 26 (2) |
| E | No effect | none |

- Level A requires MC/DC structural coverage.
- Agile is possible only within DO-178C's objectives and evidence. See, for example, https://arxiv.org/pdf/2311.04344.
- Source: https://en.wikipedia.org/wiki/DO-178C. Objective counts were not checked against the RTCA text.

### Korea, public sector
- **행정기관 및 공공기관 정보시스템 구축·운영 지침** (Guideline for building and operating information systems of administrative and public institutions).
  - Ministry of the Interior and Safety notice (행정안전부고시), most recently 제2025-1호. Issued under the 전자정부법 (E-Government Act).
  - Sets procedures and technical criteria across planning, ordering, building, inspection and operation. This includes standard deliverables (표준산출물), audits (감리), and software development security (removing listed security weaknesses in design and source code).
  - Secondary source: https://itwiki.kr/w/행정기관_및_공공기관_정보시스템_구축·운영_지침. Check the official text at law.go.kr.
- **전자정부 표준프레임워크 (eGovFrame):** the government-standard development framework. v5.0 was reportedly developed in 2025. https://mois.go.kr/frt/sub/a06/b04/egovInfra/screen.do
- **마르미 (MaRMI):** ETRI's Korean information-system development methodology, developed from 1995. MaRMI-III is component-based and often called heavyweight, so it usually needs tailoring for small public projects. It is historically the common reference methodology for public SI. https://etri.re.kr/45th/sub05_10.html
- **Unverified:** whether any single methodology is *mandated* today. As far as I could tell, the notice governs process and deliverables rather than prescribing a methodology.

---

## Not verified at all, or only partially
1. Exact text of the Boehm & Turner IEEE Computer 2003 article. The 5 steps come from secondary summaries of the book.
2. Crystal colour-to-headcount bands, and the "hardness" naming for criticality.
3. 12207:2017 Annex A purpose and outcome wording, and the exact text of clause 4. Only the structure, normative status and activity names (via a secondary source) were confirmed.
4. Stacey matrix agile adaptation (requirements × technology) and its attribution to Schwaber & Beedle.
5. The DA lifecycle-selection flowchart's questions.
6. Status and date of IEC 62304 Ed. 2; DO-178C objective counts; whether Korea mandates a specific SDLC methodology.
