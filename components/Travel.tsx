"use client";

import { useEffect, useState } from "react";
import { convert, formatMoney } from "@/lib/money";
import { people } from "@/lib/people";

// The home page's "live" object: one amount travelling the world, like the Zend note on
// usezend.app. Example rates from lib/money.ts.
const STOPS = [people.lea, people.kenji, people.mum, people.rafa, people.kemi, people.minji, people.wanjiru, people.amara, people.yuri];

export function Travel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % STOPS.length), 2400);
    return () => window.clearInterval(id);
  }, []);
  const p = STOPS[i];
  const amount = formatMoney(convert(20, "GBP", p.currency ?? "USD"), p.currency ?? "USD");
  return (
    <div className="travel" aria-hidden="true">
      <div className="note">
        <p className="note-top">
          <span className="note-brand">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/zend-mark.png" alt="" width={18} height={18} /> ZEND
          </span>
          <span className="note-serial">No. 000001</span>
        </p>
        <p key={p.name} className="note-amount" suppressHydrationWarning>
          {amount}
        </p>
        <p className="note-from">From Priya · &ldquo;for the team 🍻&rdquo;</p>
        <span className="stamp">WORKS ANYWHERE ✦</span>
      </div>
      <p key={`l-${p.name}`} className="landed" suppressHydrationWarning>
        <span className="avatar" style={{ background: p.tint }}>
          {p.name.charAt(0)}
        </span>
        Landed with <strong>{p.name}</strong> {p.city === "the Moon" ? "on" : "in"} {p.city}
      </p>
      <p className="travel-note">Example amounts at an example rate.</p>
    </div>
  );
}
