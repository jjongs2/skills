# Rendering the templates

Reference for Step 5. Notes per file in [`../templates/`](../templates/). `{{…}}` marks a placeholder; replace every one or drop its line. `{{version}}` is the format version in SKILL.md; `{{output_dir}}` is the record's `output_dir` (`docs/process` unless *Published docs* in [`repo-hosts.md`](repo-hosts.md) chose otherwise). The only HTML comments a rendered file keeps are the ownership stamp and, in the agent instruction file, the section markers.

**All files.** Render every heading and sentence in the output language. Write rules the team can follow, not theory. Length follows weight: on the fast path or a light cell (C6, D6) aim for about one page; drop sections whose element was omitted.

**PROCESS.md.** Cite reference keys only in the tailoring record, not here. The obligation disclaimer and sign-off lines appear only when an obligation applies.

**tailoring-record.md.** Starts with the YAML block (schema in [`tailoring-procedure.md`](tailoring-procedure.md)); prose follows in the output language and cites only keys from [`sources.md`](sources.md).

**definition-of-ready-done.md.** Checklists only, each item observable. Weight comes from E02 (Ready) and E04 (Done). Mark items required by a locked element as "required by <obligation>".

**transition-plan.md.** Brownfield only. Start from what the team does now and change in small steps.

**agent-section.md.** Behaviour rules for agents, stated positively and checkably. No skill names: teammates' agents may not have them installed.

**issue/*.md.** Front matter values stay in double quotes after rendering, so a colon or brace in the text cannot break the YAML; escape any `"` or `\` inside a value as `\"` and `\\`.

**issue/feature.md.** Add only the fields the Definition of Ready requires, for example risk, affected requirement ID (E11) or security impact (E09).

**issue/bug.md.** Use a severity scale that matches the criticality band; under an obligation, add the problem-resolution fields it requires.
