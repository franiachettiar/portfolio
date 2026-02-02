// src/components/Footer.jsx
import React from "react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#0b1722]/95">
      <div className="mx-auto max-w-7xl px-6 py-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
          <div className="text-sm text-white/70">
            © {year} <span className="text-white/90 font-semibold">Frania Chettiar</span>. All rights reserved.
          </div>

          <div className="flex flex-wrap gap-4 text-sm">
            <a href="#projects" className="text-white/60 hover:text-white transition">Projects</a>
            <a href="#research" className="text-white/60 hover:text-white transition">Research</a>
            <a href="#experience" className="text-white/60 hover:text-white transition">Experience</a>
            <a href="#contact" className="text-white/60 hover:text-white transition">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
