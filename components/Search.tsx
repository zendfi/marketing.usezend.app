"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Entry = { slug: string; chapter: string; number: string; heading: string; id: string; text: string };

let cache: Entry[] | null = null;

function score(e: Entry, terms: string[]): number {
  const h = e.heading.toLowerCase();
  const t = e.text.toLowerCase();
  let s = 0;
  for (const term of terms) {
    const inH = h.includes(term);
    const inT = t.includes(term);
    if (!inH && !inT) return 0;
    s += (inH ? 6 : 0) + (inT ? 1 + Math.min(4, t.split(term).length - 1) : 0);
  }
  return s;
}

function snippet(text: string, terms: string[]): { before: string; hit: string; after: string } {
  const lower = text.toLowerCase();
  const at = terms.map((t) => lower.indexOf(t)).filter((i) => i >= 0).sort((a, b) => a - b)[0] ?? 0;
  const term = terms.find((t) => lower.indexOf(t) === at) ?? "";
  const from = Math.max(0, at - 60);
  return {
    before: (from > 0 ? "…" : "") + text.slice(from, at),
    hit: text.slice(at, at + term.length),
    after: text.slice(at + term.length, at + term.length + 110) + "…",
  };
}

/** Search across every chapter. The index is built at build time (/search-index.json). */
export function Search({ onClose }: { onClose: () => void }) {
  const [entries, setEntries] = useState<Entry[] | null>(cache);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
    input.current?.focus();
    if (!cache) {
      fetch("/search-index.json")
        .then((r) => r.json())
        .then((d: Entry[]) => {
          cache = d;
          setEntries(d);
        })
        .catch(() => setEntries([]));
    }
  }, []);

  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  const results = useMemo(() => {
    if (!entries || !terms.length) return [];
    return entries
      .map((e) => ({ e, s: score(e, terms) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 12)
      .map((x) => x.e);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [entries, q]);

  const go = (e: Entry) => {
    window.location.href = `/${e.slug}/${e.id ? `#${e.id}` : ""}`;
    onClose();
  };

  return (
    <dialog
      ref={dialog}
      className="search"
      aria-label="Search the handbook"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialog.current) dialog.current?.close();
      }}
    >
      <div className="search-box">
        <input
          ref={input}
          value={q}
          placeholder="Search: “encrypted”, “Ziro fee”, “money link”…"
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(a + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(a - 1, 0));
            } else if (e.key === "Enter" && results[active]) {
              go(results[active]);
            }
          }}
        />
        <ul className="search-results">
          {!entries && <li className="search-empty">Loading…</li>}
          {entries && terms.length > 0 && results.length === 0 && (
            <li className="search-empty">Nothing in the handbook. If it&rsquo;s a claim, assume we can&rsquo;t make it and ask product.</li>
          )}
          {results.map((e, i) => {
            const s = snippet(e.text, terms);
            return (
              <li key={`${e.slug}-${e.id}-${i}`}>
                <button type="button" className={i === active ? "search-hit is-active" : "search-hit"} onMouseEnter={() => setActive(i)} onClick={() => go(e)}>
                  <span className="search-where">
                    {e.number} · {e.chapter}
                  </span>
                  <strong>{e.heading}</strong>
                  <span className="search-snip">
                    {s.before}
                    <mark>{s.hit}</mark>
                    {s.after}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="search-foot">
          <kbd>↑</kbd> <kbd>↓</kbd> to move · <kbd>Enter</kbd> to open · <kbd>Esc</kbd> to close
        </p>
      </div>
    </dialog>
  );
}
