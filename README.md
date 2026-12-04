# skills

Agent skills in the open [Agent Skills](https://agentskills.io) format (`SKILL.md`). They work with any coding agent that supports the format, such as Claude Code, Codex, Cursor and OpenCode.

## Skills

| Skill | What it does |
|---|---|
| [`process-tailoring`](skills/process-tailoring/SKILL.md) | Recommends a development process from software-engineering references, tailors it element by element, and sets it up in the repository as a trial for team review. User-invoked; written for Claude Code. |

## Install

With the [`skills` CLI](https://github.com/vercel-labs/skills) (Node.js 22.20 or later):

```bash
npx skills add jjongs2/skills@<version>
```

Use a version tag from [Releases](https://github.com/jjongs2/skills/releases). The CLI asks which skills to install and for which agents. To upgrade, run the same command with the new version. Common variants:

```bash
npx skills add jjongs2/skills@<version> --list            # list the skills
npx skills add jjongs2/skills@<version> --skill <name> -g # one skill, for all projects
npx skills add jjongs2/skills                             # track main (unreleased changes)
```

Without Node.js, copy `skills/<name>/` into your agent's skills directory.

## Versions

Releases are semver tags (`vX.Y.Z`) with notes in [GitHub Releases](https://github.com/jjongs2/skills/releases). Tags are never moved. `main` may be ahead of the latest release.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
