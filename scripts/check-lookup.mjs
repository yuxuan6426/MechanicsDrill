import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import assert from "node:assert/strict";
import { lookup, items, course, version, chapters } from "./lookup.mjs";
const root = new URL("../", import.meta.url);
const read = (rel) =>
  readFileSync(new URL(rel, root), "utf8").replace(/\r\n/g, "\n");
const sync = process.argv.includes("--write");
const json = (data) => JSON.stringify(data, null, 2) + "\n";
const index = { bankVersion: version, count: items.length, items };
const generated = {
  "public/questions.json": json(index),
  "public/guide/entries.js": "window.ENTRIES = " + json(items).trim() + ";\n",
};
for (const rel of ["llms.txt", "llms-full.txt", "agent.json"])
  generated["public/" + rel] = read(rel);
for (const [rel, body] of Object.entries(generated)) {
  if (sync) writeFileSync(new URL(rel, root), body);
  else if (read(rel) !== body)
    throw Error("Stale " + rel + ". Run npm run agent:sync.");
}
const manifest = JSON.parse(read("agent.json"));
assert.equal(manifest.base, course.site);
assert.equal(manifest.network, false);
assert.equal(lookup(["list"]).count, items.length);
assert.equal(
  chapters.map((x) => lookup(["list", x]).count).reduce((a, b) => a + b),
  items.length,
);
assert.equal(lookup(["search", "no such exercise 90009900"]).count, 0);
let variants = 0;
for (const item of items) {
  const prompt = lookup(["show", item.id]);
  assert.equal(prompt.question.id, item.id);
  assert.ok(prompt.question.prompt && prompt.question.source.page);
  assert.ok(!("answer" in prompt));
  for (const key of [
    "expected",
    "result",
    "judgment",
    "check",
    "variants",
    "solution",
    "answer",
  ]) {
    assert.ok(!(key in item) && !(key in prompt.question));
  }
  const matches = lookup(["search", item.en]);
  assert.ok(matches.items.some((q) => q.id === item.id));
  for (const m of item.methods) {
    const r = lookup(["show", item.id, m]);
    assert.equal(r.view, m);
    assert.equal(r.answer.markdown, read(r.answer.origin).trim());
    assert.equal(r.question.prompt, prompt.question.prompt);
    variants++;
  }
}
for (const ex of manifest.examples) {
  assert.deepEqual(ex.argv.slice(0, 2), ["node", "cli.mjs"]);
  const result = spawnSync(process.execPath, ex.argv.slice(1), {
    cwd: root,
    encoding: "utf8",
  });
  assert.equal(result.status, 0);
  const payload = JSON.parse(result.stdout);
  for (const [path, value] of Object.entries(ex.expect))
    assert.deepEqual(
      path.split(".").reduce((obj, key) => obj[key], payload),
      value,
    );
  for (const key of ex.absent || []) assert.ok(!(key in payload));
}
for (const args of [
  ["show", "9.99"],
  ["show", items[0].id, "__unknown__"],
  ["show", "../"],
  ["search", "  "],
  ["list", "__unknown__"],
]) {
  const result = spawnSync(process.execPath, ["cli.mjs", ...args], {
    cwd: root,
    encoding: "utf8",
  });
  assert.equal(result.status, 2);
  assert.equal(result.stdout, "");
  assert.equal(JSON.parse(result.stderr).ok, false);
}
if (process.argv.includes("--dist")) {
  for (const rel of Object.keys(generated))
    assert.equal(read("dist/" + rel.slice(7)), read(rel));
  for (const rel of ["index.html", "app.js", "styles.css", "course.js"])
    assert.equal(read("dist/guide/" + rel), read("public/guide/" + rel));
}
console.log(
  "Verified " +
    items.length +
    " question-only results, " +
    variants +
    " authored answer views, " +
    manifest.examples.length +
    " examples and 5 errors.",
);
