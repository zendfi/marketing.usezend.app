// The word rules from docs/marketing/06-voice-and-language.md and
// .kiro/steering/user-facing-language.md, as data for the copy checker on /tools/.
// When those rules change, change this list in the same commit.

export type Rule = { pattern: RegExp; word: string; say: string; kind: "banned" | "claim" | "hype" };

const r = (word: string, say: string, kind: Rule["kind"] = "banned", src?: string): Rule => ({
  pattern: new RegExp(src ?? `\\b${word.replace(/[-/\\^$*+?.()|[\]{}]/g, "\\$&").replace(/ /g, "\\s+")}s?\\b`, "gi"),
  word,
  say,
  kind,
});

export const RULES: Rule[] = [
  // Never in public copy.
  r("blockchain", "Leave it out. Say what happens: \"it shows up in their currency\"."),
  r("on-chain", "Leave it out."),
  r("chain", "Leave it out."),
  r("crypto", "Leave it out. Zend isn't a crypto app to the people who use it."),
  r("cryptocurrency", "Leave it out."),
  r("Sui", "Leave it out (spokesperson detail only, see Tough questions)."),
  r("USDC", "your balance, your Zend"),
  r("USDSui", "your balance, your Zend"),
  r("stablecoin", "your balance, your Zend"),
  r("token", "Leave it out."),
  r("coin", "Leave it out."),
  r("wallet address", "\"can send money straight to you\""),
  r("wallet", "your balance, your Zend"),
  r("address", "your @name"),
  r("gas", "Leave it out. Zend covers it."),
  r("network fee", "Leave it out. Zend covers it."),
  r("transaction", "send, pay, payment"),
  r("digest", "Leave it out."),
  r("signature", "confirm it's you"),
  r("signing", "confirm it's you"),
  r("seed phrase", "\"no long code to write down\""),
  r("recovery phrase", "\"no long code to write down\""),
  r("private key", "Leave it out."),
  r("escrow", "money link, or \"held safely until the rules say who gets it\""),
  r("smart contract", "\"held safely until the rules say who gets it\""),
  r("contract", "\"held safely until the rules say who gets it\""),
  r("zkLogin", "Sign in with Google"),
  r("proof", "a check"),
  r("explorer", "Leave it out."),
  r("Web3", "Leave it out."),
  r("DeFi", "Leave it out."),
  r("KYC", "\"a check that you're a real person\" (badge), or \"an identity check with our banking partner\""),
  r("claim", "collect", "banned", "\\bclaim(s|ed|ing)?\\b"),
  r("reclaim", "take back", "banned", "\\breclaim(s|ed|ing)?\\b"),
  r("give link", "money link"),
  r("zlink", "money link"),
  r("payment request", "ask link"),
  r("ZendFi", "Zend"),
  r("Zend!", "Zend", "banned", "\\bZend!"),
  // Claims we can't make (03 Product truth).
  r("instant", "in seconds", "claim", "\\binstant(ly)?\\b"),
  r("no fees ever", "\"Free between people.\"", "claim", "\\bno fees,?\\s+ever\\b"),
  r("free forever", "\"Free to start\" (builders) or \"Free between people\".", "claim"),
  r("encrypted", "Chats aren't end-to-end encrypted. Don't claim it.", "claim", "\\b(end-to-end\\s+)?encrypt(ed|ion)\\b"),
  r("interest", "No interest product. Leave it out.", "claim", "\\b(earn\\s+)?interest\\b"),
  r("yield", "No interest product. Leave it out.", "claim"),
  r("bank account", "Zend isn't a bank. Say \"your Zend\".", "claim"),
  r("open protocol", "\"open for anyone to build on\"", "claim"),
  r("permissionless", "\"open for anyone to build on\"", "claim"),
  r("decentralised", "\"open for anyone to build on\"", "claim", "\\bdecentrali[sz]ed\\b"),
  r("unhackable", "Never. Say how it's built instead.", "claim"),
  r("your palm is your ID", "VISION only, decks and founder talks. See Ziro.", "claim", "\\bpalm\\s+is\\s+your\\s+id\\b"),
  r("one person, one account", "VISION only. Today's check means \"real person\".", "claim", "\\bone\\s+(real\\s+)?person,?\\s+one\\s+(account|zend)\\b"),
  r("verified identity", "\"Verified real person\"", "claim"),
  r("Venmo killer", "Don't compare by name. \"A payments app is a product. Zend is a network.\"", "claim", "\\b(venmo|cash\\s*app)\\b"),
  // Hype words (06 Voice).
  ...[
    "revolutionary",
    "revolutionise",
    "revolutionize",
    "seamless",
    "seamlessly",
    "frictionless",
    "leverage",
    "empower",
    "ecosystem",
    "solution",
    "world-class",
    "next-gen",
    "cutting-edge",
    "game-changer",
    "game-changing",
    "disrupt",
    "delve",
  ].map((w) => r(w, "Say what it does, plainly.", "hype")),
];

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

/** The brand rule for money: amounts never typed by hand with "$" or "₦" as the default. */
export function hasHandTypedNaira(text: string): boolean {
  return /₦|\bNGN\b|\bnaira\b/i.test(text);
}
