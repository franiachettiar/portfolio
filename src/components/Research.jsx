// src/components/Research.jsx
import React from "react";
import {
  ArrowUpRight,
  Copy,
  Check,
  Search,
  Sparkles,
  BarChart3,
  Database,
  Cpu,
  Users,
  Tags,
} from "lucide-react";
import { publications } from "../data/publications.js";

function cn(...xs) {
  return xs.filter(Boolean).join(" ");
}

function LinkBtn({ href, children }) {
  if (!href || href === "#") return null;
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/80 hover:bg-white/[0.06] transition"
    >
      {children} <ArrowUpRight size={14} className="opacity-70" />
    </a>
  );
}

function Pill({ icon: Icon, label, value }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-black/20">
        <Icon size={16} className="opacity-90" />
      </span>
      <div className="min-w-0">
        <div className="text-[11px] uppercase tracking-[0.22em] text-white/40">
          {label}
        </div>
        <div className="mt-1 text-sm font-semibold text-white/85 truncate">
          {value || "—"}
        </div>
      </div>
    </div>
  );
}

function MiniTag({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs text-white/65">
      {children}
    </span>
  );
}

function sanitizePapers(papers) {
  const arr = Array.isArray(papers) ? papers : [];
  return arr.filter(Boolean);
}

/* ---------- scroll reveal (no libs) ---------- */
function useReveal(threshold = 0.15) {
  const ref = React.useRef(null);
  const [shown, setShown] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, shown };
}

/* ---------- better showcase: spotlight + scroll list + instant search ----------
   - No venue filters (FAANG likes “search-first”)
   - Search matches title/venue/oneLiner/highlight/keyResult/methods/datasets/keywords/authorship/abstract/bibtex/doi
   - Also supports "tokens" like:
       ieee, ijraset, presented, 2024, 2025, nlp, federated, ppo, sac, iot, security, attention, supply chain ...
----------------------------------------------------------------------------- */
function normalizeStr(x) {
  return String(x || "")
    .toLowerCase()
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function tokenize(q) {
  return normalizeStr(q).split(" ").filter(Boolean);
}

function buildSearchDoc(p) {
  const fields = [
    p.title,
    p.venue,
    p.badge,
    p.year,
    p.oneLiner,
    p.highlight,
    p.keyResult,
    p.authorship,
    p.abstract,
    p.blurb,
    p.doi,
    p.pdf,
    p.code,
    p.slides,
    p.poster,
    p.bibtex,
    ...(p.keywords || []),
    ...(p.methods || []),
    ...(p.datasets || []),
  ];
  return normalizeStr(fields.filter(Boolean).join(" "));
}

/* score-based matching:
   - tokens must all appear (AND) for strong precision
   - BUT: if query has 1 token, simple includes
   - extra: boost matches in title + keywords/methods
*/
function scorePaper(p, tokens) {
  if (!tokens.length) return 0;

  const doc = buildSearchDoc(p);
  const title = normalizeStr(p.title);
  const venue = normalizeStr(p.venue);
  const kw = normalizeStr([...(p.keywords || []), ...(p.methods || [])].join(" "));

  // must match all tokens for multi-token queries
  const allMatch = tokens.every((t) => doc.includes(t));
  if (!allMatch && tokens.length > 1) return -1;

  // for single token: allow partial match in doc
  if (tokens.length === 1 && !doc.includes(tokens[0])) return -1;

  let score = 0;

  for (const t of tokens) {
    if (title.includes(t)) score += 8;
    else if (kw.includes(t)) score += 6;
    else if (venue.includes(t)) score += 4;
    else if (doc.includes(t)) score += 2;
  }

  // small boosts
  if (String(p.badge || "").toLowerCase().includes("present")) score += 1;
  if (String(p.venue || "").toLowerCase().includes("ieee")) score += 1;

  // recency tie-breaker handled outside
  return score;
}

export default function Research() {
  const all = React.useMemo(() => {
    const list = sanitizePapers(publications);
    // stable order: newest first
    return list.slice().sort((a, b) => (b.year || 0) - (a.year || 0));
  }, []);

  const firstFeatured = Math.max(0, all.findIndex((x) => x?.featured));
  const [openId, setOpenId] = React.useState(
    all[firstFeatured]?.id || all[firstFeatured]?.doi || all[firstFeatured]?.title
  );

  const [query, setQuery] = React.useState("");
  const [copied, setCopied] = React.useState(false);
  const [flipKey, setFlipKey] = React.useState(0);

  const { ref: headerRef, shown: headerShown } = useReveal(0.12);
  const { ref: leftRef, shown: leftShown } = useReveal(0.15);
  const { ref: rightRef, shown: rightShown } = useReveal(0.15);

  const tokens = React.useMemo(() => tokenize(query), [query]);

  const filtered = React.useMemo(() => {
    if (!tokens.length) return all;

    const scored = all
      .map((p) => {
        const score = scorePaper(p, tokens);
        return { p, score };
      })
      .filter((x) => x.score >= 0)
      .sort((a, b) => {
        // primary: score desc
        if (b.score !== a.score) return b.score - a.score;
        // secondary: year desc
        return (b.p.year || 0) - (a.p.year || 0);
      })
      .map((x) => x.p);

    return scored;
  }, [all, tokens]);

  // pick selected paper from filtered list by id-ish
  const selected = React.useMemo(() => {
    const getKey = (p) => p.id || p.doi || p.title;
    const found = filtered.find((p) => getKey(p) === openId);
    return found || filtered[0];
  }, [filtered, openId]);

  // ensure selection always valid
  React.useEffect(() => {
    if (!selected) return;
    const key = selected.id || selected.doi || selected.title;
    if (key !== openId) setOpenId(key);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered.length]);

  // keyboard navigation within filtered list
  React.useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea") return;
      if (filtered.length <= 1) return;

      e.preventDefault();
      const idx = Math.max(0, filtered.indexOf(selected));
      const next = e.key === "ArrowDown" ? idx + 1 : idx - 1;
      const clamped = Math.max(0, Math.min(filtered.length - 1, next));
      const nextPaper = filtered[clamped];
      if (!nextPaper) return;

      setOpenId(nextPaper.id || nextPaper.doi || nextPaper.title);
      setFlipKey((k) => k + 1);
    };

    window.addEventListener("keydown", onKey, { passive: false });
    return () => window.removeEventListener("keydown", onKey);
  }, [filtered, selected]);

  if (!all.length) {
    return (
      <section id="research" className="mx-auto max-w-7xl px-6 pt-20 pb-12">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 text-center">
          <div className="text-xs uppercase tracking-[0.4em] text-white/45">
            Research
          </div>
          <h2 className="mt-4 text-3xl md:text-5xl font-semibold text-white">
            No publications yet
          </h2>
          <p className="mt-4 text-white/60">
            Add items to <span className="font-mono">src/data/publications.js</span>.
          </p>
        </div>
      </section>
    );
  }

  if (!filtered.length) {
    return (
      <section id="research" className="mx-auto max-w-7xl px-6 pt-20 pb-12">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <p className="text-xs uppercase tracking-[0.4em] text-white/45">
            Publications / Research
          </p>
          <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-white">
            Research
          </h2>
          <p className="mt-4 text-white/55">
            No matches for <span className="font-mono">{query}</span>.
          </p>

          <div className="mt-6 relative w-full md:max-w-md">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
            />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Try: federated · attention · ppo · iot security · supply chain…"
              className="w-full rounded-2xl border border-white/10 bg-white/[0.04] pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/25 focus:bg-white/[0.08]"
            />
          </div>
        </div>
      </section>
    );
  }

  const p = selected;

  const copyBibtex = async () => {
    try {
      await navigator.clipboard.writeText(p?.bibtex || "");
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  };

  const revealBase = "transition-all duration-700 ease-out";
  const hidden = "opacity-0 translate-y-4";
  const shown = "opacity-100 translate-y-0";

  const headerBadge = (() => {
    const badge = String(p.badge || "").toLowerCase();
    if (badge.includes("present")) return "Presented (IEEE)";
    const venue = String(p.venue || "").toLowerCase();
    if (venue.includes("ieee")) return "IEEE";
    if (venue.includes("ijraset")) return "IJRASET";
    return "Publication";
  })();

  return (
    <section id="research" className="mx-auto max-w-7xl px-6 pt-20 pb-12">
      {/* ambient */}
      <div className="pointer-events-none relative">
        <div className="absolute -top-12 -left-8 h-56 w-56 rounded-full bg-cyan-400/10 blur-2xl animate-[floaty_9s_ease-in-out_infinite]" />
        <div className="absolute -bottom-24 right-10 h-64 w-64 rounded-full bg-fuchsia-400/10 blur-2xl animate-[floaty_11s_ease-in-out_infinite]" />
      </div>

      {/* header */}
      <div
        ref={headerRef}
        className={cn(revealBase, headerShown ? shown : hidden)}
      >
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/45">
              Publications / Research
            </p>
            <h2 className="mt-3 text-3xl md:text-5xl font-semibold tracking-tight text-white">
              Research
            </h2>
            
          </div>

          <div className="text-sm text-white/45 font-mono">
            {filtered.length}/{all.length} matched
          </div>
        </div>

        {/* search bar */}
        <div className="mt-8 rounded-3xl border border-white/10 bg-white/[0.03] p-4 md:p-5">
          <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
            <div className="relative w-full md:max-w-lg">
              <Search
                size={16}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40"
              />
              <input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setFlipKey((k) => k + 1);
                }}
                placeholder="Search: attention · federated · PPO · IoT security · supply chain …"
                className="w-full rounded-2xl border border-white/10 bg-white/[0.04] pl-11 pr-4 py-3 text-sm text-white placeholder:text-white/35 outline-none transition focus:border-white/25 focus:bg-white/[0.08]"
              />
            </div>

            {/* live tokens preview */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-xs text-white/55">
                <Tags size={14} className="opacity-70" />
                {tokens.length ? tokens.slice(0, 4).join(" · ") : "Type to filter"}
              </span>
            </div>
          </div>

          <div className="mt-3 text-xs text-white/35">
            Searches across: title, venue, year, methods, datasets, keywords, abstract, key result, highlight, BibTeX, DOI.
          </div>
        </div>
      </div>

      {/* layout: left list + right paper */}
      <div className="mt-10 grid grid-cols-12 gap-8">
        {/* LEFT: ranked matches list */}
        <div
          ref={leftRef}
          className={cn(
            "col-span-12 lg:col-span-5",
            revealBase,
            leftShown ? shown : hidden
          )}
          style={{ transitionDelay: "120ms" }}
        >
          <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-4">
            <div className="flex items-center justify-between px-2 pb-3">
              <div className="text-xs uppercase tracking-[0.32em] text-white/45">
                Matches
              </div>
              <div className="text-xs text-white/40 font-mono">
                Sorted by relevance
              </div>
            </div>

            <div className="space-y-2">
              {filtered.map((item, i) => {
                const active = item === p;
                return (
                  <button
                    key={`${item.title}-${i}`}
                    type="button"
                    onClick={() => {
                      setOpenId(item.id || item.doi || item.title);
                      setFlipKey((k) => k + 1);
                    }}
                    className={cn(
                      "relative w-full text-left rounded-2xl p-5 transition",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/20",
                      active ? "bg-white/[0.08]" : "hover:bg-white/[0.05]"
                    )}
                  >
                    <span
                      className={cn(
                        "absolute left-2 top-4 bottom-4 w-[3px] rounded-full transition",
                        active ? "bg-white/35" : "bg-transparent"
                      )}
                    />

                    <div className="pl-3">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="text-xs text-white/45">
                            {item.year || "—"} · {item.venue || "Publication"}
                          </div>

                          <div className="mt-2 text-sm md:text-base font-semibold text-white/90 leading-snug">
                            {item.title}
                          </div>

                          {item.oneLiner ? (
                            <div className="mt-2 text-xs text-white/55 line-clamp-2">
                              <span className="text-white/35">Takeaway:</span>{" "}
                              {item.oneLiner}
                            </div>
                          ) : item.highlight ? (
                            <div className="mt-2 text-xs text-white/55 line-clamp-2">
                              <span className="text-white/35">Highlight:</span>{" "}
                              {item.highlight}
                            </div>
                          ) : null}
                        </div>

                        <span className="shrink-0 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1 text-[11px] font-mono text-white/60">
                          {item.badge || "Publication"}
                        </span>
                      </div>

                      {(item.keyResult || item.methods?.length || item.datasets?.length) ? (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {item.keyResult ? (
                            <MiniTag>{item.keyResult}</MiniTag>
                          ) : null}
                          {(item.methods || []).slice(0, 2).map((m) => (
                            <MiniTag key={m}>{m}</MiniTag>
                          ))}
                          {(item.datasets || []).slice(0, 1).map((d) => (
                            <MiniTag key={d}>{d}</MiniTag>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-3 text-xs text-white/35 px-2">
              Tip: search “ieee”, “ijraset”, “presented”, or a year like “2025”.
            </div>
          </div>
        </div>

        {/* RIGHT: spotlight paper page */}
        <div
          ref={rightRef}
          className={cn(
            "col-span-12 lg:col-span-7",
            revealBase,
            rightShown ? shown : hidden
          )}
          style={{ transitionDelay: "220ms" }}
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.07] to-black/35">
            {/* folded corner */}
            <div className="pointer-events-none absolute right-0 top-0 h-24 w-24">
              <div className="absolute right-0 top-0 h-24 w-24 bg-white/[0.06] [clip-path:polygon(100%_0,0_0,100%_100%)]" />
              <div className="absolute right-2 top-2 h-20 w-20 bg-black/30 blur-[0.5px] [clip-path:polygon(100%_0,0_0,100%_100%)]" />
            </div>

            {/* subtle texture */}
            <div className="pointer-events-none absolute inset-0 opacity-[0.22] mix-blend-overlay [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.10)_1px,transparent_0)] [background-size:18px_18px]" />

            <div
              key={flipKey}
              className="p-6 md:p-8 animate-[paperflip_560ms_ease-out]"
            >
              {/* title row */}
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <div>
                  <div className="text-xs uppercase tracking-[0.28em] text-white/45">
                    {headerBadge}
                  </div>

                  <h3 className="mt-3 text-2xl md:text-3xl font-semibold text-white">
                    {p.title}
                  </h3>

                  <div className="mt-3 text-sm text-white/55">
                    {p.year || "—"} · {p.venue || "Publication"}
                    {p.authorship ? (
                      <span className="ml-2 text-white/35">
                        · {p.authorship}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <LinkBtn href={p.doi}>DOI</LinkBtn>
                  <LinkBtn href={p.pdf}>PDF</LinkBtn>
                  <LinkBtn href={p.code}>Code</LinkBtn>
                  <LinkBtn href={p.slides}>Slides</LinkBtn>
                  <LinkBtn href={p.poster}>Poster</LinkBtn>
                </div>
              </div>

              {/* highlights strip */}
              <div className="mt-6 grid md:grid-cols-2 gap-3">
                <Pill icon={Sparkles} label="One-liner" value={p.oneLiner} />
                <Pill icon={BarChart3} label="Key result" value={p.keyResult} />
                <Pill
                  icon={Cpu}
                  label="Model / Method"
                  value={(p.methods || []).slice(0, 2).join(" · ")}
                />
                <Pill
                  icon={Database}
                  label="Dataset"
                  value={(p.datasets || []).slice(0, 2).join(" · ")}
                />
              </div>

              {/* abstract */}
              <div className="mt-8">
                <div className="text-xs uppercase tracking-[0.28em] text-white/45">
                  Abstract
                </div>
                <p className="mt-3 text-white/75 leading-relaxed">
                  {p.abstract ||
                    p.blurb ||
                    "Add an abstract in publications.js (field: abstract). Keep it 2–5 lines, sharp and technical."}
                </p>
              </div>

              {/* contributions */}
              <div className="mt-8">
                <div className="text-xs uppercase tracking-[0.28em] text-white/45">
                  Contributions
                </div>
                {Array.isArray(p.contributions) && p.contributions.length > 0 ? (
                  <ul className="mt-3 space-y-2 text-white/75">
                    {p.contributions.slice(0, 6).map((c, idx) => (
                      <li key={`${c}-${idx}`} className="flex gap-3">
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-white/45" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 text-white/55">
                    Add contributions in{" "}
                    <span className="font-mono">publications.js</span>.
                  </p>
                )}
              </div>

              {/* keywords */}
              {(p.keywords?.length || p.methods?.length) ? (
                <div className="mt-8 flex flex-wrap gap-2">
                  {(p.keywords || []).slice(0, 10).map((k) => (
                    <MiniTag key={k}>{k}</MiniTag>
                  ))}
                </div>
              ) : null}

              {/* citation */}
              <div className="mt-8 rounded-2xl border border-white/10 bg-black/25 p-5">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div className="text-xs uppercase tracking-[0.28em] text-white/45">
                    Citation
                  </div>

                  {p.bibtex ? (
                    <button
                      type="button"
                      onClick={copyBibtex}
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-white/80 hover:bg-white/[0.06] transition"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                      {copied ? "Copied" : "Copy BibTeX"}
                    </button>
                  ) : (
                    <div className="text-sm text-white/45">
                      Add <span className="font-mono">bibtex</span> for copy.
                    </div>
                  )}
                </div>

                {p.bibtex ? (
                  <pre className="mt-4 overflow-auto rounded-xl bg-black/30 p-4 text-xs text-white/70">
                    {p.bibtex}
                  </pre>
                ) : null}
              </div>

              {/* credibility footer */}
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs text-white/40">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1">
                  <Users size={14} className="opacity-70" />
                  Recruiter scan-ready
                </span>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-3 py-1">
                  <BarChart3 size={14} className="opacity-70" />
                  Results highlighted
                </span>
              </div>
            </div>
          </div>

          <div className="mt-3 text-xs text-white/40">
            Better than filters: search like a reviewer — “attention”, “federated”,
            “ppo”, “iot security”, “supply chain”, “2024”, “presented”.
          </div>
        </div>
      </div>

      <style>{`
        @keyframes floaty {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(0,-10px,0); }
        }
        @keyframes paperflip {
          0% { opacity: 0; transform: perspective(900px) rotateX(12deg) translateY(10px); }
          100% { opacity: 1; transform: perspective(900px) rotateX(0deg) translateY(0); }
        }
      `}</style>
    </section>
  );
}
