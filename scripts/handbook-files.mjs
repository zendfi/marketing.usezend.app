// Shared by scripts/build-ai-files.mjs (static files for AI tools) and mcp/server.mjs (the local
// handbook server). Plain Node, no dependencies, so the server runs with just `node`.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const SITE = dirname(dirname(fileURLToPath(import.meta.url)));
/**
 * Where the site lives, for links inside the AI files. Set HANDBOOK_URL to override. On Vercel it
 * comes from the project's production address automatically. Elsewhere links are relative
 * ("/md/zendid.md"), which still work once a file is opened from the site.
 */
const host = process.env.HANDBOOK_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "");
export const SITE_URL = host.replace(/\/$/, "");

/** docs/marketing when the whole repo is here (freshest), else the committed copy in content/. */
export function contentDir() {
  const docs = join(SITE, "..", "docs", "marketing");
  if (existsSync(join(docs, "README.md"))) return docs;
  return join(SITE, "content");
}

const read = (dir, f) => readFileSync(join(dir, f), "utf8");
export const slugFor = (file) => file.replace(/^\d+-/, "").replace(/\.md$/, "");

export function plain(md) {
  return md
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/\*([^*]*)\*/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .trim();
}

export const idFor = (text) =>
  plain(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");

/** "see `03-product-truth.md`" → a link to the chapter's Markdown on the site. */
export function absoluteLinks(md) {
  return md
    .replace(/\]\((\d+-[a-z-]+)\.md(#[^)]*)?\)/g, (_, f, h = "") => `](${SITE_URL}/md/${slugFor(f + ".md")}.md${h})`)
    .replace(/`(\d+-[a-z-]+)\.md`/g, (_, f) => `[${f}](${SITE_URL}/md/${slugFor(f + ".md")}.md)`)
    .replace(/\]\(README\.md\)/g, `](${SITE_URL}/md/readme.md)`);
}

export function chapters(dir = contentDir()) {
  const blurbs = {};
  for (const line of read(dir, "README.md").split("\n")) {
    const m = line.match(/^\|\s*\d+\s*\|\s*\[[^\]]+\]\((\d+-[^)]+\.md)\)\s*\|\s*(.+?)\s*\|\s*$/);
    if (m) blurbs[m[1]] = plain(m[2]);
  }
  return readdirSync(dir)
    .filter((f) => /^\d+-.+\.md$/.test(f))
    .sort()
    .map((file) => {
      const md = read(dir, file);
      const h1 = md.match(/^#\s+(.+)$/m)?.[1] ?? file;
      const m = h1.match(/^(\d+)\s*·\s*(.+)$/);
      return { file, slug: slugFor(file), number: m?.[1] ?? "", title: plain(m?.[2] ?? h1), blurb: blurbs[file] ?? "", md };
    });
}

export function readme(dir = contentDir()) {
  return read(dir, "README.md");
}

export function instructions(dir = contentDir()) {
  const f = join(dir, "assistant-instructions.md");
  if (!existsSync(f)) return "";
  // Only the part after the "---" is the prompt; the top explains where to paste it.
  const md = readFileSync(f, "utf8");
  const at = md.indexOf("\n---\n");
  return (at >= 0 ? md.slice(at + 5) : md).trim();
}

/** Every ## / ### section of every chapter, with its full text. */
export function sections(all = chapters()) {
  const out = [];
  for (const c of all) {
    let heading = c.title;
    let id = "";
    let buf = [];
    const flush = () => {
      const text = buf.join("\n").trim();
      if (text) out.push({ slug: c.slug, number: c.number, chapter: c.title, heading, id, text, url: `${SITE_URL}/${c.slug}/${id ? `#${id}` : ""}` });
      buf = [];
    };
    for (const line of c.md.split("\n")) {
      const h = line.match(/^(#{2,3})\s+(.+)$/);
      if (h) {
        flush();
        heading = plain(h[2]);
        id = idFor(h[2]);
      } else if (!line.startsWith("# ")) buf.push(line);
    }
    flush();
  }
  return out;
}

/** Same scoring as the site's search box: headings count more than body text. */
export function search(query, all = sections(), limit = 6) {
  const terms = query.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) return [];
  return all
    .map((s) => {
      const h = s.heading.toLowerCase();
      const t = plain(s.text).toLowerCase();
      let score = 0;
      let matched = 0;
      for (const term of terms) {
        const inH = h.includes(term);
        const inT = t.includes(term);
        if (inH || inT) matched++;
        score += (inH ? 6 : 0) + (inT ? 1 + Math.min(4, t.split(term).length - 1) : 0);
      }
      // All terms must appear, unless the query is long; then most of them.
      const need = terms.length <= 2 ? terms.length : Math.ceil(terms.length * 0.6);
      return { s, score: matched >= need ? score : 0 };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.s);
}

// ── Copy checker (same rules and matching as the site's /tools/) ───────────────

const RULES = JSON.parse(readFileSync(join(SITE, "lib", "word-rules.json"), "utf8")).rules.map((r) => ({
  ...r,
  pattern: new RegExp(r.src ?? `\\b${r.word.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&").replace(/ /g, "\\s+")}s?\\b`, "gi"),
}));

export function checkCopy(text) {
  const hits = [];
  for (const rule of RULES) {
    rule.pattern.lastIndex = 0;
    for (const m of text.matchAll(rule.pattern)) hits.push({ start: m.index, end: m.index + m[0].length, rule, text: m[0] });
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  const out = [];
  let reach = -1;
  for (const h of hits) if (h.start >= reach) (out.push(h), (reach = h.end));
  return {
    hits: out.map((h) => ({ found: h.text, rule: h.rule.word, kind: h.rule.kind, say_instead: h.rule.say })),
    naira: /₦|\bNGN\b|\bnaira\b/i.test(text),
  };
}
