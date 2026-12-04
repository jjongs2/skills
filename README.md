# skills

Agent skills in the open [Agent Skills](https://agentskills.io) format (`SKILL.md`). They work with any coding agent that supports the format, such as Claude Code, Codex, Cursor and OpenCode.

## Skills

| Skill | What it does |
|---|---|
| _none yet_ | |

## Install

With the [`skills` CLI](https://github.com/vercel-labs/skills) (Node.js 22.20 or later):

```bash
npx skills add jjongs2/skills
```

It asks which skills to install and for which agents. Common variants:

```bash
npx skills add jjongs2/skills --list                    # list the skills
npx skills add jjongs2/skills --skill <name> -g         # one skill, for all projects
npx skills add jjongs2/skills@v1.0.0 --skill <name>     # pin a release
npx skills update                                       # update installed skills
```

Without Node.js, copy `skills/<name>/` into your agent's skills directory.

## Versions

Releases are semver tags (`vX.Y.Z`) with notes in [GitHub Releases](https://github.com/jjongs2/skills/releases). `main` is always installable and may be ahead of the latest release.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE)
