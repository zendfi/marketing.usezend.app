// The copy checker's rules. The data lives in ./word-rules.json so the AI server
// (mcp/server.mjs) checks copy exactly the same way. Change the rules there, together with
// docs/marketing/06-voice-and-language.md.

import data from "./word-rules.json";

export type Rule = { pattern: RegExp; word: string; say: string; kind: "banned" | "claim" | "hype" };

type RawRule = { word: string; say: string; kind: string; src?: string };

/** Same builder as scripts/handbook-files.mjs: the word (plural allowed) as a whole word. */
function pattern(r: RawRule): RegExp {
  const plain = `\\b${r.word.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&").replace(/ /g, "\\s+")}s?\\b`;
  return new RegExp(r.src ?? plain, "gi");
}

export const RULES: Rule[] = (data.rules as RawRule[]).map((r) => ({
  pattern: pattern(r),
  word: r.word,
  say: r.say,
  kind: r.kind as Rule["kind"],
}));

export type Hit = { start: number; end: number; rule: Rule; text: string };

/** Finds every rule hit in [text], longest match first where they overlap. */
export function check(text: string): Hit[] {
  const hits: Hit[] = [];
  for (const rule of RULES) {
    rule.pattern.lastIndex = 0;
    for (const m of text.matchAll(rule.pattern)) {
      hits.push({ start: m.index ?? 0, end: (m.index ?? 0) + m[0].length, rule, text: m[0] });
    }
  }
  hits.sort((a, b) => a.start - b.start || b.end - a.end);
  const out: Hit[] = [];
  let reach = -1;
  for (const h of hits) {
    if (h.start >= reach) {
      out.push(h);
      reach = h.end;
    }
  }
  return out;
}

/** The brand rule for money: Naira only where the money really is Naira. */
export function hasHandTypedNaira(text: string): boolean {
  return /₦|\bNGN\b|\bnaira\b/i.test(text);
}
