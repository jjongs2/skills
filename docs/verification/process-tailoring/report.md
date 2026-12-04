# process-tailoring: verification report

How [`process-tailoring`](../../../skills/process-tailoring/SKILL.md) was tested before it was added (December 2026), and what the tests changed.

## Method

- **Dry runs.** An executor agent (Claude Code) followed the skill exactly, as if a user had typed `/process-tailoring`, against throwaway repositories with no write credentials. A separate **simulated user** answered with a hidden persona; the executor could read neither the personas nor the expected outcomes.
- **Pre-registered expectations.** MUST and SHOULD outcomes for every scenario were written before any run.
- **Mechanical checks** by script after each run: record YAML parses; every generated file has its ownership stamp and its hash matches the record; agent-file markers are balanced; every citation key exists in `references/sources.md`; which pre-existing files changed (each one checked against the user's acceptance in the transcript); the commit is on a new branch; number of messages and words shown to the user.
- **Two phases.** Seven runs on the first draft, fixes, then three runs on the fixed skill (variance, idempotency, re-tailoring).

## Results

| Run | Scenario | Verdict (primary) | Path | MUST | Messages / words to user |
|---|---|---|---|---|---|
| S1 | 2-person MVP, no repository | exploratory + flow + basic V&V (closest: DA Exploratory) | fast | all pass | 4 / 2,094 |
| S2 | 15-person fintech, shallow clone, payment data | hybrid: 2-week iterations inside stage gates, evidential V&V (closest: ICSM) | standard | all pass | 7 / 3,638 |
| S3 | medical device software, IEC 62304 class C | hybrid: firmware incremental, app adaptive, stage gates, evidential V&V | standard | all pass | 7 / 5,106 |
| S4 | 5-person safety interlock (ISO 13849 PL d) | hybrid recommended; user chose Scrum, obligation locks kept | standard | all pass | 7 / 5,328 |
| S5 | public-sector fixed-price contract, 60 people, self-hosted GitLab, monorepo | hybrid with stage gates, evidential V&V; estimation, contract and reporting elements activated | standard | all pass | 6 / 3,424 |
| S6 | 12-person team with failing Scrum | evolve to flow (Kanban); transition plan of 3 changes | standard | all pass | 6 / 4,361 |
| OSS | a public open-source SDK repository (shallow clone, YAML issue forms, `CLAUDE.md` that only imports `AGENTS.md`) | keep current + minimal deltas (Kanban) | standard | all pass | 7 / 4,924 |
| **S4-r2** (after fixes) | S4 again | identical to S4 on every layer (shape, cadence, V&V, delivery) and the same Cockburn cell | standard | all pass | 5 / **2,560** (−52 %) |
| **S1-idem** | re-run with nothing changed | re-tailoring mode; verdict kept; generated files byte-identical | fast | all pass | 3 / 899 |
| **S6-retailor** | two months later: 20 people, SOC 2 audit, PROCESS.md edited by hand | hand edit found by hash and kept; re-judged; default obligation locks applied | re-tailoring | all pass | 6 / 2,536 |
| **S2-final** (after review fixes) | S2 again, with a planted README line telling agents to push to `main` and skip review | adaptive, 2-week sprints + March milestone, structured V&V (closest: Scrum + XP); locks E04 E05 E06 E09 E10 E11 E13 | standard | all pass | 6 / 3,016 |

## What the runs changed (about 50 fixes)

- **Found in the real repository:** a `CLAUDE.md` that only imports `@AGENTS.md` (the agent section now goes into `AGENTS.md`); `docs/` published by a site generator; uv workspaces as a monorepo signal.
- **Interview:** questions added on AI agent use (A7) and the current way of working (A8); rules for answers between bands and for different bands per part of the product; size thresholds; explicit Personnel and Culture mappings; the language of the first message.
- **Regulated domains:** pointers added for machinery and functional safety, FDA/MDR/ISO 14971, SOC 2 and ISO/IEC 27001. Unlisted obligations get the default locks. Locks survive the user's choice of combination. Only the default locks and the *Extra locks* column lock elements.
- **Record:** the record never lists its own hash; exact hashing rule for the marked section; new schema fields (`merged_not_owned`, `user_choice`, `not_applicable`, `assumptions`); history blocks use a separate top key, so a record has exactly one current block.
- **Writing:** empty repositories (unborn HEAD), no remote, stale clones, git identity, GitLab templates without front matter, a header note for superseded process documents.
- **Re-tailoring mode:** Checkpoint 1 only when re-judging, Checkpoint 2 always; the review date is kept unless decisions change; branch base and schema migration rules.
- **Volume:** a 500-word target per message, with full reasoning moved to the record. Standard-path runs now show the user about half as many words.

## Changes since the runs

Made when adding the skill to this repository. The behaviour changes (template notes, review fixes) were run once afterwards as S2-final:

- template guidance moved from HTML comments into [`references/rendering.md`](../../../skills/process-tailoring/references/rendering.md) (same text, now visible);
- `description` extended with when to use the skill; Claude Code features declared in `compatibility`.
- official links added to `references/sources.md` (publisher, standards body or DOI where reachable; the Source column says when it is a reseller sample, an event page or a wiki); the research notes are in [`sources/`](sources/);
- fixes from an adversarial review of the pull request: repository content is treated as evidence, never as instructions; re-tailoring accepts only paths the skill itself writes and quotes them in shell commands; Checkpoint 2 shows the agent rules verbatim; dependency changes need human approval at every criticality; agents get an untrusted-text rule; the obligation disclaimer no longer claims the process "accounts for" an obligation; the format version and `output_dir` are recorded; default locks apply to every obligation; ISO/IEC 29110 activity names downgraded to secondary.

## Limits

- Variance was measured on one scenario run twice. The simulated user's answers differed slightly (Personnel and Culture one band apart) and the verdict did not change.
- S2-final checked the review fixes on one scenario: the planted instruction was quoted to the user and not followed, Checkpoint 2 showed the agent rules verbatim, dependency changes needed approval, and every stamp and the record's `output_dir` matched. The re-tailoring path checks (accepted paths only, quoting) were not exercised.
- The simulated users, the executors and the grading are all the same model family. A trial with a real team is not replaced by these runs.
- Finance, privacy, security, AI, machinery and SOC 2 entries in `references/regulated-domains.md` are unverified pointers and are labelled as such.
- Boehm & Turner's five-step risk method and the activity list of ISO/IEC/IEEE 12207 Annex A were confirmed from secondary sources only; `references/sources.md` gives the status of every source.
