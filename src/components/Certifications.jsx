// src/components/Certifications.jsx
import React from "react";
import { Shield, Sparkles, ExternalLink, X, Filter } from "lucide-react";
import { certifications } from "/src/data/certifications.js";

const CATS = ["All", "AWS", "Analytics", "CS", "Deep Learning"];

/* ---------- UI bits ---------- */
function Pill({ children, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={[
        "rounded-full px-4 py-2 text-xs font-mono transition border",
        active
          ? "border-cyan-300/30 bg-cyan-300/10 text-cyan-100"
          : "border-white/10 bg-white/5 text-white/70 hover:bg-white/10",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function Tag({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/70">
      {children}
    </span>
  );
}

function MiniTag({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white/70">
      {children}
    </span>
  );
}

/* ---------- Cards ---------- */
function CertCard({ c, onOpen }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={[
        "group text-left w-full",
        "rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur",
        "p-6 shadow-[0_25px_80px_rgba(0,0,0,0.35)]",
        "hover:bg-white/[0.05] transition",
        "relative overflow-hidden",
      ].join(" ")}
    >
      <div className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl opacity-0 group-hover:opacity-100 transition" />

      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-mono text-xs text-white/45">{c.issuer}</div>
          <div className="mt-2 text-lg font-extrabold leading-snug">
            {c.title}
          </div>
          <div className="mt-2 text-sm text-white/60">Issued {c.issued}</div>
        </div>

        <div className="shrink-0 flex flex-col items-end gap-2">
          {c.featured ? (
            <span className="rounded-full border border-fuchsia-300/25 bg-fuchsia-300/10 px-3 py-1 text-[11px] font-mono text-fuchsia-200">
              FEATURED
            </span>
          ) : null}

          {c.type === "series" ? (
            <span className="rounded-full border border-cyan-300/25 bg-cyan-300/10 px-3 py-1 text-[11px] font-mono text-cyan-200">
              SERIES
            </span>
          ) : null}

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-white/70">
            {c.category}
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {(c.highlights || []).slice(0, 2).map((h) => (
          <Tag key={h}>{h}</Tag>
        ))}
      </div>

      <div className="mt-6 font-mono text-[11px] text-white/40">
        click to open →
      </div>
    </button>
  );
}

function Spotlight({ items, onOpen }) {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {items.map((c) => (
        <div
          key={c.id}
          className="rounded-[28px] border border-white/12 bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-1 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
        >
          <div className="rounded-[24px] border border-white/10 bg-black/20 backdrop-blur p-7 relative overflow-hidden">
            <div className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-cyan-400/12 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-fuchsia-500/10 blur-3xl" />

            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono text-white/70">
                  <Shield size={14} className="text-cyan-200/80" />
                  spotlight
                </div>

                <div className="mt-5 font-mono text-xs text-white/45">
                  {c.issuer}
                </div>
                <h3 className="mt-2 text-2xl sm:text-3xl font-extrabold leading-tight">
                  {c.title}
                </h3>
                <div className="mt-3 text-white/65 text-sm">
                  Issued {c.issued}
                </div>
              </div>

              <div className="text-right">
                <div className="rounded-2xl border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-[11px] font-mono text-cyan-200">
                  FEATURED
                </div>
                <div className="mt-3 font-mono text-xs text-white/50">
                  {c.category}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {(c.highlights || []).map((h) => (
                <Tag key={h}>{h}</Tag>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-3">
              <div className="font-mono text-[11px] text-white/45 break-all">
                {c.credentialId ? `ID: ${c.credentialId}` : "ID: —"}
              </div>

              <button
                type="button"
                onClick={() => onOpen(c)}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono text-white/80 hover:bg-white/10 transition"
              >
                open details →
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------- Series block ---------- */
function SeriesBlock({ cert }) {
  const meta = cert.seriesMeta;

  const totalHours =
    Array.isArray(cert.courses)
      ? cert.courses.reduce((s, c) => s + (Number(c.hours) || 0), 0)
      : null;

  return (
    <div className="mt-6 space-y-6">
      {/* Meta */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <div className="font-mono text-xs tracking-[0.35em] text-white/35">
          PROGRAM OVERVIEW
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <MiniTag>{meta?.label || "Series"}</MiniTag>
          <MiniTag>
            {meta?.coursesCount || (cert.courses?.length ?? 0)} courses
          </MiniTag>
          {meta?.instructionHours ? (
            <MiniTag>{meta.instructionHours}+ hrs</MiniTag>
          ) : null}
          {totalHours ? <MiniTag>{totalHours} hrs (listed)</MiniTag> : null}
          {meta?.appliedLearning ? <MiniTag>Applied project</MiniTag> : null}
        </div>

        {meta?.skills?.length ? (
          <>
            <div className="mt-5 font-mono text-[11px] tracking-[0.35em] text-white/35">
              SKILLS
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {meta.skills.map((s) => (
                <MiniTag key={s}>{s}</MiniTag>
              ))}
            </div>
          </>
        ) : null}

        {meta?.tools?.length ? (
          <>
            <div className="mt-5 font-mono text-[11px] tracking-[0.35em] text-white/35">
              TOOLS
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {meta.tools.map((t) => (
                <MiniTag key={t}>{t}</MiniTag>
              ))}
            </div>
          </>
        ) : null}
      </div>

      {/* Courses */}
      <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
        <div className="flex items-end justify-between gap-4">
          <div className="font-mono text-xs tracking-[0.35em] text-white/35">
            COURSE SERIES
          </div>
          <div className="font-mono text-xs text-white/45">
            {cert.courses?.length || 0} modules
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {(cert.courses || []).map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-white/10 bg-black/20 p-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] text-white/45">
                    COURSE {c.n}
                  </div>
                  <div className="mt-1 text-white/90 font-semibold leading-snug">
                    {c.title}
                  </div>
                </div>
                {c.hours ? (
                  <div className="shrink-0 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-mono text-white/70">
                    {c.hours}h
                  </div>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 rounded-2xl border border-cyan-300/20 bg-cyan-300/10 p-4">
          <div className="font-mono text-[11px] tracking-[0.35em] text-cyan-200/80">
            CAPSTONE
          </div>
          <div className="mt-2 text-sm text-white/80">
            Includes a case study you can showcase to recruiters.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Drawer (FIXED: below Navbar) ---------- */
function Drawer({ open, onClose, cert }) {
  if (!open || !cert) return null;

  return (
    // Navbar is h-16 (64px). We start below it so the X never overlaps.
    <div className="fixed left-0 right-0 bottom-0 top-16 z-[60]">
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
        role="button"
        tabIndex={-1}
      />

      <div className="absolute right-0 top-0 h-[calc(100vh-64px)] w-full max-w-xl border-l border-white/10 bg-[#06121b]/95 backdrop-blur-xl p-6 sm:p-8 shadow-[0_40px_120px_rgba(0,0,0,0.6)] overflow-auto">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="font-mono text-xs text-white/45">{cert.issuer}</div>
            <h3 className="mt-2 text-2xl font-extrabold leading-snug">
              {cert.title}
            </h3>
            <div className="mt-2 text-sm text-white/60">
              Issued {cert.issued}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-white/10 bg-white/5 p-2 text-white/80 hover:bg-white/10 transition"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <Tag>{cert.category}</Tag>
          {cert.featured ? <Tag>Featured</Tag> : null}
          {cert.type === "series" ? <Tag>Series</Tag> : null}
        </div>

        {/* Image preview */}
        {cert.image ? (
          <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-4">
            <div className="rounded-2xl border border-white/10 bg-black/25 overflow-hidden">
              <img
                src={cert.image}
                alt={`${cert.title} certificate`}
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>

            <div className="mt-3 flex items-center justify-between text-xs">
              <span className="font-mono text-white/45">CERTIFICATE PREVIEW</span>
              <a
                href={cert.image}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-white/70 hover:text-white transition"
              >
                open full size →
              </a>
            </div>
          </div>
        ) : null}

        {/* Highlights */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="font-mono text-xs tracking-[0.35em] text-white/35">
            HIGHLIGHTS
          </div>
          <ul className="mt-4 space-y-2 text-white/80 text-sm">
            {(cert.highlights || []).map((h) => (
              <li key={h} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-300/80" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Series details */}
        {cert.type === "series" ? <SeriesBlock cert={cert} /> : null}

        {/* Credential */}
        <div className="mt-6 rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="font-mono text-xs tracking-[0.35em] text-white/35">
            CREDENTIAL
          </div>
          <div className="mt-4 font-mono text-xs text-white/70 break-all">
            {cert.credentialId ? cert.credentialId : "—"}
          </div>

          {cert.url ? (
            <a
              href={cert.url}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono text-white/80 hover:bg-white/10 transition"
            >
              verify <ExternalLink size={14} />
            </a>
          ) : (
            <div className="mt-5 text-xs text-white/45">
              (Add the credential link in{" "}
              <span className="font-mono">src/data/certifications.js</span> when
              ready)
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Main Section ---------- */
export default function Certifications() {
  const [cat, setCat] = React.useState("All");
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState(null);

  const featured = certifications.filter((c) => c.featured).slice(0, 2);
  const filtered =
    cat === "All"
      ? certifications.filter((c) => !c.featured)
      : certifications.filter((c) => !c.featured && c.category === cat);

  const openDrawer = (c) => {
    setActive(c);
    setOpen(true);
  };

  const closeDrawer = () => {
    setOpen(false);
    setActive(null);
  };

  return (
    <section id="certifications" className="py-24" style={{ scrollMarginTop: 90 }}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono text-white/70">
            <Sparkles size={14} className="text-fuchsia-200/80" />
            CERTIFICATIONS
          </div>

          <h2 className="mt-5 text-5xl sm:text-6xl font-extrabold">
            Certification 
          </h2>

          
        </div>

        {/* Spotlight */}
        <div className="mt-14">
          <Spotlight items={featured} onOpen={openDrawer} />
        </div>

        {/* Filters */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-mono text-white/60">
            <Filter size={14} className="text-cyan-200/80" />
            filter
          </span>
          {CATS.map((c) => (
            <Pill key={c} active={cat === c} onClick={() => setCat(c)}>
              {c}
            </Pill>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <CertCard key={c.id} c={c} onOpen={() => openDrawer(c)} />
          ))}
        </div>
      </div>

      <Drawer open={open} onClose={closeDrawer} cert={active} />
    </section>
  );
}
