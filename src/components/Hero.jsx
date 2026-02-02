// src/components/Hero.jsx
import React, { useEffect, useMemo, useState } from "react";

export default function Hero() {
  const [step, setStep] = useState(0);
  const [mode, setMode] = useState("systems");

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 500);
    const t2 = setTimeout(() => setStep(2), 1100);
    const t3 = setTimeout(() => setStep(3), 1800);
    return () => [t1, t2, t3].forEach(clearTimeout);
  }, []);

  const anim = "transition-all duration-[500ms] ease-out";

  const MODES = useMemo(
    () => ({
      systems: {
        label: "Production ML",
        title: "I build ML systems that don’t fall apart after launch.",
        desc:
          "I focus on what actually breaks in production—evaluation gaps, reliability issues, latency, drift, and edge cases—so models stay useful outside a notebook.",
        chips: ["Reliability", "Evaluation", "Latency", "Scale"],
      },
      research: {
        label: "Research",
        title: "I turn research ideas into things people can actually use.",
        desc:
          "IEEE-published work in applied ML, with an emphasis on clarity, reproducibility, and making research practical enough to plug into real systems.",
        chips: ["IEEE", "Applied ML", "Reproducibility", "Systems"],
      },
      software: {
        label: "Software",
        title: "I care about the software around the model.",
        desc:
          "Good ML needs solid engineering and product thinking—clean code, thoughtful UX, and systems that feel fast and reliable to use.",
        chips: ["React", "Engineering", "Product", "UX"],
      },
    }),
    []
  );

  const m = MODES[mode];

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-var(--nav-h))] pt-16 md:pt-20 pb-14 flex items-start overflow-hidden"
      style={{ isolation: "isolate" }}
    >
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-40 -right-40 h-[560px] w-[560px] rounded-full bg-white/5 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6">
        {/* Top grid */}
        <div className="grid grid-cols-12 gap-8 items-end">
          {/* LEFT */}
          <div className="col-span-12 md:col-span-8">
            <p className="text-xs uppercase tracking-[0.35em] text-gray-400">
              AI Engineer · Software Engineer
            </p>

            <h1 className="mt-4 text-6xl md:text-8xl font-extrabold leading-[0.95]">
              Frania{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                Chettiar
              </span>
            </h1>

            <p
              className={`mt-6 text-xl md:text-2xl text-gray-200 ${anim} ${
                step >= 1
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              }`}
            >
              I turn{" "}
              <span className="text-white font-semibold">
                research into real systems
              </span>{" "}
              that people can rely on.
            </p>

            <div
              className={`${anim} ${
                step >= 2
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-3"
              } mt-8 flex flex-wrap gap-4`}
            >
              <a
                href="#research"
                className="px-8 py-4 bg-white text-black rounded-xl text-sm font-semibold hover:opacity-90 transition"
              >
                See Research
              </a>

              <a
                href="#experience"
                className="px-8 py-4 border border-white/20 rounded-xl text-sm font-semibold text-white hover:bg-white/10 transition"
              >
                Experience
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div
            className={`col-span-12 md:col-span-4 ${anim} ${
              step >= 2
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3"
            }`}
          >
            <div className="md:pl-8 md:border-l md:border-white/10 space-y-4 text-sm text-gray-400">
              <div>
                <div className="text-white font-semibold">
                  MS in Artificial Intelligence
                </div>
                <div>Northeastern University</div>
              </div>

              <div>
                <div className="text-white font-semibold">
                  Research & Publications
                </div>
                <div>IEEE · Applied ML · Systems</div>
              </div>

              <div>
                <div className="text-white font-semibold">What I focus on</div>
                <div>Reliability · Evaluation · Research → Production</div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom panel */}
        <div
          className={`${anim} ${
            step >= 3
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-3"
          } mt-12`}
        >
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] px-6 py-6 md:px-8">
            {/* Mode pills */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              {Object.entries(MODES).map(([key, v]) => (
                <button
                  key={key}
                  onClick={() => setMode(key)}
                  className={`px-5 py-2 rounded-full text-sm font-semibold border transition ${
                    mode === key
                      ? "bg-white text-black border-white shadow-[0_10px_40px_rgba(255,255,255,0.10)]"
                      : "border-white/15 text-white/75 hover:bg-white/10"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-12 gap-6 items-start">
              <div className="col-span-12 md:col-span-8">
                <div className="text-2xl md:text-3xl font-semibold text-white">
                  {m.title}
                </div>
                <p className="mt-3 text-gray-400 text-lg leading-relaxed">
                  {m.desc}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {m.chips.map((c) => (
                    <span
                      key={c}
                      className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.02] text-sm text-gray-200/80"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="col-span-12 md:col-span-4">
                <div className="rounded-2xl border border-white/10 bg-black/20 p-5">
                  <div className="text-xs uppercase tracking-[0.28em] text-gray-500">
                    Quick links
                  </div>
                  <div className="mt-4 space-y-3 text-sm">
                    <a
                      href="#research"
                      className="block text-white/80 hover:text-white transition"
                    >
                      → Research & publications
                    </a>
                    <a
                      href="#certifications"
                      className="block text-white/80 hover:text-white transition"
                    >
                      → Certifications
                    </a>
                    <a
                      href="#contact"
                      className="block text-white/80 hover:text-white transition"
                    >
                      → Get in touch
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-6 text-xs text-gray-500 tracking-wide">
              Scroll to explore ↓
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
