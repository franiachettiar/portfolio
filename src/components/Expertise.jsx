import React from "react";
import { Monitor, Atom, Layers } from "lucide-react";

function Underline({ color }) {
  return (
    <span className={`absolute left-0 -bottom-1 h-[6px] w-full ${color} opacity-90`} />
  );
}

function ExpertiseCard({ icon: Icon, titleA, titleB, color, children }) {
  return (
    <div className="relative border border-white/30 bg-white/[0.03] p-10">
      <div className="flex items-start gap-6">
        <Icon size={48} strokeWidth={1.25} />
        <div>
          <div className="text-3xl font-extrabold leading-tight">
            <div className="relative inline-block">
              {titleA}
              <Underline color={color} />
            </div>
            <div>{titleB}</div>
          </div>

          <div className="mt-8 font-mono text-white/35 text-sm">&lt;h3&gt;</div>

          <div className="mt-3 flex gap-4">
            <div className="w-[2px] bg-white/30" />
            <p className="font-mono text-white/90 text-[15px] leading-7 max-w-md">
              {children}
            </p>
          </div>

          <div className="mt-6 font-mono text-white/35 text-sm">&lt;/h3&gt;</div>
        </div>
      </div>
    </div>
  );
}

export default function Expertise() {
  return (
    <section id="expertise" className="py-24" style={{ scrollMarginTop: 90 }}>
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="text-5xl sm:text-6xl font-extrabold text-center">
          My Expertise
        </h2>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 border border-white/30 bg-white/[0.02]">
          <ExpertiseCard
            icon={Monitor}
            titleA="Software"
            titleB="Development"
            color="bg-fuchsia-500"
          >
            Building reliable ML-driven systems and applications using Python,
            JavaScript, and modern backend architectures.
          </ExpertiseCard>

          <ExpertiseCard
            icon={Atom}
            titleA="Frontend Dev"
            titleB="React, NextJS"
            color="bg-blue-500"
          >
            Designing fast, accessible UIs with React, Tailwind, and modern
            component-driven architecture.
          </ExpertiseCard>

          <ExpertiseCard
            icon={Layers}
            titleA="App Dev"
            titleB="Product Systems"
            color="bg-orange-500"
          >
            End-to-end product engineering: APIs, deployment, performance, and
            scalable system design.
          </ExpertiseCard>
        </div>
      </div>
    </section>
  );
}
