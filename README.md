# skills

Agent skills in the open [Agent Skills](https://agentskills.io) format (`SKILL.md`). They work with any coding agent that supports the format, such as Claude Code, Codex, Cursor and OpenCode.

## Skills

| Skill | What it does |
|---|---|
| [`process-tailoring`](skills/process-tailoring/SKILL.md) | Recommends a development process from software-engineering references, tailors it element by element, and sets it up in the repository as a trial for team review. User-invoked; written for Claude Code. |

## Install

With the [`skills` CLI](https://github.com/vercel-labs/skills) (Node.js 22.20 or later):

```bash
npx skills add jjongs2/skills
```

The CLI asks which skills to install and for which agents, and installs them from `main`. Common variants:

```bash
npx skills add jjongs2/skills --list            # list the skills
npx skills add jjongs2/skills --skill <name> -g # one skill, for all projects
npx skills update --source jjongs2/skills       # move this repository's skills to the latest main
```

**Reproducible installs.** A project install records each skill's commit in `skills-lock.json`. Commit that file, and `npx skills install` restores the same commit on another machine or in CI.

**Pinning a release.** Once [Releases](https://github.com/jjongs2/skills/releases) exist, you can also pin one: `npx skills add jjongs2/skills@vX.Y.Z`. There are no releases yet.

Without Node.js, copy `skills/<name>/` into your agent's skills directory.

## Versions

Releases are semver tags (`vX.Y.Z`) with notes in [GitHub Releases](https://github.com/jjongs2/skills/releases). Tags are never moved. `main` may be ahead of the latest release.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
