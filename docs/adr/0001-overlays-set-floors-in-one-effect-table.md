# Overlays set floors only, in one three-column effect table

The `process-tailoring` skill's knowledge about each area of concern (safety, security and so on) was spread over the reference files, which follow the skill's steps, and the copies had drifted apart. We gather it into overlays (see [GLOSSARY.md](../../GLOSSARY.md)): one trigger index says which interview answers switch an overlay on, and each overlay is a single table of effects (cause, target, effect) followed by free notes. An effect can ask a question, set a floor on V&V rigour or on a catalogue element, or switch on a named agent restriction, and nothing else. An obligation causes a lock; a circumstance causes a raise. Because every effect is a floor, overlays combine in any order and the highest floor wins.

## Considered Options

- **A richer row grammar**: a condition language, more verbs, template slots, overlays that depend on each other, rows per product part, and team overlays read from the target repository. Rejected until a real case needs one of them. For a two-row overlay the grammar is as large as the content, an agent applying it can misread a condition, and team overlays would turn repository text into instructions, which the skill treats as evidence only.
- **Rows shaped by step and copied onto a card stored in the tailoring record.** Rejected for now: effects that depend on an answer do not fit a table cell, and storing the card changes the record schema. We kept one part of it: the agent lists the active effects at the checkpoints.
- **A file for every area, including those the fact check has not verified** (finance, privacy, AI systems, public sector). Rejected: each would hold one row. They stay rows of one pointer file and move to a file of their own when their content grows.

## Consequences

- A contribution that is not a question, a floor or an agent restriction, such as a new generated file, needs a new kind of target. That is a decision to take then, not a gap to patch around.
- Criticality thresholds and the agent autonomy matrix stay outside overlays. An overlay names an agent restriction; the agent rules word it.
