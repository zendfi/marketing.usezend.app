// Writes the files AI tools read, into public/ (so they ship with the site):
//   /llms.txt                    index of the handbook, for tools that follow the llms.txt idea
//   /llms-full.txt               every chapter in one file
//   /md/<slug>.md, /md/readme.md each chapter as Markdown
//   /assistant-instructions.md   the prompt for a Claude Project, Gemini Gem or ChatGPT project
//   /zend-handbook-for-ai.md     instructions + the whole handbook: the one file to upload
// Runs before every build (package.json "prebuild"), after content is synced.

import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { SITE_URL, absoluteLinks, chapters, instructions, readme } from "./handbook-files.mjs";

const pub = join(dirname(dirname(fileURLToPath(import.meta.url))), "public");
const all = chapters();
const today = new Date().toISOString().slice(0, 10);

rmSync(join(pub, "md"), { recursive: true, force: true });
mkdirSync(join(pub, "md"), { recursive: true });

for (const c of all) writeFileSync(join(pub, "md", `${c.slug}.md`), absoluteLinks(c.md));
writeFileSync(join(pub, "md", "readme.md"), absoluteLinks(readme()));

const prompt = instructions();
writeFileSync(join(pub, "assistant-instructions.md"), prompt + "\n");

const index = [
  "# Zend marketing handbook",
  "",
  "> How Zend tells its story: vision, positioning, the claims register (what's live and what we must never say), ZendID and Ziro, the builder platform, voice and word rules, visual identity, audiences, campaigns and copy, and answers to tough questions. Team only.",
  "",
  `Built ${today}. Every chapter is also on the site at ${SITE_URL || ""}/<chapter>/. Reading it for a team member is welcome; indexing and training aren't.`,
  "",
  "## Instructions",
  "",
  `- [Assistant instructions](${SITE_URL}/assistant-instructions.md): the rules an assistant must follow when writing for Zend`,
  "",
  "## Chapters",
  "",
  `- [Start here](${SITE_URL}/md/readme.md): Zend in one breath, the five rules, the status labels`,
  ...all.map((c) => `- [${c.number} · ${c.title}](${SITE_URL}/md/${c.slug}.md): ${c.blurb}`),
  "",
  "## Optional",
  "",
  `- [Everything in one file](${SITE_URL}/llms-full.txt)`,
  "",
].join("\n");
writeFileSync(join(pub, "llms.txt"), index);

const body = [absoluteLinks(readme()), ...all.map((c) => absoluteLinks(c.md))].join("\n\n---\n\n");
writeFileSync(join(pub, "llms-full.txt"), `# Zend marketing handbook (all chapters, ${today})\n\n${body}\n`);

writeFileSync(
  join(pub, "zend-handbook-for-ai.md"),
  [
    `# Zend marketing handbook, for AI assistants (${today})`,
    "",
    "Team only. This file has two parts: the instructions an assistant must follow, then the full handbook it must follow them with.",
    "",
    "# Part 1: Instructions",
    "",
    prompt,
    "",
    "# Part 2: The handbook",
    "",
    body,
    "",
  ].join("\n"),
);

console.log(`ai files: ${all.length} chapters, llms.txt, llms-full.txt, zend-handbook-for-ai.md`);
