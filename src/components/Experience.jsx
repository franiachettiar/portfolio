// src/components/Experience.jsx
import React from "react";
import { work, education } from "../data/experience";
import { ArrowUpRight } from "lucide-react";

function Chip({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/65">
      {children}
    </span>
  );
}

function WorkRow({ item }) {
  const bullets = item.bullets || [];
  const top = bullets.slice(0, 2);
  const extra = bullets.slice(2); // revealed on hover

  return (
    <div
      className={[
        "group rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur",
        "p-5 md:p-6 transition",
        "hover:bg-white/[0.04] hover:border-white/15",
      ].join(" ")}
    >
      {/* Header */}
      <div className="grid gap-3 md:grid-cols-[1fr_220px] md:items-start">
        <div>
          <h3 className="text-lg md:text-xl font-medium text-white leading-snug">
            {item.role}{" "}
            <span className="text-white/70">— {item.company}</span>
          </h3>
          <div className="mt-1 text-sm text-white/50">{item.location}</div>
        </div>

        <div className="md:text-right">
          <div className="text-sm text-white/45">{item.period}</div>
          <div className="mt-1 text-xs text-white/35 opacity-0 transition group-hover:opacity-100">
            details
            <ArrowUpRight size={14} className="inline-block ml-1 opacity-70" />
          </div>
        </div>
      </div>

      {/* Always-visible bullets */}
      <ul className="mt-4 space-y-1.5 text-white/75 text-sm leading-relaxed">
        {top.map((b, i) => (
          <li key={i} className="flex gap-3">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {/* Hover-reveal bullets + skills (no clicking required) */}
      <div className="mt-3 overflow-hidden max-h-0 opacity-0 transition-all duration-300 group-hover:max-h-[240px] group-hover:opacity-100">
        {extra.length ? (
          <ul className="space-y-1.5 text-white/75 text-sm leading-relaxed pt-2">
            {extra.map((b, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300/80" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        ) : null}

        {item.skills?.length ? (
          <div className="mt-4 flex flex-wrap gap-2">
            {item.skills.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-6 py-24"
      style={{ scrollMarginTop: 90 }}
    >
      {/* Header (quiet, not competing with Projects) */}
      <div className="max-w-3xl">
        <p className="text-xs uppercase tracking-[0.42em] text-white/45">
          Background
        </p>
        <h2 className="mt-3 text-2xl md:text-3xl font-semibold tracking-tight text-white">
          Experience
        </h2>
        <p className="mt-4 text-white/60">
          Fast to scan. Extra details appear on hover.
        </p>
      </div>

      {/* Work */}
      <div className="mt-10 space-y-5">
        {work.map((item) => (
          <WorkRow key={item.id} item={item} />
        ))}
      </div>

      {/* Education (simple + quiet) */}
      <div className="mt-20">
        <p className="text-xs uppercase tracking-[0.42em] text-white/45">
          Education
        </p>

        <div className="mt-8 space-y-10">
          {education.map((e) => (
            <div key={e.id} className="grid gap-4 md:grid-cols-[1fr_220px]">
              <div>
                <h3 className="text-base md:text-lg font-semibold text-white">
                  {e.degree}
                </h3>
                <div className="mt-1 text-sm text-white/60">{e.institution}</div>

                <p className="mt-3 text-sm text-white/70 leading-relaxed max-w-4xl">
                  {e.description}
                </p>

                {e.focus?.length ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {e.focus.map((f) => (
                      <Chip key={f}>{f}</Chip>
                    ))}
                  </div>
                ) : null}
              </div>

              <div className="md:text-right">
                <div className="text-sm text-white/45">{e.period}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
