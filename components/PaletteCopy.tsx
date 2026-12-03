"use client";

import { useEffect } from "react";

/** Click (or Enter) on any palette entry copies its hex. */
export function PaletteCopy() {
  useEffect(() => {
    const items = [...document.querySelectorAll<HTMLElement>(".palette li")];
    const cleanups = items.map((li) => {
      const hex = li.querySelector("code")?.textContent ?? "";
      li.tabIndex = 0;
      li.setAttribute("role", "button");
      li.title = `Copy ${hex}`;
      const go = () => {
        navigator.clipboard?.writeText(hex).catch(() => {});
        li.dataset.copied = "";
        setTimeout(() => delete li.dataset.copied, 1200);
      };
      const key = (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go();
        }
      };
      li.addEventListener("click", go);
      li.addEventListener("keydown", key);
      return () => {
        li.removeEventListener("click", go);
        li.removeEventListener("keydown", key);
      };
    });
    return () => cleanups.forEach((c) => c());
  }, []);
  return null;
}
