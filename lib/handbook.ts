// Reads the handbook from ./content/*.md at build time. ./content is a copy of docs/marketing
// made by scripts/sync-content.mjs (it runs before dev and build). Edit docs/marketing, not
// ./content. Nothing here runs in the browser.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { Marked, type Tokens } from "marked";

export const DOCS_DIR = join(process.cwd(), "content");

export type Chapter = {
  file: string;
  slug: string;
  number: string;
  title: string;
  blurb: string;
};

export type Heading = { id: string; text: string; depth: number };

export type Rendered = { html: string; headings: Heading[]; hasStatus: boolean };

export type SearchEntry = { slug: string; chapter: string; number: string; heading: string; id: string; text: string };

const STATUS = ["EARLY ACCESS", "ROLLING OUT", "LIVE", "COMING", "VISION"] as const;

function read(file: string): string {
  return readFileSync(join(DOCS_DIR, file), "utf8");
}

/** "01-vision-and-story.md" → "vision-and-story". */
export function slugFor(file: string): string {
  return file.replace(/^\d+-/, "").replace(/\.md$/, "");
}

function plain(md: string): string {
  return md
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\*\*([^*]*)\*\*/g, "$1")
    .replace(/\*([^*]*)\*/g, "$1")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .trim();
}

export function idFor(text: string): string {
  return plain(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, "-")
    .replace(/^-|-$/g, "");
}

/** Descriptions come from the README's "Read in this order" table, so they stay in one place. */
function blurbs(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of read("README.md").split("\n")) {
    const m = line.match(/^\|\s*\d+\s*\|\s*\[[^\]]+\]\((\d+-[^)]+\.md)\)\s*\|\s*(.+?)\s*\|\s*$/);
    if (m) out[m[1]] = plain(m[2]);
  }
  return out;
}

export function chapters(): Chapter[] {
  const b = blurbs();
  return readdirSync(DOCS_DIR)
    .filter((f) => /^\d+-.+\.md$/.test(f))
    .sort()
    .map((file) => {
      const h1 = read(file).match(/^#\s+(.+)$/m)?.[1] ?? file;
      const m = h1.match(/^(\d+)\s*·\s*(.+)$/);
      return {
        file,
        slug: slugFor(file),
        number: m?.[1] ?? "",
        title: plain(m?.[2] ?? h1),
        blurb: b[file] ?? "",
      };
    });
}

export function chapter(slug: string): Chapter | undefined {
  return chapters().find((c) => c.slug === slug);
}

/** When the handbook was last edited, for the "updated" line. */
export function updatedAt(): Date {
  let t = 0;
  for (const f of readdirSync(DOCS_DIR)) if (f.endsWith(".md")) t = Math.max(t, statSync(join(DOCS_DIR, f)).mtimeMs);
  return new Date(t);
}

/** Status words become coloured labels, and rows that carry one can be filtered. */
function badge(word: string, rest = ""): string {
  const cls = word.toLowerCase().replace(" ", "-");
  return `<span class="status status-${cls}">${word}</span>${rest ? `<span class="status-note">${rest}</span>` : ""}`;
}

function decorate(html: string): string {
  const words = STATUS.join("|");
  return html
    .replace(new RegExp(`<strong>(${words})</strong>`, "g"), (_, w) => badge(w))
    .replace(new RegExp(`(<td[^>]*>)(${words})((?:\\s*\\([^<]*\\))?)(:?)`, "g"), (_, td, w, rest, colon) => `${td}${badge(w, rest.trim())}${colon ? " " : ""}`)
    .replace(new RegExp(`(?<=[>\\s.])(${words}): `, "g"), (_, w) => `${badge(w)} `);
}

function linkFor(href: string): string {
  const m = href.match(/^(\d+-[a-z-]+)\.md(#.*)?$/);
  if (m) return `/${slugFor(m[1] + ".md")}/${m[2] ?? ""}`;
  if (href === "README.md") return "/";
  return href;
}

/** Turns one handbook file into HTML, its headings (for the page menu) and whether it has labels. */
export function render(file: string, opts: { dropTitle?: boolean } = {}): Rendered {
  let md = read(file);
  if (opts.dropTitle) md = md.replace(/^#\s+.+\n/, "");
  // Bare file references in prose ("see `03-product-truth.md`") become links too.
  md = md.replace(/`(\d+-[a-z-]+\.md)`/g, (_, f) => `[${f.replace(/\.md$/, "")}](${f})`);

  const headings: Heading[] = [];
  const seen = new Map<string, number>();
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, { tokens, depth, text }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        let id = idFor(text);
        const n = seen.get(id) ?? 0;
        seen.set(id, n + 1);
        if (n) id = `${id}-${n}`;
        if (depth <= 3) headings.push({ id, text: plain(text), depth });
        const anchor = depth > 1 ? `<a class="anchor" href="#${id}" aria-label="Link to this section">#</a>` : "";
        return `<h${depth} id="${id}">${inner}${anchor}</h${depth}>\n`;
      },
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, { href, tokens }: Tokens.Link) {
        const to = linkFor(href);
        const ext = /^https?:/.test(to);
        return `<a href="${to}"${ext ? ' target="_blank" rel="noreferrer"' : ""}>${this.parser.parseInline(tokens)}</a>`;
      },
      table(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, token: Tokens.Table) {
        // Each cell carries its column name, so phones can show rows as stacked label/value pairs.
        const labels = token.header.map((c) => plain(c.text).replace(/"/g, "&quot;"));
        const head = `<tr>${token.header.map((c) => `<th>${this.parser.parseInline(c.tokens)}</th>`).join("")}</tr>`;
        const body = token.rows
          .map((r) => `<tr>${r.map((c, i) => `<td data-label="${labels[i] ?? ""}">${this.parser.parseInline(c.tokens)}</td>`).join("")}</tr>`)
          .join("\n");
        return `<div class="table"><table><thead>${head}</thead><tbody>${body}</tbody></table></div>\n`;
      },
    },
  });

  const html = decorate(marked.parse(md, { async: false }) as string);
  return { html, headings, hasStatus: html.includes('class="status ') };
}

/** One section of README.md, rendered (the home page reuses the README's own words). */
export function readmeSection(title: string): string {
  const md = read("README.md");
  const start = md.indexOf(`## ${title}`);
  if (start < 0) return "";
  const rest = md.slice(start + title.length + 3);
  const end = rest.search(/\n## /);
  const body = end < 0 ? rest : rest.slice(0, end);
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      link(this: { parser: { parseInline: (t: Tokens.Generic[]) => string } }, { href, tokens }: Tokens.Link) {
        return `<a href="${linkFor(href)}">${this.parser.parseInline(tokens)}</a>`;
      },
    },
  });
  return decorate(marked.parse(body.replace(/`(\d+-[a-z-]+\.md)`/g, (_, f) => `[${f.replace(/\.md$/, "")}](${f})`), { async: false }) as string);
}

/** Every section of every chapter, for the search box. */
export function searchIndex(): SearchEntry[] {
  const out: SearchEntry[] = [];
  for (const c of chapters()) {
    let heading = c.title;
    let id = "";
    let buf: string[] = [];
    const flush = () => {
      const text = plain(buf.join(" ").replace(/\|/g, " ").replace(/-{3,}/g, " ").replace(/\s+/g, " "));
      if (text) out.push({ slug: c.slug, chapter: c.title, number: c.number, heading, id, text });
      buf = [];
    };
    for (const line of read(c.file).split("\n")) {
      const h = line.match(/^(#{2,3})\s+(.+)$/);
      if (h) {
        flush();
        heading = plain(h[2]);
        id = idFor(h[2]);
      } else if (!line.startsWith("# ")) {
        buf.push(line);
      }
    }
    flush();
  }
  return out;
}
