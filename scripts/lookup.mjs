import bank from "../src/data/bank.json" with { type: "json" };
import labels from "../sources/lookup.json" with { type: "json" };
import { readFileSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
const root = new URL("../", import.meta.url);
const read = (path) =>
  readFileSync(new URL(path, root), "utf8").replace(/\r\n/g, "\n");
export const version = bank.bankVersion;
export const course = labels;
const questions = new Map(bank.questions.map((q) => [q.id, q]));
if (
  questions.size !== bank.questions.length ||
  questions.size !== Object.keys(labels.titles).length
)
  throw Error("Update the title map in sources/lookup.json");
export const chapters = bank.categories.map((c) => c.id);
export const items = bank.questions.map((q) => {
  const en = labels.titles[q.id];
  if (!en || !/^[a-z0-9][a-z0-9.-]*$/i.test(q.id))
    throw Error("Missing title or invalid ID: " + q.id);
  const methods = labels.methods[q.id] || labels.methods.default;
  return {
    id: q.id,
    title: q.title,
    en,
    chapter: q.categoryId,
    tags: q.tags,
    source: { section: q.source.section, page: q.source.page },
    methods: Object.keys(methods),
    practice: labels.site + "?q=" + encodeURIComponent(q.id),
  };
});
export class QueryError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
  }
}
function bad(code, message) {
  throw new QueryError(code, message);
}
function normalize(s) {
  return s
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s·–—-]/gu, "");
}
function figures(parts) {
  const paths = new Set();
  for (const part of parts) {
    if (!part) continue;
    for (const m of part.matchAll(
      /!\[[^\]]*\]\((?:\.\/|\.\.\/\.\.\/public\/)(figures\/[^ )]+)\)/gu,
    ))
      paths.add(m[1]);
  }
  return paths;
}
export function lookup(argv) {
  const [op, id, method] = argv;
  const base = { ok: true, bankVersion: version };
  if (!op || op === "help" || op === "--help")
    return {
      ...base,
      usage: ["list [chapter]", "search <terms>", "show <id> [method]"],
      guide: "AGENTS.md",
      defaultView: "question",
    };
  if (op === "search" || op === "list") {
    const query = argv.slice(1).join(" ").trim();
    if (
      op === "list" &&
      (argv.length > 2 || (id !== undefined && !chapters.includes(id)))
    )
      bad("BAD_CHAPTER", "Available: " + chapters.join(", "));
    if (op === "search" && (!normalize(query) || query.length > 160))
      bad("BAD_QUERY", "Use 1–160 searchable characters.");
    const terms = query.split(/\s+/u).map(normalize).filter(Boolean);
    const matches = items.filter((x) => {
      if (op === "list") return !id || x.chapter === id;
      const text = normalize(
        [x.id, x.title, x.en, x.chapter, x.source.section, ...x.tags].join("|"),
      );
      return terms.every((term) => text.includes(term));
    });
    return { ...base, count: matches.length, items: matches };
  }
  if (op !== "show" || argv.length < 2 || argv.length > 3)
    bad("USAGE", "See node cli.mjs help.");
  const q = questions.get(id);
  if (!q) bad("NOT_FOUND", "Unknown ID. Use node cli.mjs list.");
  const meta = items.find((x) => x.id === id);
  const out = {
    ...base,
    view: "question",
    question: { ...meta, prompt: q.prompt, origin: labels.questions },
  };
  if (method !== undefined && method !== "question") {
    if (!meta.methods.includes(method))
      bad("BAD_METHOD", "Available for " + id + ": " + meta.methods.join(", "));
    const pick = (labels.methods[id] || labels.methods.default)[method];
    const source = pick.path.replace("{id}", id);
    if (!/^sources\/[\w./-]+\.md$/.test(source) || source.includes(".."))
      throw Error("Invalid solution path");
    const text = read(source).trim();
    if (!text) throw Error("Empty solution");
    out.view = method;
    out.answer = { origin: source, markdown: text };
  }
  const links = figures([q.prompt, out.answer?.markdown]);
  if (q.figure) links.add(q.figure);
  out.figures = Array.from(links, (path) => {
    if (
      !path.startsWith("figures/") ||
      path.includes("..") ||
      !statSync(new URL("public/" + path, root)).isFile()
    )
      throw Error("Missing figure");
    return { file: "public/" + path, url: labels.site + path };
  });
  return out;
}
