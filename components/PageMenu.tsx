"use client";

import { useEffect, useState } from "react";

type Heading = { id: string; text: string; depth: number };

/** "On this page", lighting up the section you're reading. */
export function PageMenu({ headings }: { headings: Heading[] }) {
  const items = headings.filter((h) => h.depth === 2);
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const els = items.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const top = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (top) setActive(top.target.id);
      },
      { rootMargin: "-80px 0px -65% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (items.length < 2) return null;
  return (
    <nav className="page-menu" aria-label="On this page">
      <p className="page-menu-title">On this page</p>
      <ol>
        {items.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} className={h.id === active ? "is-active" : undefined} aria-current={h.id === active ? "location" : undefined}>
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
