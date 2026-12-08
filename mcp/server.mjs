#!/usr/bin/env node
// Zend marketing handbook as an MCP server (stdio), for Claude Desktop, Claude Code, Gemini CLI,
// Codex, Cursor, VS Code and any other MCP client. No dependencies: run it with `node`.
//
//   node marketing-site/mcp/server.mjs
//
// It reads the handbook from docs/marketing (or marketing-site/content), so it always matches
// what's in the repo. Tools: search_handbook, read_chapter, list_chapters, check_copy.
// Resources: every chapter. Prompts: write_copy, review_copy. stdout carries protocol messages
// only; anything else goes to stderr.

import { createInterface } from "node:readline";
import { SITE_URL, absoluteLinks, chapters, checkCopy, instructions, readme, search, sections } from "../scripts/handbook-files.mjs";

const VERSION = "1.0.0";
const PROTOCOLS = ["2025-06-18", "2025-03-26", "2024-11-05"];

// Read fresh on every call, so edits to the handbook show up without restarting the client.
const load = () => {
  const all = chapters();
  return { all, secs: sections(all) };
};

const find = (all, name) => {
  const q = String(name ?? "").toLowerCase().trim().replace(/\.md$/, "");
  if (q === "readme" || q === "start" || q === "00") return { slug: "readme", number: "00", title: "Start here", md: readme() };
  return all.find((c) => c.slug === q || c.number === q.padStart(2, "0") || c.title.toLowerCase() === q || c.file.replace(/\.md$/, "") === q);
};

const text = (t) => ({ content: [{ type: "text", text: t }] });

const TOOLS = [
  {
    name: "search_handbook",
    title: "Search the Zend marketing handbook",
    description:
      "Search every section of the Zend marketing handbook. Use it before writing or reviewing anything: to check whether a feature is LIVE, what a claim may say, the word rules, the voice, visual rules, audiences or approved copy. Returns the matching sections in full.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "What to look for, e.g. \"money links\", \"encrypted chats\", \"Ziro fee\", \"ZendID\", \"one person one account\"." },
        limit: { type: "integer", minimum: 1, maximum: 12, description: "How many sections to return (default 5)." },
      },
      required: ["query"],
    },
  },
  {
    name: "read_chapter",
    title: "Read a handbook chapter",
    description:
      "Read one chapter of the handbook in full, as Markdown. Accepts a number (\"03\"), a slug (\"product-truth\") or \"readme\" for the start page. Chapter 03 (product-truth) is the claims register: what's LIVE, EARLY ACCESS, ROLLING OUT, COMING or VISION, and what must never be said.",
    inputSchema: {
      type: "object",
      properties: { chapter: { type: "string", description: "Number, slug or \"readme\". See list_chapters." } },
      required: ["chapter"],
    },
  },
  {
    name: "list_chapters",
    title: "List handbook chapters",
    description: "List the handbook's chapters with what each is for.",
    inputSchema: { type: "object", properties: {} },
  },
  {
    name: "check_copy",
    title: "Check copy against Zend's word rules",
    description:
      "Check a piece of marketing copy against Zend's word rules: words never used in public (crypto terms), claims Zend can't make (\"instant\", \"encrypted\", \"no fees ever\"…) and hype words. Returns each problem with what to say instead. It checks words, not meaning: also verify every factual claim with search_handbook or read_chapter(\"03\").",
    inputSchema: {
      type: "object",
      properties: { text: { type: "string", description: "The copy to check." } },
      required: ["text"],
    },
  },
];

function callTool(name, args = {}) {
  const { all, secs } = load();
  switch (name) {
    case "search_handbook": {
      const limit = Math.min(12, Math.max(1, Number(args.limit) || 5));
      const hits = search(String(args.query ?? ""), secs, limit);
      if (!hits.length) {
        return text(
          `Nothing in the handbook matches "${args.query}". If this is a claim about Zend, treat it as not approved: don't make it, and flag it for product sign-off.`,
        );
      }
      return text(
        hits
          .map((s) => `## ${s.number} · ${s.chapter} › ${s.heading}\nSource: ${s.url}\n\n${absoluteLinks(s.text)}`)
          .join("\n\n---\n\n"),
      );
    }
    case "read_chapter": {
      const c = find(all, args.chapter);
      if (!c) return { ...text(`No chapter "${args.chapter}". Chapters: ${all.map((x) => `${x.number} ${x.slug}`).join(", ")}, readme.`), isError: true };
      return text(`Source: ${SITE_URL}/${c.slug === "readme" ? "" : `${c.slug}/`}\n\n${absoluteLinks(c.md)}`);
    }
    case "list_chapters":
      return text(
        ["00 readme: Start here. Zend in one breath, the five rules, the status labels.", ...all.map((c) => `${c.number} ${c.slug}: ${c.title}. ${c.blurb}`)].join("\n"),
      );
    case "check_copy": {
      const { hits, naira } = checkCopy(String(args.text ?? ""));
      const lines = hits.map((h) => `- "${h.found}" (${h.kind === "banned" ? "word rule" : h.kind === "claim" ? "claim we can't make" : "hype"}): ${h.say_instead}`);
      if (naira) lines.push("- Naira (money rule): only where the money really is Naira. Otherwise use the scene's own currency.");
      return text(
        lines.length
          ? `${lines.length} thing${lines.length === 1 ? "" : "s"} to fix:\n${lines.join("\n")}\n\nThe checker catches words, not meaning. Also check every factual claim against chapter 03.`
          : "Nothing breaks the word rules. Now check every factual claim against chapter 03 (read_chapter \"03\") before publishing.",
      );
    }
    default:
      return null;
  }
}

const PROMPTS = [
  {
    name: "write_copy",
    title: "Write Zend copy",
    description: "Write marketing copy that follows the handbook, with a claims check.",
    arguments: [
      { name: "brief", description: "What it's for and what it should say.", required: true },
      { name: "channel", description: "Where it runs: post, ad, video script, email, press, deck…", required: false },
      { name: "audience", description: "Who it's for (see chapter 08).", required: false },
    ],
  },
  {
    name: "review_copy",
    title: "Review copy for Zend",
    description: "Review a draft against the word rules and the claims register, and return a fixed version.",
    arguments: [{ name: "draft", description: "The copy to review.", required: true }],
  },
];

function getPrompt(name, a = {}) {
  if (name === "write_copy") {
    return {
      description: "Write Zend copy",
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Write Zend marketing copy.\n\nBrief: ${a.brief ?? ""}\nChannel: ${a.channel || "not given"}\nAudience: ${a.audience || "not given"}\n\nFirst use search_handbook (and read_chapter "03" for any feature you mention) so every claim is LIVE. Give two or three options in Zend's voice, each with its content pillar and audience. Run check_copy on each option. End with a claims check table: claim, status, OK / reword / needs sign-off.`,
          },
        },
      ],
    };
  }
  if (name === "review_copy") {
    return {
      description: "Review copy for Zend",
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text: `Review this draft for Zend.\n\n---\n${a.draft ?? ""}\n---\n\nRun check_copy on it, and check each factual claim with search_handbook or read_chapter "03". Quote each problem, name the rule and chapter it breaks, and give the fixed line. End with a clean version.`,
          },
        },
      ],
    };
  }
  return null;
}

function resources() {
  const { all } = load();
  return [
    { uri: "zend-handbook://readme", name: "00 · Start here", description: "Zend in one breath, the five rules, the status labels.", mimeType: "text/markdown" },
    ...all.map((c) => ({ uri: `zend-handbook://${c.slug}`, name: `${c.number} · ${c.title}`, description: c.blurb, mimeType: "text/markdown" })),
    { uri: "zend-handbook://assistant-instructions", name: "Assistant instructions", description: "The rules an assistant follows when writing for Zend.", mimeType: "text/markdown" },
  ];
}

function readResource(uri) {
  const slug = String(uri).replace(/^zend-handbook:\/\//, "");
  if (slug === "assistant-instructions") return instructions();
  const c = find(load().all, slug);
  return c ? absoluteLinks(c.md) : null;
}

// ── JSON-RPC over stdio ──────────────────────────────────────────────────────

const send = (msg) => process.stdout.write(JSON.stringify(msg) + "\n");
const reply = (id, result) => send({ jsonrpc: "2.0", id, result });
const fail = (id, code, message) => send({ jsonrpc: "2.0", id, error: { code, message } });

function handle(msg) {
  const { id, method, params = {} } = msg;
  const isRequest = id !== undefined && id !== null;
  try {
    switch (method) {
      case "initialize":
        return reply(id, {
          protocolVersion: PROTOCOLS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOLS[0],
          capabilities: { tools: {}, resources: {}, prompts: {} },
          serverInfo: { name: "zend-marketing-handbook", title: "Zend marketing handbook", version: VERSION },
          instructions: instructions(),
        });
      case "ping":
        return reply(id, {});
      case "tools/list":
        return reply(id, { tools: TOOLS });
      case "tools/call": {
        const r = callTool(params.name, params.arguments);
        return r ? reply(id, r) : fail(id, -32602, `Unknown tool: ${params.name}`);
      }
      case "resources/list":
        return reply(id, { resources: resources() });
      case "resources/templates/list":
        return reply(id, { resourceTemplates: [] });
      case "resources/read": {
        const t = readResource(params.uri);
        return t === null ? fail(id, -32002, `Not found: ${params.uri}`) : reply(id, { contents: [{ uri: params.uri, mimeType: "text/markdown", text: t }] });
      }
      case "prompts/list":
        return reply(id, { prompts: PROMPTS });
      case "prompts/get": {
        const p = getPrompt(params.name, params.arguments);
        return p ? reply(id, p) : fail(id, -32602, `Unknown prompt: ${params.name}`);
      }
      default:
        // Notifications (no id), e.g. notifications/initialized, get no reply.
        if (isRequest) fail(id, -32601, `Method not found: ${method}`);
    }
  } catch (e) {
    console.error(e);
    if (isRequest) fail(id, -32603, String(e?.message ?? e));
  }
}

createInterface({ input: process.stdin }).on("line", (line) => {
  if (!line.trim()) return;
  let msg;
  try {
    msg = JSON.parse(line);
  } catch {
    return send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
  }
  for (const m of Array.isArray(msg) ? msg : [msg]) handle(m);
});

console.error(`zend-marketing-handbook ${VERSION} ready (${load().all.length} chapters)`);
