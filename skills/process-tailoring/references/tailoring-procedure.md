# Tailoring procedure and record

Reference for Step 5 (writing the record), for re-tailoring mode, and for raising the format version.

## Grounding of the skill's steps

The skill follows SWEBOK v4's life cycle adaptation [SWEBOK4]: identify the relevant characteristics, select applicable standards, select the life cycle model, stages and processes, and **document decisions and rationale**. It is informed by the tailoring process of 12207 (Annex A in the 2017 edition, normative there) [ISO12207-17]: identify circumstances, account for standards' mandated structures, **obtain input from affected parties**, make decisions, select processes to tailor. The skill claims no conformance to either.

| Skill step | SWEBOK v4 adaptation | 12207 tailoring activity |
|---|---|---|
| 1 Scan, 2 Interview | identify characteristics | identify and record circumstances |
| 2 (A3), regulated-domains | select applicable standards | account for mandated life cycle structures |
| 3 Judge | select life cycle model | make tailoring decisions |
| 4 Tailor | select stages and processes | select processes requiring tailoring; make decisions |
| 5 Write the record | document decisions and rationale | record decisions |
| 6 PR for team review | (stakeholder needs) | obtain input from affected parties |
| Re-tailoring | (process monitoring) | (repeat on changed circumstances) |

The person running the skill is one affected party, not all of them. The PR, trial period and review date exist so the rest of the team is heard before the process becomes binding.

## Record format

`docs/process/tailoring-record.md` begins with a fenced YAML block. **The record is the single source of truth**: PROCESS.md and the other files are renderings of it. Prose rationale follows the block, in the output language.

```yaml
process_tailoring:
  skill_version: 1.1.0     # the skill's record and output format version (see SKILL.md)
  output_dir: docs/process # where the record and process files live
  date: 2026-12-03
  status: trial            # trial | adopted | superseded
  review_date: 2027-01-14  # end of trial
  scope: repo              # repo | <package path>
  host: github             # github | gitlab | other | none
  output_language: ko
  path: standard           # fast | standard
  circumstances:           # bands 1 (centre) – 5 (edge); confidence high | medium | low
    size:        {band: 1, value: 4, confidence: high}
    criticality: {band: 2, value: discretionary_funds, confidence: high}
    dynamism:    {band: 2, confidence: medium}   # per part if needed: {firmware: 4, app: 2}
    personnel:   {band: 2, confidence: low, note: "between 2 and 3"}
    culture:     {band: 2, confidence: medium}
    agents: individual          # no | individual | workflow | unattended (A7)
    stakeholder_access: weekly
    delivery_form: hosted_service
    exposure: [personal_data]
    obligations: []        # e.g. [IEC62304]
    commitments: {contract: internal, fixed_deadline: false, external_reporting: false}
    distribution: same_timezone
    risks: {E-Tech: low, A-Churn: medium, P-Change: high}   # only rated ones
    assumptions: []        # fast-path defaults or guesses the user did not correct
  verdict:
    decisive: [dynamism, P-Change]
    reading_tendency: centre   # centre | edge | mixed
    combination:
      L1: adaptive
      L2: flow
      L3: [ci, code_review, automated_tests, trunk_based]
      L4: basic
      L5: continuous
      closest_named: Kanban
    alternative: {L2: fixed_iterations, closest_named: Scrum, wins_if: "stakeholders need a fixed review rhythm"}
    counterfactual: "If a fixed contract spec appeared (dynamism band 4+), move to incremental with stage gates."
    user_choice: {picked: primary, reason: "..."}   # primary | alternative | other; reason always recorded
    user_override: null    # when 'other': the chosen combination
  cockburn_cell: D6
  elements:                # one entry per catalogue element shown or defaulted
    E01: {decision: adopt, weight: light, owner: human}
    E09: {decision: modify, weight: standard, owner: agent_drafts_human_approves}
    E10: {decision: omit, reason: "library, not operated by the team"}
    E14: {decision: not_applicable}   # conditional element not activated
  locked: []               # elements locked by obligations
  retailoring_triggers:
    - "size band changes (team reaches 10)"
    - "change fail rate above 15% for two consecutive months"
    - "an obligation is added"
  merged_not_owned: []     # team files the user accepted merges into (not hashed, not regenerated)
  generated_files:         # sha256 of each owned file as written; the record itself is excluded
    docs/process/PROCESS.md: <sha256>
    CLAUDE.md#process-tailoring: <sha256 of the marked section only>
  signoff: null            # {role: "QA/RA"} when an obligation applies; record a name only if the user asks
```

Rules:
- Write every free-text value (`reason`, `counterfactual`, `wins_if`, notes, triggers) as a double-quoted string, escaping `"` and `\`, so the block always parses. Check it with a YAML parser before committing.
- Record bands and short reasons only (see Privacy in [`interview.md`](interview.md)).
- Every omitted element carries a `reason`.
- Every user override of the recommendation carries a `reason`.
- Hashes are computed after the file is written: `sha256sum "FILE"` (`shasum -a 256 "FILE"` on macOS). For a marked section, hash the lines strictly between the two marker lines, each line ending in a newline: `awk '/process-tailoring:end/{f=0} f; /process-tailoring:start/{f=1}' "FILE" | sha256sum`.
- The record is owned and stamped but cannot hold its own hash; it is never listed in `generated_files`.
- `skill_version` and the ownership stamp use the version stated in SKILL.md.

### History entries

`## History` holds one entry per replaced tailoring, newest first. Each entry is a fenced YAML block whose top key is `previous_tailoring` (never `process_tailoring`, so the record has exactly one current block). An entry is a **pointer**: the replaced block itself stays in git.

```yaml
previous_tailoring:
  date: 2026-11-02           # the replaced block's date
  status: trial              # the replaced block's status
  replaced_because: "an agent now works unattended (A7: individual -> unattended)"
  commit: <full sha>         # default-branch commit the re-tailoring started from
```

- `commit` is the full hash of the commit on the default branch that the re-tailoring branch was created from. The record in that commit has the replaced block as its current block, so `git show "<commit>:<output_dir>/tailoring-record.md"` recovers it.
- Before writing a pointer, check that the commit is on the default branch (`git merge-base --is-ancestor "<commit>" "<default branch>"`), then run the command above and check that the file's `process_tailoring` block parses and equals the block being replaced. If either check fails, write a full block instead. This happens when the re-tailoring updates or stacks on an unmerged tailoring branch: no default-branch commit holds the replaced block yet, and a branch commit can vanish after a squash merge.
- A **full block** is the whole replaced `process_tailoring` block under the top key `previous_tailoring`. Records of format 1.0.0 hold only full blocks. A full block still reads as is; re-tailoring offers to convert it (see *Converting full blocks*).
- An entry with a `commit` field is a pointer; any other entry is a full block.

### Converting full blocks

Only after the user agrees (re-tailoring step 1). For each full block in `## History`:

1. Walk the default branch's commits that changed the record, newest first: `git log --first-parent --format=%H "<default branch>" -- "<output_dir>/tailoring-record.md"`.
2. Take the newest commit whose record's `process_tailoring` block equals the full block, comparing parsed YAML values.
3. Replace the full block with a pointer to that commit. `date` and `status` come from the full block. `replaced_because` comes from the record's prose or the message of the next commit that changed the record; if neither says, write `"not recorded"`.
4. If no commit matches (a shallow clone, rewritten history, a tailoring never merged), keep the full block and tell the user why.

Convert in the re-tailoring's own commit, so the review shows it.

## Format versions

The format version in SKILL.md is raised by what a later run must do when it reads an older record or older generated files. Re-tailoring step 1 compares the record's `skill_version` with it and does what the row says for each level that differs.

| Level | When | What a later run does |
|---|---|---|
| MAJOR | an old record can no longer be read as is: a field removed or renamed, or its meaning changed | maps old fields to current ones and lists the migrations in the first message |
| MINOR | the structure grows or changes, but an old record still reads as is (a new History entry form, an optional field, a new template section) | reads the record as is, and writes the current structure at steps 7 and 8 |
| PATCH | same structure, but a template's wording changes the generated text | says in the first message that regenerating changes the files although no decision changed, so the change is not taken for a human edit; Checkpoint 2's file list marks those files *regenerate (format <old> → <new>)* |
| unchanged | nothing the skill generates changes (references, sources, interview wording) | nothing |

- A record older by a MAJOR or MINOR step also gets the PATCH notice: every owned file's stamp carries the version, so its text changes at least there.
- A record newer than the skill: say so and ask before writing, since this run may drop what it does not know.

## Re-tailoring triggers

Always include, adjusted to the verdict:
- a circumstance moving one band on a decisive axis, or two bands on any axis;
- an obligation added or removed;
- delivery indicators [DORA] crossing a threshold the team sets at the trial review (seed suggestion: change lead time, change fail rate, failed deployment recovery time, deployment rework rate);
- a retrospective concluding the process is in the way (the team's own, or the output of a retrospective skill if one is installed);
- the review date.

## Re-tailoring mode

Entered when the record exists with a parseable `process_tailoring` block.

1. **Parse** the block. If it does not parse, tell the user and offer a fresh run that keeps the old record as `tailoring-record.previous.md`. Then compare its `skill_version` with the format version in SKILL.md and do what *Format versions* says for each level that differs.

   If `## History` holds full blocks, say how many and how many lines they take, and offer to convert them to pointers (see *Converting full blocks*). Convert only if the user agrees; otherwise leave them as they are.
2. **Freshness.** If the clone looks stale (see *Resolving the target* in [`repo-hosts.md`](repo-hosts.md)) or the tailoring branch was never merged, ask the user to pull or merge first; hashes compared against stale files prove nothing. If they continue anyway, say so in the record.
3. **Hashes.** Read the YAML with a safe loader (no custom tags). Accept a `generated_files` entry only if its path is one the skill writes: a file under `output_dir` named after a template, a host template path from [`repo-hosts.md`](repo-hosts.md), or `CLAUDE.md#process-tailoring` / `AGENTS.md#process-tailoring`. Any other entry (a workflow, a script, a path with `..`, a shell metacharacter) is reported to the user and never regenerated. Quote every path in shell commands. Hash every accepted file. A mismatch means a human edited it: list those files, and for each ask whether to keep the edits (and fold them into the record as decisions) or regenerate.
4. **What changed.** Ask once what changed since the last run, and offer the re-tailoring triggers from the record as prompts. Re-ask only the interview items the answer touches. On the standard path also re-ask items recorded with `confidence: low`; on the fast path just list the recorded assumptions in one line for confirmation. Re-run the scan for size and history.
5. **Re-judge** only if a decisive axis or risk changed, any axis moved a band, an obligation was added or removed, or the user asks. When re-judging, run Step 3 and Checkpoint 1 as usual. Otherwise keep the verdict and skip Checkpoint 1.
6. **Re-decide** only the elements affected by what changed. Checkpoint 2 always runs: show the decision diff (old → new, with reason), never the whole catalogue, plus the file list.
7. **Write** on a new branch from the default branch, and note the full hash of the commit it starts from: it is the History pointer's `commit`. If the previous tailoring branch is unmerged, ask whether to update that branch or stack on it; either way the replaced block gets a full History entry (see *History entries*). Update the record: new date and `status: trial`; set a new review date only if decisions changed or the user asks, otherwise keep it. Regenerate owned files that were not hand-edited (an unchanged decision should produce identical bytes); propose merges for the rest.
8. **History.** Add a pointer entry for the replaced block at the top of `## History` (see *History entries*), with why it was replaced in one line. Keep the existing entries; convert full blocks only if the user agreed at step 1.
