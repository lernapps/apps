// Whether an update of an app may be merged without a review (plan .vibe/development-plan-feat-serve-copies.md, KD-10):
// only when everything that differs between the base and the new commit is
//   - text: a Markdown file (*.md) outside src/ and public/, which the app does not ship;
//   - the version of an npm dependency that already exists in a package.json, with the lock file moved with it to
//     packages from the npm registry;
//   - in a workflow, the comment at the end of a line that pins lernapps/tooling (Renovate's `# v0.12.1`), and a commit
//     of lernapps/tooling where the other side has the tag of that commit (Renovate pins a tag to it);
//   - in a workflow, the reference to a workflow or action of lernapps moved to a commit: a line
//     `uses: lernapps/<repo>/<path>@<40 hex digits>` (a `# comment` at its end may change with it) whose new side is such
//     a pin and whose old side is the same `uses` line with another pin or with a release tag (`@v0.24.0`, as
//     `lernapps update` writes it; Renovate then pins the new version to its commit). Nothing else in the file may
//     differ: not another line, not the repo or the path, not a line added or removed, not a source other than
//     lernapps/, not a new reference that is no commit (a tag, a branch). The line count stays, the lines are compared
//     one to one. What this allows on purpose: the CI of the app runs new code of lernapps, with the rights of its
//     workflow (decided by the owner: no review for it). What it does not: anything of another owner, or a file of the app.
//   - in a workflow, the value of `tooling-ref: "<tag>"` (preview-cleanup.yml: `"v0.22.0"` becomes `"v0.23.3"`): only
//     when that value is all that differs in the line (same indentation, same quotes, same comment), the new value is a
//     release tag `vX.Y.Z` (no commit, branch or other text) and the old one a release tag or a commit;
//   - in .devcontainer/devcontainer.json, the digest of the image: `"image": "ghcr.io/lernapps/devcontainer:<tag>@sha256:<64
//     hex digits>"` where only the digest differs (same image, same tag, an old side with a digest too). Nothing else in
//     the file may differ: not `postCreateCommand`, `features`, `customizations`, not a line added or removed;
//   - in skills-lock.json, the `computedHash` (64 hex digits) and the `version` (`X.Y.Z`) of skills that exist on both
//     sides. Nothing else: the same skills (none added or removed), the same `source`, `sourceType` and `skillPath` (a
//     skill that moves in its package needs a look), the same other fields, the same top level (`version`).
// The base is the entry's commit, or the tree `lernapps update` makes of it (scripts/update-replay.mjs): then what the
// update did is no difference either. Anything else needs a review: any other file, an added or removed dependency,
// scripts, the licence. Reads files with git only; runs no code of the app.
//
//   node scripts/update-kind.mjs <app repo dir> <base commit or tree> <new commit>
//
// Prints one JSON object { "kind": "auto" | "review", "reasons": [...] }: the reasons name what needs the review. Exit
// code 0 either way, 2 on wrong usage.
import { spawnSync } from "node:child_process";
import { basename } from "node:path";
import { fileURLToPath } from "node:url";

const SECTIONS = ["dependencies", "devDependencies", "peerDependencies", "optionalDependencies"];
const REGISTRY = "https://registry.npmjs.org/";

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const keys = (object) => Object.keys(object ?? {}).sort();

/** What differs between two package.json files beyond versions of existing dependencies. */
export function packageChanges(file, before, after) {
  const reasons = [];
  for (const key of new Set([...keys(before), ...keys(after)])) {
    if (SECTIONS.includes(key)) {
      if (!same(keys(before[key]), keys(after[key]))) reasons.push(`${file}: ${key}: a dependency was added or removed`);
    } else if (!same(before[key], after[key])) {
      reasons.push(`${file}: "${key}" changed`);
    }
  }
  return reasons;
}

/** What differs between two package-lock.json files beyond packages from the npm registry. */
export function lockChanges(file, before, after) {
  const reasons = [];
  for (const key of new Set([...keys(before), ...keys(after)])) {
    if (key !== "packages" && !same(before[key], after[key])) reasons.push(`${file}: "${key}" changed`);
  }
  const old = before.packages ?? {};
  const now = after.packages ?? {};
  for (const path of new Set([...keys(old), ...keys(now)])) {
    if (same(old[path], now[path])) continue;
    if (path === "") {
      reasons.push(...packageChanges(`${file} (root package)`, old[path] ?? {}, now[path] ?? {}));
      continue;
    }
    const entry = now[path];
    if (entry === undefined) continue; // a package no longer needed
    if (entry.link || typeof entry.resolved !== "string" || !entry.resolved.startsWith(REGISTRY) || !entry.integrity) {
      reasons.push(`${file}: ${path} does not come from ${REGISTRY}`);
    }
  }
  return reasons;
}

/** A workflow file of the app. */
const isWorkflow = (file) => /^\.github\/workflows\/[^/]+\.ya?ml$/.test(file);

/**
 * A workflow as the comparison reads it: on the lines that pin lernapps/tooling (`uses: lernapps/tooling/...@<ref>`,
 * `tooling-ref: <ref>`) without the comment at the end of the line (Renovate writes the version there, `# v0.12.1`,
 * `lernapps update` does not), and with a ref that `aliases` names as the ref it stands for (Renovate pins `@v0.12.3` to
 * the commit of that tag: { "<commit>": "v0.12.3" }). The comment is no evidence for that: update-replay.mjs asks
 * lernapps/tooling for the commit of the tag. Any other ref stays: GitHub serves the commits of forks under the name of
 * the parent, so another ref is a difference. On other lines the text stays whole: after a `#` in a quoted string of
 * a `run:` line a change could hide.
 */
export function normalizePins(text, aliases = {}) {
  const pinLine = /^[ \t]*(?:-[ \t]+)?(?:uses:[ \t]*lernapps\/tooling\/[\w./-]+@|tooling-ref:[ \t]*["']?)/;
  const ref = /^([ \t]*(?:-[ \t]+)?(?:uses:[ \t]*lernapps\/tooling\/[\w./-]+@|tooling-ref:[ \t]*["']?))([^\s"'#]+)/;
  return text
    .split("\n")
    .map((line) =>
      pinLine.test(line)
        ? line.replace(/[ \t]+#.*$/, "").replace(ref, (_, head, value) => `${head}${Object.hasOwn(aliases, value) ? aliases[value] : value}`)
        : line,
    )
    .join("\n");
}

/**
 * Whether the line `before` becomes the line `after` by moving a reference to lernapps to a commit: both are
 * `uses: lernapps/<repo>/<path>@<ref>` with the same head (indentation, `-`, repo, path), the new ref is a commit (40 hex
 * digits), the old one a commit or a release tag (`v0.24.0`); the comment at the end of the line may differ.
 */
export function isPinBump(before, after) {
  const line = /^([ \t]*(?:-[ \t]+)?uses:[ \t]*lernapps\/[\w.-]+\/[\w./-]+@)([^\s#]+)(?:[ \t]+#.*)?$/;
  const was = line.exec(before);
  const now = line.exec(after);
  return was !== null && now !== null && was[1] === now[1] && /^[0-9a-f]{40}$/.test(now[2]) && /^(?:[0-9a-f]{40}|v\d+(?:\.\d+){0,2})$/.test(was[2]);
}

/**
 * Whether the line `before` becomes the line `after` by moving `tooling-ref: "<tag>"` to another release tag: the same
 * line (indentation, quotes, comment) except the value; the new value is `vX.Y.Z`, the old one `vX.Y.Z` or a commit.
 */
export function isToolingRefBump(before, after) {
  const line = /^([ \t]*tooling-ref:[ \t]*)(["']?)(v\d+\.\d+\.\d+|[0-9a-f]{40})\2([ \t]+#.*)?$/;
  const was = line.exec(before);
  const now = line.exec(after);
  return was !== null && now !== null && was[1] === now[1] && was[2] === now[2] && (was[4] ?? "") === (now[4] ?? "") && /^v\d+\.\d+\.\d+$/.test(now[3]);
}

/**
 * Whether two workflows differ only as normalizePins and isPinBump allow: the same lines, each equal after
 * normalizePins, a bump of a reference to lernapps or a bump of `tooling-ref`.
 */
export function sameWorkflow(before, after, aliases = {}) {
  if (normalizePins(before, aliases) === normalizePins(after, aliases)) return true;
  const rawBefore = before.split("\n");
  const rawAfter = after.split("\n");
  if (rawBefore.length !== rawAfter.length) return false;
  const normBefore = normalizePins(before, aliases).split("\n");
  const normAfter = normalizePins(after, aliases).split("\n");
  return rawBefore.every((line, i) => normBefore[i] === normAfter[i] || isPinBump(line, rawAfter[i]) || isToolingRefBump(line, rawAfter[i]));
}

/**
 * Whether two devcontainer.json files differ only in the digest of the image: the same lines, and each line that differs
 * is `"image": "ghcr.io/lernapps/devcontainer:<tag>@sha256:<digest>"` on both sides with the same tag.
 */
export function devcontainerBump(before, after) {
  const image = /^([ \t]*"image":[ \t]*"ghcr\.io\/lernapps\/devcontainer:[\w.-]+@sha256:)[0-9a-f]{64}(",?[ \t]*)$/;
  const rawBefore = before.split("\n");
  const rawAfter = after.split("\n");
  if (rawBefore.length !== rawAfter.length) return false;
  return rawBefore.every((line, i) => {
    if (line === rawAfter[i]) return true;
    const was = image.exec(line);
    const now = image.exec(rawAfter[i]);
    return was !== null && now !== null && was[1] === now[1] && was[2] === now[2];
  });
}

/**
 * What differs between two skills-lock.json files beyond the `computedHash` and the `version` of skills that exist on
 * both sides.
 */
export function skillsLockChanges(file, before, after) {
  const reasons = [];
  const isObject = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  if (!isObject(before.skills) || !isObject(after.skills)) return [`${file}: no "skills" object`];
  for (const key of new Set([...keys(before), ...keys(after)])) {
    if (key !== "skills" && !same(before[key], after[key])) reasons.push(`${file}: "${key}" changed`);
  }
  for (const name of new Set([...keys(before.skills), ...keys(after.skills)])) {
    const old = before.skills[name];
    const now = after.skills[name];
    if (old === undefined || now === undefined) {
      reasons.push(`${file}: skill ${name} was ${old === undefined ? "added" : "removed"}`);
      continue;
    }
    if (!isObject(old) || !isObject(now)) {
      reasons.push(`${file}: skill ${name} changed`);
      continue;
    }
    for (const field of new Set([...keys(old), ...keys(now)])) {
      if (same(old[field], now[field])) continue;
      const bump = field === "computedHash" ? /^[0-9a-f]{64}$/ : field === "version" ? /^\d+\.\d+\.\d+$/ : null;
      if (!bump || typeof old[field] !== "string" || typeof now[field] !== "string" || !bump.test(old[field]) || !bump.test(now[field])) {
        reasons.push(`${file}: skill ${name}: "${field}" changed`);
      }
    }
  }
  return reasons;
}

/** Whether a file is text the app does not ship: Markdown outside src/ and public/. */
export const isText = (file) => file.endsWith(".md") && !/^(src|public)\//.test(file);

/**
 * The kind of the update from `older` (a commit or a tree) to `newer` in the git repo at `dir`. `aliases` maps a commit
 * of lernapps/tooling to the tag it is the commit of (normalizePins); without it, a commit and its tag differ.
 */
export function updateKind(dir, older, newer, { aliases = {} } = {}) {
  const git = (...args) => spawnSync("git", ["-C", dir, ...args], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  const json = (commit, file) => {
    const shown = git("show", `${commit}:${file}`);
    if (shown.status !== 0) return undefined;
    try {
      return JSON.parse(shown.stdout);
    } catch {
      return null;
    }
  };
  const diff = git("diff", "--name-status", "--no-renames", older, newer);
  if (diff.status !== 0) return { kind: "review", reasons: [`git diff ${older} ${newer}: ${diff.stderr.trim()}`] };
  const reasons = [];
  for (const line of diff.stdout.split("\n").filter(Boolean)) {
    const [status, file] = line.split("\t");
    if (isText(file)) continue;
    const name = basename(file);
    if (status === "M" && isWorkflow(file)) {
      const before = git("show", `${older}:${file}`);
      const after = git("show", `${newer}:${file}`);
      if (before.status === 0 && after.status === 0 && sameWorkflow(before.stdout, after.stdout, aliases)) continue;
    }
    if (status === "M" && file === ".devcontainer/devcontainer.json") {
      const before = git("show", `${older}:${file}`);
      const after = git("show", `${newer}:${file}`);
      if (before.status === 0 && after.status === 0 && devcontainerBump(before.stdout, after.stdout)) continue;
    }
    if (status === "M" && file === "skills-lock.json") {
      const before = json(older, file);
      const after = json(newer, file);
      if (!before || !after) {
        reasons.push(`${file}: not valid JSON`);
      } else {
        reasons.push(...skillsLockChanges(file, before, after));
      }
      continue;
    }
    if (status !== "M" || (name !== "package.json" && name !== "package-lock.json")) {
      reasons.push(`${file}: ${{ A: "added", D: "deleted" }[status] ?? "changed"}`);
      continue;
    }
    const before = json(older, file);
    const after = json(newer, file);
    if (!before || !after) {
      reasons.push(`${file}: not valid JSON`);
      continue;
    }
    if (name === "package.json") {
      reasons.push(...packageChanges(file, before, after));
    } else {
      reasons.push(...lockChanges(file, before, after));
    }
  }
  return { kind: reasons.length === 0 ? "auto" : "review", reasons };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const [dir, older, newer] = process.argv.slice(2);
  if (!dir || !older || !newer) {
    process.stderr.write("Usage: node scripts/update-kind.mjs <app repo dir> <base commit or tree> <new commit>\n");
    process.exit(2);
  }
  process.stdout.write(`${JSON.stringify(updateKind(dir, older, newer))}\n`);
}
