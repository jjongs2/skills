# Contributing

Thanks for your interest. This is a personal skills repository with one maintainer, so the process is small. The full rules are in [docs/process/PROCESS.md](docs/process/PROCESS.md); this page is the short version.

## Start with an issue

- Open an issue describing the problem or the behaviour you want, with acceptance criteria if you can.
- Pull requests without a triaged issue may be closed; they are not treated as feature requests.
- The maintainer triages issues with these labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix` (see [docs/agents/triage-labels.md](docs/agents/triage-labels.md)).

## Making a change

- **Layout:** `skills/<skill-name>/SKILL.md`, with supporting files in `references/`, `templates/` or `scripts/` inside the skill directory. The directory name equals the frontmatter `name`, in lowercase kebab-case.
- **SKILL.md:** frontmatter with `name` and `description` (what it does and when to use it); the body states the skill version.
- **Version:** bump the skill's semver in the same pull request when behaviour changes. MAJOR for incompatible changes to inputs, outputs or files the skill writes; MINOR for new behaviour; PATCH for fixes without behaviour change.
- **Branch:** `<type>/<short-slug>`.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/) with the skill as scope, e.g. `feat(<skill>): …`, `fix(<skill>): …`, `docs: …`, `chore: …`.
- **Content:** no secrets, credentials, personal data or private repository names in skills or examples. Use placeholders.

## Pull request checklist

- [ ] Links its issue (`Closes #N`).
- [ ] Frontmatter parses and has `name` and `description`; every relative link and referenced file exists.
- [ ] If behaviour changed: run once on a representative scenario in a fresh session; say what happened.
- [ ] Version bumped if behaviour changed.
- [ ] AI assistance disclosed: commits carry a `Co-Authored-By:` trailer naming the agent.

The maintainer reviews and merges every pull request. Merging to `main` releases the change.

## Licence

By contributing, you agree that your contribution is licensed under the [MIT License](LICENSE).
