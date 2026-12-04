"use client";

import { useState } from "react";

/** Copies a text file from the site (e.g. /md/zendid.md) to the clipboard. */
export function CopyFile({ href, label, className = "pill pill-ink" }: { href: string; label: string; className?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail">("idle");
  return (
    <button
      type="button"
      className={className}
      disabled={state === "busy"}
      onClick={async () => {
        setState("busy");
        try {
          const t = await (await fetch(href)).text();
          await navigator.clipboard.writeText(t);
          setState("done");
        } catch {
          setState("fail");
        }
        setTimeout(() => setState("idle"), 1600);
      }}
    >
      {state === "done" ? "Copied" : state === "fail" ? "Couldn't copy" : label}
    </button>
  );
}
