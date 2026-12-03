# skills

Personal [Claude Code](https://code.claude.com/docs) skills.

## Skills

| Skill | What it does |
|---|---|
| _none yet_ | |

Each skill lives in `skills/<skill-name>/` and has its own version, stated in its `SKILL.md`.

## Install

Clone the repository once:

```bash
git clone https://github.com/jjongs2/skills.git
```

Then make a skill available to Claude Code, either for all your projects:

```bash
ln -s "$PWD/skills/skills/<skill-name>" ~/.claude/skills/<skill-name>
```

or for one project only (run from that project's root):

```bash
mkdir -p .claude/skills && cp -r /path/to/skills/skills/<skill-name> .claude/skills/
```

A symlink picks up updates on `git pull`; a copy stays at the version you copied. `main` is always installable.

## Contributing

Open an issue first. See [CONTRIBUTING.md](CONTRIBUTING.md) and the [development process](docs/process/PROCESS.md).

## License

[MIT](LICENSE)
