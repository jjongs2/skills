# Process tailoring

The language of the `process-tailoring` skill: how a project's circumstances and obligations shape the development process the skill recommends.

## Language

**Obligation**:
A named regulation, standard, certification, audit or contract term that a project must answer to, with a role that signs off on it.
_Avoid_: Compliance requirement, regulated domain

**Overlay**:
The knowledge about one area of concern, such as safety or security, that is laid over the tailored process when the project's circumstances or an **Obligation** call for it. An overlay only ever makes the process stricter.
_Avoid_: Context (means an agent's context), domain (means a Cynefin domain), concern, regulated domain

**Exposure**:
What a project handles or faces that a leak or an attacker could reach: personal data, payment or financial data, or being internet-facing. Any one of them counts.
_Avoid_: Attack surface, sensitivity

**Lock**:
A floor on part of the process that an **Obligation** causes and the user cannot lighten.
_Avoid_: Mandatory element, hard requirement

**Raise**:
A floor on part of the process that a circumstance causes and the user may override with a recorded reason.
_Avoid_: Bump, escalate

**Agent restriction**:
A named limit on what AI agents may do, which an **Overlay** switches on by name and does not word itself.
_Avoid_: Agent rule (the broader set), guardrail
