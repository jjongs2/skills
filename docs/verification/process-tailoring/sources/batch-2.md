# Reference facts, batch 2 (checked 2026-12-03)

> Research notes compiled by an AI agent on 2026-12-03 while writing `process-tailoring` 1.0.0. Everything is paraphrased; nothing here is quoted from the sources beyond short phrases. The status the skill relies on is in [`skills/process-tailoring/references/sources.md`](../../../../skills/process-tailoring/references/sources.md). Links to third-party copies of papers were replaced with DOIs before publication.

Status labels:
- **Verified**: confirmed against a primary or high-trust source: the publisher's or standards body's own page, the sample or front matter of the standard itself, the publisher's sample chapter, an official agency page, or the authors' own text.
- **Secondary**: confirmed only through faithful secondary sources, such as peer-reviewed papers that cite the standard, course slides that reproduce the book, reputable vendor explainers, or Wikipedia.
- **Unverified**: no reliable confirmation found.

Everything below is paraphrased.

Access notes:
- WebFetch got HTTP 403 from iso.org, pmi.org and faa.gov. For ISO, the committee.iso.org mirror of the same catalogue record worked, and those links are given.
- Standards text was read from official samples and previews, which contain the foreword, introduction, scope and table of contents. Clause bodies past the preview were not read.

---

## 1. ISO/IEC 29110: Life cycle profiles for Very Small Entities (VSEs)

| Claim | Status | Detail |
|---|---|---|
| VSE definition | **Verified** | A VSE is an enterprise, organization (for example a government agency or non-profit), department or project with **up to 25 people**. Source: the introduction of ISO/IEC 29110-5-1-2:2025, read in the official sample, and the ISO abstract. |
| Generic profile group: four-profile roadmap | **Verified** | The 2025 Basic guide calls itself "the second software profile of a four-profile software engineering roadmap": **Entry, Basic, Intermediate, Advanced**. Part 4 holds the profile specifications for the Generic profile group, and Part 5 holds the guidelines. |
| Applies to any life cycle | **Verified** | The 2025 introduction says the series can be used with any life cycle: waterfall, iterative, incremental, evolutionary or agile. It is meant for VSEs without the expertise to tailor 12207 or 15288. VSEs that do have that expertise are encouraged to use 12207 or 15288 directly. |
| Basic profile has two processes: Project Management (PM) and Software Implementation (SI) | **Verified** | ISO/IEC 29110-4-1:2018 (2nd edition) specifies the Basic profile through the PM and SI processes, selected from 12207 for a single project. The 2025 guide's scope says the same. |
| PM activities | **Verified** (2011 TR) / **Secondary** (2025) | Four activities: **PM.1 Project Planning, PM.2 Project Plan Execution, PM.3 Project Assessment and Control, PM.4 Project Closure**. Seen in a Czech translation of TR 29110-5-1-2:2011 and in Calderón, Ruiz and O'Connor, EuroSPI 2017. The 2025 preview's contents list "PM activities" without names, so the names in the 2025 edition are not checked. |
| SI activities | **Verified** (2011 TR structure, via translation) / **Secondary** (2025) | Six activities: **SI.1 Software Implementation Initiation, SI.2 Software Requirements Analysis, SI.3 Software Architectural and Detailed Design, SI.4 Software Construction, SI.5 Software Integration and Tests, SI.6 Product Delivery**. Taken from the Czech translation of the 2011 TR; the English names are the standard ones. The 2025 edition was reworded, so check exact titles against the purchased text. |
| Basic scope limits | **Verified** | The Basic guide covers VSEs that do not develop safety-critical software, building a single product with a single work team, under an internal or external agreement. |
| **29110-5-1-2 current edition** | **Verified** | **ISO/IEC 29110-5-1-2:2025**, first edition, 2025-02 (approved 2025-02-18), 93 pages. Its title is now "Software engineering guidelines for the generic Basic profile". It is an International Standard and replaces **ISO/IEC TR 29110-5-1-2:2011**, which is withdrawn. New in 2025: conditional tasks replace the old "optional" notation, terms are aligned with 12207 and 15289, and there are informative annexes on A, a support process; B, additional testing tasks; C, accessibility; D, security; E, deployment packages. |
| 29110-5-1-1 (Entry) | **Verified** | ISO/IEC 29110-5-1-1:2025, edition 1, 2025-02. Replaces TR 29110-5-1-1:2012. |
| 29110-5-1-4 (Advanced) | **Verified** | ISO/IEC 29110-5-1-4, edition 1, reached stage 60.00 ("under publication") on 2026-09-04, with publication listed as 2026-12. Replaces TR 29110-5-1-4:2018. It may have appeared this month, so re-check before citing a year. |
| 29110-4-1 (Basic profile specification) | **Verified** | ISO/IEC 29110-4-1:2018, 2nd edition. Replaced the 2011 edition. |
| 29110-1-1 (Overview) | **Secondary** | ISO/IEC 29110-1-1:2024 (catalogue listings). |
| Systems engineering counterpart | **Verified** | The Basic profile for systems engineering is 29110-5-6-2. The 2025 guide points VSEs that build systems to it. |
| **Free availability** | **Verified** / **Unverified** | The ITTF "Publicly Available Standards" site is **closed**. Its page now says ITTF deliverables are available free from the ISO and IEC webstores (verified). Historically, the 29110 TRs, including 5-1-2:2011, were downloadable free through ITTF (IEC webstore listing for the 2011 TR). Whether the **2025 International Standard editions** are free is **unverified**. Resellers (DIN, ANSI, SFS, EVS) sell 5-1-2:2025 at about EUR 260. The ISO catalogue page shows "CHF 0", but it shows the same for 24748-1:2024, which is not free, so that price looks like a rendering artefact. Recommendation: do not tell users the current guides are free; say the older TR editions were, and point to the ISO and IEC webstores' freely available sections. |

URLs:
- https://committee.iso.org/standard/82669.html (5-1-2:2025 catalogue record)
- https://cdn.standards.iteh.ai/samples/82669/53c2b3e0d89b4126aea1556f6bd3c522/ISO-IEC-29110-5-1-2-2025.pdf (official sample: foreword, introduction, scope, contents)
- https://committee.iso.org/standard/85420.html (5-1-1:2025)
- https://committee.iso.org/standard/86299.html (5-1-4, under publication)
- https://cdn.standards.iteh.ai/samples/67223/21df0b1144634f71a5b5492ea714ce01/ISO-IEC-29110-4-1-2018.pdf (4-1:2018 sample)
- https://www.iso.org/standard/51153.html (TR 29110-5-1-2:2011, withdrawn)
- https://webstore.iec.ch/publication/11347 (2011 TR, with the ITTF download note)
- https://standards.iso.org/ittf/PubliclyAvailableStandards/ (ITTF closure notice)
- https://doras.dcu.ie/22016/1/published.pdf (Calderón, Ruiz and O'Connor 2017: PM activities)
- A Czech translation of the 2011 TR on a university course site (link omitted; it is a copy of the standard) (PM and SI activity list; student work)

---

## 2. ISO/IEC/IEEE 24748-1 and 24748-3 (plus 12207 update)

| Claim | Status | Detail |
|---|---|---|
| Current edition of 24748-1 | **Verified** | **ISO/IEC/IEEE 24748-1:2024**, edition 2, published 2024-03-22, 76 pages. It cancels and replaces the **2018** first edition. IEEE board approval was 2024-02-15. No revision is shown as under way. |
| Main changes in 2024 | **Verified** | Adds system-of-systems topics (from 21839, 21840 and 21841), adds interfacing and interoperating systems, updates to match 15288:2023, and adds more recent life cycle models such as **DevOps**. |
| Purpose and relation to 12207 and 15288 | **Verified** | It gives unified guidance on life cycle management that complements the process standards 15288 (systems) and 12207 (software). 15288 and 12207 apply its concepts to their specific processes. It sets a common framework for describing life cycles and their stages, defines the life cycle concept, gives guidance on adapting a life cycle model, and relates these concepts to measurement, project management, risk management and MBSE. 16326 and 24641 also apply its concepts. |
| Life cycle stages | **Verified** (contents) | Clause 5 stages: **Concept, Development, Production, Utilization, Support, Retirement**. Clause 4.3 covers the system life cycle model and stages. Clause 6, "Life cycle model adaptation", includes selecting a life cycle model and a process model, stage adaptation, and adaptation for domains and disciplines. |
| Model types (sequential, incremental, evolutionary) | **Secondary** | The 2018 and 2024 editions discuss sequential (once-through), incremental and evolutionary strategies, and the 2024 edition adds DevOps (foreword). The full model taxonomy in the 2024 body was not read. |
| 24748-3 current edition | **Verified** | **ISO/IEC/IEEE 24748-3:2020**, edition 1, published 2020-10. It replaced TR 24748-3:2011 and gives guidance on applying 12207:2017. It **does not prescribe** a life cycle model or method. Status: the systematic review closed 2026-03-05 and the stage is now **90.92, "to be revised"** (2026-09-08). A successor, **ISO/IEC/IEEE CD 24748-3**, is under development. There is no newer published edition. |
| **New: 12207 has a new edition** | **Verified** | **ISO/IEC/IEEE 12207:2026**, edition 2, published 2026-04 (IEEE board approval 2026-02-12). It replaces 12207:2017, which is withdrawn. Per IEEE's abstract, users combine its stages and processes into a life cycle model of their own, the processes can run concurrently, iteratively or recursively, and it is aligned with 15288:2023. Secondary sources say it expands agile content and Clause 5 key concepts. **Update any reference to "12207:2017" in the skill.** |

URLs:
- https://committee.iso.org/standard/84709.html (24748-1:2024 catalogue record)
- https://webstore.iec.ch/publication/93435 (IEC record)
- https://standards.ieee.org/ieee/24748-1/10942 (IEEE record)
- https://cdn.standards.iteh.ai/samples/84709/8c8517bb5b4d4bb2bc21f5918759e8f5/ISO-IEC-IEEE-24748-1-2024.pdf (official sample: foreword, contents)
- https://committee.iso.org/standard/77698.html (24748-3:2020, to be revised)
- https://committee.iso.org/standard/90219.html (12207:2026)
- https://standards.ieee.org/standard/12207-2026.html

---

## 3. Incremental Commitment Spiral Model (ICSM)

| Claim | Status | Detail |
|---|---|---|
| Book citation | **Verified** | Boehm, Lane, Koolmanojwong and Turner, *The Incremental Commitment Spiral Model: Principles and Practices for Successful Systems and Software Development*, Addison-Wesley, © 2014. ISBN 978-0-321-80822-6. The user wrote "...for Successful Systems and Software"; the publisher's full title ends in "...Systems and Software **Development**". |
| Four principles | **Verified** | (1) Stakeholder value-based guidance; (2) Incremental commitment and accountability; (3) Concurrent multidiscipline engineering; (4) Evidence- and risk-based decisions. These are Part I, chapters 1 to 4, of the book. The book stresses that "principles trump diagrams". |
| Phases | **Verified** | Stage I (Incremental Definition) has the **Exploration** (ch. 6), **Valuation** (ch. 7) and **Foundations** (ch. 8) phases. Stage II (Incremental Development and Evolution) has **Development** (ch. 9) and **System Production and Operations** (ch. 10). In Stage II, Development of increment N+1 runs alongside Operations of increment N. |
| Commitment reviews and risk-based decisions | **Verified** | Each phase ends with a commitment review: Exploration, Valuation, Foundations, Development, then Operations1/Development2 and so on. At each review, stakeholders weigh the **feasibility evidence**, which is treated as a first-class deliverable, gets independent expert review, and has its shortfalls treated as risks. The risk then sets the decision. **Negligible** risk means proceed, possibly skipping the next phase. **Acceptable** risk means proceed. **High but addressable** risk means do more work in the current phase. **Too high or unaddressable** risk means adjust scope or priorities, or discontinue. The book's phased-view figure says each decision point is an opportunity to proceed, merge phases, backtrack or terminate. |
| Related ideas | **Verified** | A risk meta-principle of balance: weigh the risk of doing too little against the risk of doing too much. Also Theory W, the win-win success theorem. Part IV covers ICSM common-case patterns, evidence-based life-cycle management and risk-opportunity assessment. |
| Earlier six-principle version (ICM, around 2007 to 2008) | **Secondary** | The predecessor Incremental Commitment Model listed six principles. Do not mix it with the 2014 four. |

URLs:
- https://ptgmedia.pearsoncmg.com/images/9780321808226/samplepages/0321808223.pdf (publisher sample pages: title, ISBN, contents, principles slide, risk-decision figure)
- https://www.oreilly.com/library/view/the-incremental-commitment/9780132882965/ (book record; returned 403 to fetch)
- https://learning.acm.org/techtalks/icsm (ACM TechTalk by Boehm)

---

## 4. Boehm & Turner risk-based method (Balancing Agility and Discipline, 2003)

| Claim | Status | Detail |
|---|---|---|
| Citations | **Verified** | The book is Boehm and Turner, *Balancing Agility and Discipline: A Guide for the Perplexed*, Addison-Wesley, 2003. **Chapter 5 is titled "Using Risk to Balance Agility and Discipline"** (O'Reilly contents). The article is Boehm and Turner, "Using Risk to Balance Agile and Plan-Driven Methods," *IEEE Computer* 36(6):57-66, June 2003, doi:10.1109/MC.2003.1204376 (Crossref). The full text is paywalled and no legitimate free copy was found. |
| Five steps | **Secondary** (consistent across several course decks reproducing the book's figure, plus a third-party abstract of the paper) | **Step 1, Risk analysis:** rate the project's environmental, agile and plan-driven risks. If the ratings are uncertain, buy information through prototyping, data collection and analysis. **Step 2, Risk comparison:** if agility risks dominate, go risk-based plan-driven; if plan-driven risks dominate, go risk-based agile. **Step 3, Architecture analysis:** if parts of the application fit each branch, architect the application to encapsulate the agile parts. Use risk-based agile in those parts and risk-based plan-driven elsewhere. **Step 4, Tailor the life cycle:** set the overall project strategy by integrating the individual risk-resolution strategies. Tailor the life cycle process around risk patterns and anchor-point commitment milestones. **Step 5, Execute and monitor:** deliver incremental capabilities per the strategy, monitor progress and risks or opportunities, and readjust the balance and process as needed. Feedback loops run between the steps. |
| Book's chapter 5 sections | **Secondary** (library catalogue contents) | The chapter has an overview of the method, then worked examples: agent-based planning systems and a "SupplyChain.com" intermediate application. Its sections include Step 1 risk ratings, Step 2 comparison, Step 4a individual risk-resolution strategies and Step 4b the overall strategy. |
| Example risk lists | **Secondary** (book content as reproduced in course slides) | **Environmental (E):** E-Tech, technology uncertainties; E-Coord, many diverse stakeholders to coordinate; E-Cmplx, complex system of systems. **Agile-specific (A):** A-Scale, scalability and criticality; A-YAGNI, use of simple design or YAGNI; A-Churn, personnel turnover or churn; A-Skill, not enough people skilled in agile methods. **Plan-driven-specific (P):** P-Change, rapid change; P-Speed, need for rapid results; P-Emerge, emergent requirements; P-Skill, not enough people skilled in plan-driven methods. |

Note: Boehm's single-author "Get Ready for Agile Methods, with Care" (*IEEE Computer*, Jan 2002) is a different paper. It covers the planning spectrum and home grounds, not the five steps.

URLs:
- https://www.oreilly.com/library/view/balancing-agility-and/0321186125/ch05.html (chapter title)
- https://api.crossref.org/works/10.1109%2FMC.2003.1204376 (article metadata)
- https://pdfs.semanticscholar.org/5c0f/2b8c2a3167879644ccdea90b8054f660fb1f.pdf (KU EECS810 slides reproducing chapter 5 figure, steps and risk lists)
- https://people.eecs.ku.edu/~hossein/810/Readings/Stu-Workshops/Underwood-agility-vs-discipline.pdf (corroborating deck)
- https://doi.org/10.1109/MC.2003.1204376 (the IEEE Computer article; full text not read)

---

## 5. DORA software delivery metrics and AI findings

| Claim | Status | Detail |
|---|---|---|
| Current metric set: five metrics | **Verified** | dora.dev, last updated 2026-01-05. **Throughput:** change lead time, deployment frequency, **failed deployment recovery time**. **Instability:** change fail rate, **deployment rework rate**. Deployment rework rate is the share of deployments that are unplanned and happen because of a production incident. |
| History | **Verified** | 2014: four measures, with MTTR. 2015: grouped as throughput and stability. **2023:** MTTR was renamed and redefined as **failed deployment recovery time**. **2024:** **rework rate** was added as the fifth metric, and the groups became **"software delivery throughput" and "software delivery instability"**. Recovery time moved into the throughput group. |
| 2024 report (Accelerate State of DevOps 2024, the 10th report) | **Verified** | Google Cloud blog, 2024-10-22: as AI adoption rose, delivery **throughput fell an estimated 1.5%** and **stability fell an estimated 7.2%**. The blog says AI is not a panacea, and that the basics (small batches, robust testing) still matter. The "25% increase in AI adoption" framing is attached in the blog only to the positive findings: documentation quality +7.5%, code quality +3.4%, code review speed +3.1%. Secondary sources also tie the -1.5% and -7.2% figures to a 25% increase; that link was not confirmed in the primary blog. |
| 2025 report ("State of AI-assisted Software Development", published 2025-09-23, about 5,000 respondents) | **Verified** | About 90% of respondents use AI at work. **Unlike 2024, AI adoption now has a positive relationship with throughput, and with product performance, but it still has a negative relationship with stability.** The headline idea is "AI as an amplifier": it magnifies an organization's existing strengths and dysfunctions. The report introduces the **DORA AI Capabilities Model** of seven capabilities. |
| 2025 framing change | **Secondary** | The 2025 report dropped the low, medium, high and elite performance clusters in favour of **seven team archetypes** ("team profiles"). These are built from throughput, instability, team and product performance, individual effectiveness, valuable work, friction and burnout. |
| 2026 report | **Unverified / none found** | dora.dev/research lists 2025 as the newest annual report as of today. |

URLs:
- https://dora.dev/guides/dora-metrics/
- https://dora.dev/insights/dora-metrics-history/
- https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report
- https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report
- https://services.google.com/fh/files/misc/2024_final_dora_report.pdf
- https://services.google.com/fh/files/misc/2025_state_of_ai_assisted_software_development.pdf
- https://dora.dev/research/
- https://redmonk.com/rstephens/2025/12/18/dora2025/ (archetypes; secondary)

---

## 6. NIST SP 800-218 (SSDF) and SP 800-218A

| Claim | Status | Detail |
|---|---|---|
| Current final version | **Verified** | **SP 800-218, SSDF Version 1.1**, final, February 2022 (2022-02-03). It superseded CSWP 13 (2020). |
| Revision in progress | **Verified** | **SP 800-218 Rev. 1, "SSDF Version 1.2"**: initial public draft 2025-12-17, issued under **EO 14306**. Comments closed 2026-01-30. **Still a draft** on CSRC as of today; no final has been announced. A NIST talk on 2026-05-20 lists the draft's main changes: a new **PO.6 Continuous Improvement** practice, a new **PW.10** on robust and reliable updates, expanded examples, and updated mappings to SP 800-53, 800-161 and 800-181. That list comes from a search snippet of the talk and was not read directly. |
| Four practice groups | **Verified** | **PO**, Prepare the Organization; **PS**, Protect the Software; **PW**, Produce Well-Secured Software; **RV**, Respond to Vulnerabilities. NIST says SSDF practices can be added to any SDLC model. |
| SP 800-218A | **Verified** | "Secure Software Development Practices for Generative AI and Dual-Use Foundation Models: An SSDF Community Profile". Final 2024-07-26, with the initial public draft on 2024-04-29. It augments SSDF v1.1 with AI-model-specific practices, tasks, recommendations and notes, and is meant to be used **with** SP 800-218, not alone. Its audiences are AI model producers, AI system producers and acquirers. It was produced under EO 14110. Note that EO 14110 was rescinded in January 2025 (general knowledge, not re-verified here), but the NIST publication remains final and listed. |

URLs:
- https://csrc.nist.gov/pubs/sp/800/218/final
- https://csrc.nist.gov/pubs/sp/800/218/r1/ipd
- https://csrc.nist.gov/news/2025/draft-ssdf-version-1-2
- https://csrc.nist.gov/projects/ssdf
- https://csrc.nist.gov/projects/ssdf/news
- https://csrc.nist.gov/csrc/media/presentations/2026/ssdf-update-and-devsecops-project/20260520-ogata-ssdf-devsecops.pdf
- https://csrc.nist.gov/pubs/sp/800/218/a/final

---

## 7. AAMI TIR45 and IEC 62304

| Claim | Status | Detail |
|---|---|---|
| TIR45 latest edition | **Verified** | **AAMI TIR45:2023**, "Guidance on the use of AGILE practices in the development of medical device software", published 2023-03-15. The first edition was in 2012. |
| FDA recognition | **Verified** | FDA Recognized Consensus Standards database: **TIR45:2023 is recognition no. 13-143**, entered 2025-05-26, **complete** recognition. The earlier TIR45:2012 entry is recognition no. 13-36, entered 2013-01-15. Re-check whether 13-36 has been retired. |
| IEC 62304 does not mandate a life cycle model | **Verified** | IEC 62304:2006 introduction (official sample): the standard does not prescribe a specific life cycle model. Users choose one and map the standard's processes, activities and tasks onto it. It also does not prescribe the name, format or packaging of documentation. Annex A is the rationale and Annex B is guidance. The consolidated current version is IEC 62304:2006+AMD1:2015. |
| Annex B life cycle model content | **Verified** (title) / **Secondary** (content) | Annex B (informative) contains **Table B.1, "Development (model) strategies as defined at ISO/IEC 12207"**. Secondary sources say it lists once-through (waterfall), incremental and evolutionary strategies. |
| IEC 62304 Edition 2 | **Secondary, sources conflict** | Edition 2 widens the scope to health software, replaces the A/B/C safety classes with process-rigour levels, and adds an informative agile annex. Status is unclear. VDE (2026-07-22) says the next CD2 was expected in August 2026. Critical Software claims an FDIS in May 2026 and a forecast of early to mid 2027. Treat it as **not yet published**; the 2006+A1:2015 edition is current. |

URLs:
- https://www.aami.org/standards/aami-tir45
- https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfStandards/results.cfm?title=TIR45
- https://cdn.standards.iteh.ai/samples/11630/3af7c2dc38c8489781331a49a001b0ff/IEC-62304-2006.pdf (official sample: introduction text)
- https://webstore.ansi.org/preview-pages/IEC/preview_iec62304%7Bed1.1%7Den.pdf (Ed. 1.1 preview, listing Table B.1)
- https://www.vde.com/topics-en/health/expertise/iec-62304-edition-2-changes
- https://blog.johner-institute.com/iec-62304-medical-software/software-life-cycle/

---

## 8. DO-178C and DO-330

| Claim | Status | Detail |
|---|---|---|
| Objective-based, no prescribed life cycle | **Secondary** (consistent; the RTCA text is paywalled) | DO-178C (RTCA, December 2011; EUROCAE ED-12C) sets **objectives** per software level and does not prescribe methods or a particular life cycle model. A project must define its own life cycle, including processes, sequencing and **transition criteria**, and show the objectives are met. Sources are Synopsys/Ansys and Wikipedia; FAA AC 20-115D says applicants satisfy the objectives listed in the Annex A tables for the assigned level. |
| Recognition | **Secondary** | FAA **AC 20-115D** (2017-07-21) recognizes DO-178C as an acceptable means, but not the only means, of compliance. EASA AMC 20-115D is harmonized with it. |
| Levels, objectives and independence | **Secondary** | Software levels A to E by failure condition (A catastrophic, B hazardous, C major, D minor, E no safety effect). Objectives, with the number needing independence in brackets: **A 71 (30), B 69 (18), C 62 (5), D 26 (2), E 0**. Independence means the verification is done by someone other than the developer of the item. The required rigour and independence rise with the level. |
| DO-330 tool qualification | **Verified** (EASA CM quoting AC 20-115C) + **Secondary** | **DO-330 / ED-215, "Software Tool Qualification Considerations"**, is a standalone document invoked by DO-178C §12.2. It has its own objectives, activities and life cycle data. DO-178C §12.2.2 defines **three tool criteria**. Criteria 1: tool output becomes part of the airborne software and could insert an error. Criteria 2: an automation tool that could fail to detect an error and whose output is used to eliminate or reduce other processes. Criteria 3: could only fail to detect an error. Criteria combined with software level give **five TQLs** (DO-178C Table 12-1). Criteria 1 gives TQL-1, 2, 3 or 4 for levels A, B, C or D. Criteria 2 gives TQL-4 for A and B and TQL-5 for C and D. Criteria 3 gives TQL-5 at all levels. The other supplements are DO-331 (model-based), DO-332 (object-oriented) and DO-333 (formal methods). |

URLs:
- https://en.wikipedia.org/wiki/DO-178C
- https://ansys.synopsys.com/en-gb/simulation-topics/what-is-do-178c
- https://www.faa.gov/documentLibrary/media/Advisory_Circular/AC_20-115D.pdf (403 to fetch; cited by multiple sources)
- https://www.easa.europa.eu/en/downloads/5818/en (EASA proposed CM-SWAEH-002 Issue 2, 2013: DO-330 called by DO-178C, five TQLs, criteria and level mapping table)
- https://rapitasystems.com/do-330

---

## 9. Disciplined Agile (DA) under PMI

| Claim | Status | Detail |
|---|---|---|
| DA moved from certifications to courses and tools | **Secondary** | PMI repositioned DA in 2025: role-based DA certifications were replaced by courses (DA Foundations, DA Leadership), with parts folded into PMI-ACP. *Choose Your WoW!* (2nd edition) and the online DA Browser remain. DA Foundations sessions are still scheduled in 2026. Confirm details on PMI's public pages before relying on them. |

URLs:
- https://www.pmi.org/events/pmi-training/Disciplined-Agile-Foundations
- https://www.projectmanagement.com/articles/1155147/disciplined-agile--leadership--a-new-direction-for-enterprise-agility


---

## Corrections to feed back into the skill
1. Cite 29110-5-1-2 as **ISO/IEC 29110-5-1-2:2025**, an International Standard, not the 2011 TR. Do not claim the guides are currently free.
2. 24748-1: the current edition is **2024**, which adds DevOps among its life cycle models. 24748-3:2020 is still current but is formally "to be revised".
3. **12207 is now 12207:2026.** 15288 is 15288:2023.
4. ICSM book title ends "...Systems and Software **Development**".
5. DORA: there are five metrics. **Failed deployment recovery time sits under throughput**, and deployment rework rate is new. The 2025 report shows AI positively associated with throughput but still negatively with stability.
6. SSDF: v1.1 is final; v1.2 (SP 800-218r1) is a draft from December 2025.
7. TIR45:2023 is FDA-recognized as no. 13-143.
8. DA: PMI no longer issues new DA certifications. DA continues as courses, the DA Browser and content.
