"use client";

import { Fragment, useMemo, useState, type ReactNode } from "react";
import { check, hasHandTypedNaira, type Hit } from "@/lib/words";

const SAMPLE =
  "Send crypto to your friends instantly! Our revolutionary wallet makes cross-border transactions seamless, with no fees ever.";

const KIND_LABEL: Record<Hit["rule"]["kind"], string> = {
  banned: "Word rule",
  claim: "Claim we can't make",
  hype: "Hype",
};

/** Paste any copy; see every word-rule and claim problem, with what to say instead. */
export function CopyChecker() {
  const [text, setText] = useState(SAMPLE);
  const hits = useMemo(() => check(text), [text]);
  const naira = hasHandTypedNaira(text);

  const parts: ReactNode[] = [];
  let at = 0;
  hits.forEach((h, i) => {
    if (h.start > at) parts.push(<Fragment key={`t${i}`}>{text.slice(at, h.start)}</Fragment>);
    parts.push(
      <mark key={`m${i}`} className={`hit hit-${h.rule.kind}`} title={h.rule.say}>
        {h.text}
      </mark>,
    );
    at = h.end;
  });
  parts.push(<Fragment key="end">{text.slice(at)}</Fragment>);

  const unique = new Map<string, Hit>();
  for (const h of hits) if (!unique.has(h.rule.word)) unique.set(h.rule.word, h);

  return (
    <div className="checker">
      <div className="checker-input">
        <label htmlFor="copy" className="kicker">
          Paste your copy
        </label>
        <textarea id="copy" value={text} rows={7} onChange={(e) => setText(e.target.value)} spellCheck />
        <p className="checker-preview" aria-live="polite">
          {parts}
        </p>
      </div>
      <div className="checker-out" aria-live="polite">
        {hits.length === 0 && !naira ? (
          <p className="checker-ok">
            <span className="tick">✓</span> Nothing breaks the word rules. Now check every claim against{" "}
            <a href="/product-truth/">Product truth</a>.
          </p>
        ) : (
          <>
            <p className="checker-count">
              {hits.length} {hits.length === 1 ? "thing" : "things"} to fix
            </p>
            <ul className="checker-list">
              {[...unique.values()].map((h) => (
                <li key={h.rule.word}>
                  <span className={`hit-tag hit-${h.rule.kind}`}>{KIND_LABEL[h.rule.kind]}</span>
                  <strong>&ldquo;{h.text}&rdquo;</strong>
                  <span>{h.rule.say}</span>
                </li>
              ))}
              {naira && (
                <li>
                  <span className="hit-tag hit-claim">Money rule</span>
                  <strong>Naira</strong>
                  <span>Only where the money really is Naira. Otherwise use the scene&rsquo;s own currency.</span>
                </li>
              )}
            </ul>
          </>
        )}
        <p className="footnote">The checker catches words, not meaning. A clean result still needs a human read.</p>
      </div>
    </div>
  );
}
