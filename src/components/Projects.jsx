// src/components/Projects.jsx
import React, { useMemo, useState } from "react";

function cn(...xs) {
  return xs.filter(Boolean).join(" ");
}

export default function Projects() {
  const projects = useMemo(
    () => [
      {
        title: "Self-Destructing IoT Data",
        subtitle: "Time-Locked Encryption + ML-based Access Control",
        tags: ["Security", "ML", "IoT", "Blockchain-ready"],
        blurb:
          "Designed a secure IoT data lifecycle with adaptive expiry prediction and tamper detection. Focus on reliability + policy enforcement under real constraints.",
        links: [
          { label: "Case Study", href: "#research" },
          { label: "GitHub", href: "#" },
        ],
      },
      {
        title: "Federated Multi-Task Fire Detection",
        subtitle: "Edge training for risk assessment",
        tags: ["Federated Learning", "Edge AI", "Multitask"],
        blurb:
          "Built a federated multi-task learning pipeline with performance benchmarking and practical deployment considerations for edge devices.",
        links: [
          { label: "Paper", href: "#research" },
          { label: "GitHub", href: "#" },
        ],
      },
      {
        title: "Multilingual Video Translation + TTS",
        subtitle: "NMT + speech synthesis pipeline",
        tags: ["NLP", "Speech", "Translation"],
        blurb:
          "Implemented a translation + speech synthesis workflow with emphasis on evaluation and real-world usability of generated speech outputs.",
        links: [
          { label: "Paper", href: "#research" },
          { label: "Demo", href: "#" },
        ],
      },
      {
        title: "Energy-Constrained Disaster Drones (RL)",
        subtitle: "Benchmarking PPO vs SAC",
        tags: ["Reinforcement Learning", "Benchmarking"],
        blurb:
          "Benchmarked RL policies under energy constraints, focusing on measurable tradeoffs and reproducible experimentation.",
        links: [
          { label: "Paper", href: "#research" },
          { label: "GitHub", href: "#" },
        ],
      },
    ],
    []
  );

  const [active, setActive] = useState(0);
  const p = projects[active];

  return (
    <section className="mx-auto max-w-7xl px-6 py-20">
      <div className="flex items-end justify-between gap-6 flex-wrap">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-gray-400">
            Selected Work
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-semibold">
            Projects that show depth, not buzzwords.
          </h2>
          <p className="mt-4 max-w-2xl text-gray-400">
            A curated set focused on systems thinking, evaluation, and real constraints.
          </p>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-12 gap-6">
        {/* Left list */}
        <div className="col-span-12 md:col-span-5">
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-3">
            {projects.map((x, idx) => (
              <button
                key={x.title}
                type="button"
                onClick={() => setActive(idx)}
                className={cn(
                  "w-full text-left rounded-2xl px-4 py-4 transition border",
                  idx === active
                    ? "bg-white/10 border-white/15"
                    : "bg-transparent border-transparent hover:bg-white/[0.06]"
                )}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="text-white font-semibold">{x.title}</div>
                    <div className="mt-1 text-sm text-gray-400">{x.subtitle}</div>
                  </div>
                  <div className="text-xs text-gray-500 font-mono">
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right detail */}
        <div className="col-span-12 md:col-span-7">
          <div className="h-full rounded-3xl border border-white/10 bg-black/20 p-8">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h3 className="text-2xl md:text-3xl font-semibold">{p.title}</h3>
                <p className="mt-2 text-gray-400">{p.subtitle}</p>
              </div>

              <div className="flex gap-3">
                {p.links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="px-4 py-2 rounded-xl border border-white/15 text-sm text-white/80 hover:bg-white/10 transition"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 text-gray-300 leading-relaxed">{p.blurb}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full border border-white/10 bg-white/[0.03] text-sm text-gray-200/80"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-10 border-t border-white/10 pt-6 text-sm text-gray-400">
              Want the full details? I write case studies with architecture, evaluation, and tradeoffs.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
