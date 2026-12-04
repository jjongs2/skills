# Lifecycle layers

Reference for Step 3. A recommendation is a **combination**, one choice per layer, not a single named method. Practice mixes methods; references treat the choice as a spectrum (predictive · hybrid · adaptive) [PMBOK7], and SWEBOK separates life cycle *models* from the *processes* mapped onto them [SWEBOK4]. 12207 itself prescribes no life cycle model [ISO12207-17].

## The five layers

### L1. Lifecycle shape

| Option | Fits when | Source |
|---|---|---|
| **Predictive** (waterfall-like, V-model) | requirements definable up front; scope, cost and risk stable early; safety or regulation weigh in | [PMBOK7], [SWEBOK4] |
| **Incremental** | requirements mostly known but value comes in slices; can still be planned predictively | [SWEBOK4] |
| **Adaptive** (iterative and incremental) | requirements uncertain or volatile; fast feedback available | [PMBOK7], [SWEBOK4] |
| **Exploratory** | the user need itself is unknown; work is experiments with explicit hypotheses | [DA] |
| **Hybrid** | risks are mixed: encapsulate volatile parts adaptively, keep the rest predictive | [BT-RISK], [PMBOK7] |

Whatever the shape, the product passes through the generic life cycle stages (concept, development, production, utilization, support, retirement) [ISO24748-1]; the shape describes how development work is sequenced within them.

V-model is a verification correspondence (each specification level paired with a test level), and can be combined with incremental delivery; choose it in L4 rather than as a shape when that is all that's needed.

### L2. Planning cadence

| Option | Fits when |
|---|---|
| **Fixed iterations** (time-boxes, 1–4 weeks) | team benefits from a planning rhythm; stakeholders can review at a fixed pace |
| **Flow** (pull, WIP limits) | work arrives continuously (operations, support, small product teams); start from the current process and evolve it |
| **Stage gates** (milestones with entry/exit criteria) | external commitments, contracts or regulators expect phase evidence |

Gates and iterations combine: iterations inside phases is a common hybrid.

### L3. Engineering practices

Pick a set; each is independent. Defaults for most verdicts: version control with short-lived branches, automated tests, continuous integration, code review. Optional: test-first, pair or ensemble work, trunk-based development, refactoring budget, architecture spikes. Agent use raises the value of automated tests and explicit acceptance criteria (see the AI element in [`tailoring-catalog.md`](tailoring-catalog.md)).

### L4. Verification and validation rigour

| Level | Contents |
|---|---|
| **Basic** | review by a second person or separate context, automated tests in CI |
| **Structured** | plus documented acceptance criteria, defined test levels, release checklist |
| **Evidential** | plus requirement↔test traceability, independent verification, retained records, formal change control |

Criticality and obligations drive this layer more than any other axis.

### L5. Delivery cadence

**Continuous** (every merge deployable/deployed) · **periodic** (release train, e.g. per iteration) · **milestone** (per contract or regulatory release). Bounded by delivery form (interview A4): firmware and on-prem deliveries rarely support continuous delivery to users even when integration is continuous.

## Naming the combination

After choosing the five layers, attach the nearest established name so the team can find literature. Name it as "closest to", never "is":

| Combination (typical) | Closest named method |
|---|---|
| adaptive + fixed iterations + basic/structured | Scrum (+ XP practices) |
| adaptive or incremental + flow | Kanban; DA Lean lifecycle [DA] |
| adaptive + flow or iterations + continuous | DA Continuous Delivery lifecycles [DA]; DevOps [SWEBOK4] |
| exploratory | DA Exploratory (Lean Startup) [DA] |
| predictive + stage gates + evidential | Waterfall with V-model verification [SWEBOK4] |
| hybrid: fixed iterations inside stage gates, evidential V&V | iterations within a phase-gated plan; in medical software see AAMI TIR45 [TIR45]; with risk-based go/no-go at each gate, ICSM [ICSM] |
| hybrid + risk-driven commitment reviews | Spiral [SWEBOK4]; Incremental Commitment Spiral Model, whose commitment reviews proceed, rework, rescope or stop by the risk of going on [ICSM] |
| very small entity (up to 25 people), wanting a light standard-based baseline | ISO/IEC 29110 Basic profile: project management + software implementation [ISO29110] |

## Framing with Cynefin [CYNEFIN]

A sense-making aid for L1, not a lookup table. Ask which kind of situation dominates the work: *clear* (known answers), *complicated* (answers found by expert analysis), *complex* (answers only emerge by probing). Complex work favours adaptive or exploratory shapes with safe-to-fail experiments; complicated work tolerates more up-front analysis. Parts of one project often sit in different domains, which is itself an argument for a hybrid.

## Alternative and brownfield options

- Present **one primary and one alternative** combination. The alternative states what it gains, what it costs, and the condition under which it would win (mirror the counterfactual).
- **Brownfield**: always include *keep current process + minimal deltas* as an option. Changing how a working team works has a cost of its own; start from what the team does now and evolve it.
- **Several teams** on one product: say that scaling frameworks (team-of-teams lifecycles, e.g. DA Program [DA]) need a separate assessment; tailor one shared process for the scope the user chose (one team, or all teams in the repository), and keep cross-team coordination to integration points and roles.
