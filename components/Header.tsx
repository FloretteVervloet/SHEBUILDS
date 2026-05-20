"use client";

import { useEffect, useState } from "react";
import Wordmark from "./Wordmark";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-moss/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <a href="#top" aria-label="SHEBUILDS — naar boven">
          <Wordmark theme="dark" className="text-2xl md:text-[1.6rem]" />
        </a>
        <a
          href="#wachtlijst"
          className="link-underline font-display text-sm font-500 uppercase tracking-[0.18em] text-white hover:text-signal"
        >
          Wachtlijst →
        </a>
      </div>
    </header>
  );
}
