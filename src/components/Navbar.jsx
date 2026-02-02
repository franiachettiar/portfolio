import React, { useEffect, useState } from "react";
import { nav } from "../data/nav";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 2147483647, // max z-index
        isolation: "isolate", // critical
        transform: "translateZ(0)", // breaks transform inheritance
      }}
    >
      <div
        className={`transition-all ${
          scrolled
            ? "bg-[#0b1722]/80 backdrop-blur-xl border-b border-white/10"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
          {/* LOGO → HERO */}
          <a
            href="#hero"
            className="text-2xl font-semibold cursor-pointer hover:opacity-85 transition"
          >
            <span className="text-cyan-300">Frania</span>
            <span className="text-white">Chettiar</span>
            <span className="text-fuchsia-400">.</span>
          </a>

          {/* NAV */}
          <nav className="hidden md:flex gap-10">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="font-mono text-sm text-cyan-200/80 hover:text-white transition"
              >
                <span className="block text-[11px] text-cyan-200/50 text-center">
                  {item.n}
                </span>
                <span className="text-cyan-200/50 mr-2">//</span>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
