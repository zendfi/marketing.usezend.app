"use client";

import { useEffect, useState } from "react";

const STATUSES = ["live", "early-access", "rolling-out", "coming", "vision"] as const;
const LABEL: Record<(typeof STATUSES)[number], string> = {
  live: "Live",
  "early-access": "Early access",
  "rolling-out": "Rolling out",
  coming: "Coming",
  vision: "Vision",
};

async function copy(text: string, el: HTMLElement) {
  try {
    await navigator.clipboard.writeText(text);
    el.dataset.copied = "";
    el.textContent = "Copied";
    setTimeout(() => {
      delete el.dataset.copied;
      el.textContent = "Copy";
    }, 1400);
  } catch {
    el.textContent = "Select and copy";
  }
}

/**
 * Makes a rendered chapter interactive: copy buttons on every quote (the publishable copy),
 * colour swatches you can click to copy, and a filter for table rows by status.
 */
export function DocEnhancer({ hasStatus }: { hasStatus: boolean }) {
  const [shown, setShown] = useState<Set<string>>(new Set(STATUSES));

  useEffect(() => {
    const root = document.querySelector(".doc");
    if (!root) return;

    // Copy buttons on quotes.
    root.querySelectorAll("blockquote").forEach((q) => {
      if (q.querySelector(".copy")) return;
      const b = document.createElement("button");
      b.type = "button";
      b.className = "copy";
      b.textContent = "Copy";
      b.addEventListener("click", () => copy((q as HTMLElement).innerText.replace(/\nCopy$/, "").trim(), b));
      q.appendChild(b);
    });

    // Copy buttons on the copy bank's headline and post lists.
    root.querySelectorAll("h3").forEach((h) => {
      if (!/^(Headlines|Short posts)/.test(h.textContent ?? "")) return;
      let n = h.nextElementSibling;
      while (n && n.tagName !== "H3" && n.tagName !== "H2") {
        if (n.tagName === "UL") {
          n.querySelectorAll("li").forEach((li) => {
            if (li.querySelector(".copy")) return;
            li.classList.add("copyable");
            const b = document.createElement("button");
            b.type = "button";
            b.className = "copy copy-inline";
            b.textContent = "Copy";
            b.addEventListener("click", () => copy((li.firstChild?.textContent ?? li.innerText).replace(/^\((ZendID|Ziro), (COMING|LIVE|EARLY ACCESS)\)\s*/, "").trim(), b));
            li.appendChild(b);
          });
        }
        n = n.nextElementSibling;
      }
    });

    // Colour swatches.
    root.querySelectorAll("code").forEach((c) => {
      const hex = c.textContent?.trim() ?? "";
      if (!/^#[0-9A-Fa-f]{6}$/.test(hex) || c.parentElement?.classList.contains("swatch")) return;
      const s = document.createElement("button");
      s.type = "button";
      s.className = "swatch";
      s.title = `Copy ${hex}`;
      s.style.setProperty("--c", hex);
      c.replaceWith(s);
      s.appendChild(c);
      s.addEventListener("click", async () => {
        await navigator.clipboard.writeText(hex).catch(() => {});
        s.dataset.copied = "";
        setTimeout(() => delete s.dataset.copied, 1200);
      });
    });

    // Mark rows by status so the filter can hide them.
    root.querySelectorAll("tbody tr").forEach((tr) => {
      const st = tr.querySelector(".status");
      const cls = st && [...st.classList].find((c) => c.startsWith("status-") && c !== "status-note");
      if (cls) (tr as HTMLElement).dataset.status = cls.replace("status-", "");
    });
  }, []);

  useEffect(() => {
    document.querySelectorAll<HTMLElement>(".doc tbody tr[data-status]").forEach((tr) => {
      tr.hidden = !shown.has(tr.dataset.status ?? "");
    });
  }, [shown]);

  if (!hasStatus) return null;
  const toggle = (s: string) =>
    setShown((cur) => {
      const next = new Set(cur);
      if (next.has(s) && next.size > 1) next.delete(s);
      else next.add(s);
      return next;
    });
  return (
    <div className="filter" role="group" aria-label="Show rows by status">
      <span className="filter-label">Show</span>
      {STATUSES.map((s) => (
        <button key={s} type="button" aria-pressed={shown.has(s)} className={`filter-chip status-${s}`} onClick={() => toggle(s)}>
          {LABEL[s]}
        </button>
      ))}
      <button type="button" className="filter-reset" onClick={() => setShown(new Set(STATUSES))}>
        All
      </button>
    </div>
  );
}
