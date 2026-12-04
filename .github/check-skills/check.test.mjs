import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

import { checkRepo } from "./check.mjs";

const run = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));

const goodSkill = `---
name: good-skill
description: "Does a thing. Use when the user asks for the thing."
---

# Good skill
`;

// Make a throwaway repository from a map of relative path -> file content.
async function makeRepo(t, files) {
  const root = await mkdtemp(join(tmpdir(), "check-skills-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  for (const [path, content] of Object.entries(files)) {
    await mkdir(dirname(join(root, path)), { recursive: true });
    await writeFile(join(root, path), content);
  }
  return root;
}

test("a well-formed repository has no failures", async (t) => {
  const root = await makeRepo(t, {
    "README.md": "See [the skill](skills/good-skill/SKILL.md).\n",
    "skills/good-skill/SKILL.md": goodSkill,
  });
  assert.deepEqual(await checkRepo(root), []);
});

test("front matter that does not parse fails (the break fixed in #4)", async (t) => {
  const root = await makeRepo(t, {
    "skills/broken/SKILL.md": `---
name: broken
description: Recommend a process. Use when the user asks: at the start of a project.
---
`,
  });
  const failures = await checkRepo(root);
  assert.ok(
    failures.some(
      (f) =>
        f.file === "skills/broken/SKILL.md" &&
        f.line === 3 &&
        /front matter does not parse/.test(f.message),
    ),
    JSON.stringify(failures, null, 2),
  );
});

test("a SKILL.md without name or description fails", async (t) => {
  const root = await makeRepo(t, {
    "skills/no-desc/SKILL.md": "---\nname: no-desc\n---\n",
    "skills/no-front-matter/SKILL.md": "# Just a heading\n",
  });
  const failures = await checkRepo(root);
  const messages = (file) => failures.filter((f) => f.file === file).map((f) => f.message).join("\n");
  assert.match(messages("skills/no-desc/SKILL.md"), /missing description/);
  assert.match(messages("skills/no-front-matter/SKILL.md"), /no front matter/);
});

test("a name that differs from its directory fails", async (t) => {
  const root = await makeRepo(t, {
    "skills/dir-name/SKILL.md": goodSkill, // name: good-skill
  });
  const failures = await checkRepo(root);
  assert.ok(
    failures.some(
      (f) =>
        f.file === "skills/dir-name/SKILL.md" &&
        /name "good-skill" differs from its directory "dir-name"/.test(f.message),
    ),
    JSON.stringify(failures, null, 2),
  );
});

test("a directory under skills/ without SKILL.md fails", async (t) => {
  const root = await makeRepo(t, {
    "skills/empty-skill/notes.md": "notes\n",
  });
  assert.deepEqual(await checkRepo(root), [
    { file: "skills/empty-skill/SKILL.md", message: "missing: every directory under skills/ needs a SKILL.md" },
  ]);
});

test("a skill the skills CLI does not discover fails", async (t) => {
  const root = await makeRepo(t, {
    "skills/good-skill/SKILL.md": goodSkill,
    // Valid front matter, but the CLI skips skills marked internal.
    "skills/hidden/SKILL.md": `---
name: hidden
description: "Hidden from installs."
metadata:
  internal: true
---
`,
  });
  assert.deepEqual(await checkRepo(root), [
    { file: "skills/hidden/SKILL.md", message: "not discovered: the skills CLI does not install this skill" },
  ]);
});

test("a relative link to a missing file fails; external URLs and anchors are not checked", async (t) => {
  const root = await makeRepo(t, {
    "README.md": [
      "[ok](docs/guide.md#setup) [dir](skills/) [web](https://example.com/missing.md)",
      "[anchor](#top) [mail](mailto:someone@example.com) [titled](docs/guide.md \"Guide\")",
      "[gone](docs/missing.md)",
      "",
      "[ref]: docs/also-missing.md",
      "",
      "`[in code](not-a-link.md)`",
      "",
      "```",
      "[in a fence](not-a-link-either.md)",
      "```",
    ].join("\n"),
    "docs/guide.md": "[back](../README.md) [up](../../outside.md)\n",
    "skills/good-skill/SKILL.md": `${goodSkill}\nSee [the reference](references/nope.md).\n`,
  });
  assert.deepEqual(await checkRepo(root), [
    { file: "README.md", line: 3, message: "broken link: docs/missing.md" },
    { file: "README.md", line: 5, message: "broken link: docs/also-missing.md" },
    { file: "docs/guide.md", line: 1, message: "broken link: ../../outside.md (outside the repository)" },
    { file: "skills/good-skill/SKILL.md", line: 8, message: "broken link: references/nope.md" },
  ]);
});

test("links in a skill's templates/ are not checked, because they resolve where the template is rendered", async (t) => {
  const root = await makeRepo(t, {
    "skills/good-skill/SKILL.md": goodSkill,
    "skills/good-skill/templates/PROCESS.md": "[record]({{output_dir}}/record.md) [x](../agents/x.md)\n",
  });
  assert.deepEqual(await checkRepo(root), []);
});

test("the command exits 0 on a good repository and 1 with each failure listed", async (t) => {
  const good = await makeRepo(t, { "skills/good-skill/SKILL.md": goodSkill });
  const ok = await run(process.execPath, [join(here, "check.mjs"), good]);
  assert.match(ok.stdout, /All checks passed/);

  const bad = await makeRepo(t, { "skills/dir-name/SKILL.md": goodSkill, "README.md": "[x](gone.md)\n" });
  await assert.rejects(run(process.execPath, [join(here, "check.mjs"), bad]), (err) => {
    assert.equal(err.code, 1);
    assert.match(err.stderr, /skills\/dir-name\/SKILL\.md: name "good-skill" differs from its directory "dir-name"/);
    assert.match(err.stderr, /README\.md:1: broken link: gone\.md/);
    return true;
  });
});
