import { execFile } from "node:child_process";
import { mkdtemp, readdir, readFile, rm, stat } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

// Same front matter pattern as the skills CLI uses when it reads a SKILL.md.
const FRONT_MATTER = /^﻿?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

async function listDirs(dir) {
  try {
    return (await readdir(dir, { withFileTypes: true }))
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
  } catch (err) {
    if (err.code === "ENOENT") return [];
    throw err;
  }
}

async function checkSkillFile(root, dir) {
  const file = `skills/${dir}/SKILL.md`;
  let source;
  try {
    source = await readFile(join(root, file), "utf8");
  } catch (err) {
    if (err.code === "ENOENT") {
      return [{ file, message: "missing: every directory under skills/ needs a SKILL.md" }];
    }
    throw err;
  }
  const match = source.match(FRONT_MATTER);
  if (!match) return [{ file, message: "no front matter: the file must start with a --- block" }];
  let data;
  try {
    data = parse(match[1]);
  } catch (err) {
    // The front matter starts on line 2 of the file, after the opening ---.
    const line = err.linePos ? err.linePos[0].line + 1 : 1;
    // Drop the parser's position, which counts from the front matter, not the file.
    const reason = err.message.split("\n")[0].replace(/ at line \d+, column \d+:?$|:$/, "");
    return [{ file, line, message: `front matter does not parse: ${reason}` }];
  }
  if (data === null || typeof data !== "object" || Array.isArray(data)) {
    return [{ file, message: "front matter is not a mapping of keys to values" }];
  }
  const failures = [];
  for (const key of ["name", "description"]) {
    if (typeof data[key] !== "string" || data[key].trim() === "") {
      failures.push({ file, message: `missing ${key}: front matter needs a non-empty string \`${key}\`` });
    }
  }
  if (typeof data.name === "string" && data.name !== dir) {
    // The `name:` line in the file: front matter starts on line 2.
    const index = match[1].split(/\r?\n/).findIndex((text) => /^name\s*:/.test(text));
    const message = `name "${data.name}" differs from its directory "${dir}"`;
    failures.push(index === -1 ? { file, message } : { file, line: index + 2, message });
  }
  return failures;
}

// Install every skill in `root` with the pinned skills CLI into a throwaway
// project, the way a user would, and return the names it installed.
async function installWithCli(root) {
  const project = await mkdtemp(join(tmpdir(), "check-skills-install-"));
  try {
    const cli = fileURLToPath(import.meta.resolve("skills/bin/cli.mjs"));
    const args = [cli, "add", resolve(root), "--skill", "*", "--agent", "universal", "--yes", "--copy", "--json"];
    const env = { ...process.env, DISABLE_TELEMETRY: "1", DO_NOT_TRACK: "1" };
    // The CLI exits non-zero when it installs nothing; its JSON output still says why.
    const { stdout, stderr } = await new Promise((resolveRun) => {
      execFile(process.execPath, args, { cwd: project, env, timeout: 120_000 }, (_err, stdout, stderr) =>
        resolveRun({ stdout, stderr }),
      );
    });
    let results;
    try {
      results = JSON.parse(stdout);
    } catch {
      return { installed: null, error: `the skills CLI gave no result: ${stderr.trim() || stdout.trim()}` };
    }
    const installed = new Set(results.filter((r) => r.status === "installed").map((r) => r.name));
    // "No valid skills found" is explained by the per-skill failures.
    const error = results
      .filter((r) => r.status === "failed" && !r.name && !/^No valid skills found/.test(r.error ?? ""))
      .map((r) => r.error);
    return { installed, error: error.length > 0 ? error.join("; ") : null };
  } finally {
    await rm(project, { recursive: true, force: true });
  }
}

// Markdown files to check for links. A skill's templates/ are rendered into
// another repository, so their relative links resolve there, not here.
async function listMarkdown(root, dir = "") {
  const files = [];
  const entries = await readdir(join(root, dir), { withFileTypes: true });
  entries.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
  for (const entry of entries) {
    const path = dir ? `${dir}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (entry.name === ".git" || entry.name === "node_modules") continue;
      if (/^skills\/[^/]+\/templates$/.test(path)) continue;
      files.push(...(await listMarkdown(root, path)));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(path);
    }
  }
  return files;
}

// Link targets in a Markdown source, as { target, line }: inline links and
// images, and reference definitions. Code blocks and code spans are skipped.
function linkTargets(source) {
  const targets = [];
  let fence = null;
  for (const [index, line] of source.split(/\r?\n/).entries()) {
    const marker = line.match(/^\s{0,3}(`{3,}|~{3,})/);
    if (marker) {
      if (fence === null) fence = marker[1][0];
      else if (marker[1][0] === fence) fence = null;
      continue;
    }
    if (fence !== null) continue;
    const text = line.replace(/(`+)[^`]*?\1/g, "");
    for (const m of text.matchAll(/\]\(\s*(<[^>]*>|[^)\s]+)(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/g)) {
      targets.push({ target: m[1], line: index + 1 });
    }
    const definition = text.match(/^\s{0,3}\[[^\]]+\]:\s*(<[^>]*>|\S+)/);
    if (definition) targets.push({ target: definition[1], line: index + 1 });
  }
  return targets.map(({ target, line }) => ({ target: target.replace(/^<|>$/g, ""), line }));
}

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

async function checkLinks(root, file) {
  const failures = [];
  const source = await readFile(join(root, file), "utf8");
  for (const { target, line } of linkTargets(source)) {
    // External URLs (any scheme, or protocol-relative) and same-file anchors are not checked.
    if (/^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith("//") || target.startsWith("#")) continue;
    const path = target.replace(/[?#].*$/, "");
    let decoded;
    try {
      decoded = decodeURIComponent(path);
    } catch {
      decoded = path;
    }
    // A leading / is the repository root, as on GitHub.
    const absolute = decoded.startsWith("/")
      ? resolve(root, decoded.slice(1))
      : resolve(root, dirname(file), decoded);
    const inside = relative(resolve(root), absolute);
    if (inside.split(sep)[0] === ".." || isAbsolute(inside)) {
      failures.push({ file, line, message: `broken link: ${path} (outside the repository)` });
    } else if (!(await exists(absolute))) {
      failures.push({ file, line, message: `broken link: ${path}` });
    }
  }
  return failures;
}

/**
 * Check the repository at `root`. Returns a list of failures, each
 * `{ file, message }` with `file` relative to `root`; empty when all checks pass.
 */
export async function checkRepo(root) {
  const failures = [];
  const wellFormed = [];
  for (const dir of await listDirs(join(root, "skills"))) {
    const skillFailures = await checkSkillFile(root, dir);
    failures.push(...skillFailures);
    if (skillFailures.length === 0) wellFormed.push(dir);
  }

  // Only skills that pass the checks above can be discovered; a skill that
  // fails them is reported once, for its own fault.
  if (wellFormed.length > 0) {
    const { installed, error } = await installWithCli(root);
    if (error) failures.push({ file: "skills/", message: error });
    // When the CLI gave no result, the error above already says so.
    for (const dir of installed ? wellFormed : []) {
      if (!installed.has(dir)) {
        failures.push({
          file: `skills/${dir}/SKILL.md`,
          message: "not discovered: the skills CLI does not install this skill",
        });
      }
    }
  }

  for (const file of await listMarkdown(root)) {
    failures.push(...(await checkLinks(root, file)));
  }
  return failures;
}

// Escape a value for a GitHub Actions workflow command.
function escapeData(value) {
  return value.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
}

function escapeProperty(value) {
  return escapeData(value).replace(/:/g, "%3A").replace(/,/g, "%2C");
}

// Usage: node check.mjs [repository-root]
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = process.argv[2] ?? ".";
  const failures = await checkRepo(root);
  for (const { file, line, message } of failures) {
    console.error(`${file}${line ? `:${line}` : ""}: ${message}`);
    // Annotate the pull request when running in GitHub Actions.
    if (process.env.GITHUB_ACTIONS === "true") {
      const where = `file=${escapeProperty(file)}${line ? `,line=${line}` : ""}`;
      console.log(`::error ${where}::${escapeData(message)}`);
    }
  }
  if (failures.length > 0) {
    console.error(`\n${failures.length} check(s) failed.`);
    process.exitCode = 1;
  } else {
    console.log("All checks passed.");
  }
}
