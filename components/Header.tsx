"use client";

import { useEffect, useState } from "react";
import { Search } from "./Search";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onKey = (e: KeyboardEvent) => {
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !/INPUT|TEXTAREA/.test((e.target as HTMLElement).tagName))) {
        e.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
      <header className={scrolled ? "header header-scrolled" : "header"}>
        <div className="shell header-row">
          <a href="/" className="brand" aria-label="Zend marketing handbook, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/zend-mark.png" alt="" width={28} height={28} />
            <span>Zend</span>
            <span className="brand-tag">Handbook</span>
          </a>
          <nav className="header-nav" aria-label="Main">
            <button type="button" className="search-button" onClick={() => setOpen(true)}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <circle cx="8.5" cy="8.5" r="5.5" />
                <path d="M13 13 L17 17" />
              </svg>
              <span>Search</span>
              <kbd>/</kbd>
            </button>
            <a href="/tools/" className="header-link">
              Tools
            </a>
            <a href="/ai/" className="header-link">
              Use with AI
            </a>
            <a href="/product-truth/" className="pill pill-ink pill-sm" aria-label="Check a claim">
              <span className="pill-long">Check a claim</span>
              <span className="pill-short" aria-hidden="true">
                Claims
              </span>
            </a>
          </nav>
        </div>
      </header>
      {open && <Search onClose={() => setOpen(false)} />}
    </>
  );
}
