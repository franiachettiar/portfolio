// src/App.jsx
import React from "react";

import BackgroundCanvas from "./components/BackgroundCanvas.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Expertise from "./components/Expertise.jsx";
import Projects from "./components/Projects.jsx";
import Research from "./components/Research.jsx";
import Certifications from "./components/Certifications.jsx";
import Experience from "./components/Experience.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <div className="relative min-h-screen bg-[#0b1722] text-white overflow-x-hidden">
      <BackgroundCanvas />
      <Navbar />

      <main className="relative z-10 pt-16">
        <Hero />

        {/* 01 — strongest signal first */}
        <section id="research">
          <Research />
        </section>

        {/* 02 — applied proof */}
        <section id="projects">
          <Projects />
        </section>

        {/* 03 — capability summary */}
        <section id="expertise">
          <Expertise />
        </section>

        {/* 04 — background / grounding */}
        <section id="experience">
          <Experience />
        </section>

        {/* 05 — supporting signal only */}
        <section id="certifications">
          <Certifications />
        </section>

        {/* 06 — always last */}
        <section id="contact">
          <Contact />
        </section>

        {/* Footer stays last */}
        <Footer />
      </main>
    </div>
  );
}
