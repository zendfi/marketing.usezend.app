"use client";

import { useState } from "react";
import { convert, formatMoney, type Currency } from "@/lib/money";
import { people, type Person } from "@/lib/people";

const CAST = Object.values(people).filter((p): p is Person & { currency: Currency; city: string } => !!p.currency && !!p.city);

const NAMES: Record<Currency, string> = {
  USD: "dollars",
  EUR: "euros",
  GBP: "pounds",
  JPY: "yen",
  INR: "rupees",
  BRL: "reais",
  KRW: "won",
  PHP: "pesos",
  KES: "shillings",
  GHS: "cedis",
  NGN: "naira",
};

/** Builds a borderless line from the cast: who sends, who gets it, and how it looks to each. */
export function MoneyLine() {
  const [from, setFrom] = useState(CAST.findIndex((p) => p.name === "Priya"));
  const [to, setTo] = useState(CAST.findIndex((p) => p.name === "Mum"));
  const [amount, setAmount] = useState(20);
  const a = CAST[from];
  const b = CAST[to];
  const sent = formatMoney(amount, a.currency);
  const got = formatMoney(convert(amount, a.currency, b.currency), b.currency);
  const same = a.currency === b.currency;
  const line = same
    ? `${a.name} sends ${sent} to ${b.name}. Free between people.`
    : `Send in ${NAMES[a.currency]}, they see ${NAMES[b.currency]}. ${a.name} sends ${sent}; ${b.name} gets ${got}. Nobody does the maths.`;

  return (
    <div className="moneyline">
      <div className="moneyline-pick">
        <label>
          <span>From</span>
          <select value={from} onChange={(e) => setFrom(Number(e.target.value))}>
            {CAST.map((p, i) => (
              <option key={p.name} value={i}>
                {p.name}, {p.city}
              </option>
            ))}
          </select>
        </label>
        <label>
          <span>Amount ({a.currency})</span>
          <input type="number" min={1} value={amount} onChange={(e) => setAmount(Math.max(1, Number(e.target.value) || 1))} />
        </label>
        <label>
          <span>To</span>
          <select value={to} onChange={(e) => setTo(Number(e.target.value))}>
            {CAST.map((p, i) => (
              <option key={p.name} value={i}>
                {p.name}, {p.city}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="moneyline-scene" aria-live="polite">
        <p className="moneyline-bubble">
          <span className="pay-label">↑ sent</span>
          <span className="pay-amount">{sent}</span>
          <span className="pay-meta">lands as {got}</span>
        </p>
        <p className="moneyline-line">{line}</p>
        <button type="button" className="pill pill-ink pill-sm" onClick={() => navigator.clipboard.writeText(line).catch(() => {})}>
          Copy line
        </button>
        <p className="footnote">Example amounts at an example rate. Put this line under any asset that shows converted amounts.</p>
      </div>
    </div>
  );
}
