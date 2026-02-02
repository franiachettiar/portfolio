// src/components/Contact.jsx
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUpRight,
  Mail,
  Linkedin,
  Github,
  GraduationCap,
  Check,
} from "lucide-react";

function cn(...xs) {
  return xs.filter(Boolean).join(" ");
}

/* ---------- lightweight scroll-reveal hook (no libs) ---------- */
function useReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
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

/* ---------- small interactive pill ---------- */
function LinkPill({ href, label, icon: Icon, tone = "cyan", delay = 0 }) {
  const tones = {
    cyan: "border-cyan-300/20 bg-cyan-300/10 text-cyan-100 hover:bg-cyan-300/15",
    fuchsia:
      "border-fuchsia-300/20 bg-fuchsia-300/10 text-fuchsia-100 hover:bg-fuchsia-300/15",
    emerald:
      "border-emerald-300/20 bg-emerald-300/10 text-emerald-100 hover:bg-emerald-300/15",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "group inline-flex w-full items-center justify-between rounded-2xl border px-4 py-3 transition",
        "hover:-translate-y-[1px] active:translate-y-0",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/25",
        tones[tone]
      )}
    >
      <span className="inline-flex items-center gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-xl border border-white/10 bg-black/20 transition group-hover:scale-[1.04]">
          <Icon size={16} className="opacity-90" />
        </span>
        <span className="text-sm font-semibold">{label}</span>
      </span>

      <ArrowUpRight
        size={16}
        className="opacity-80 transition group-hover:translate-x-[2px] group-hover:-translate-y-[2px] group-hover:opacity-100"
      />
    </a>
  );
}

export default function Contact() {
  const CONTACT = useMemo(
    () => ({
      email: "frania.chettiar1@gmail.com",
      links: [
        {
          label: "LinkedIn",
          href: "https://www.linkedin.com/in/franiachettiar/",
          icon: Linkedin,
          tone: "cyan",
        },
        {
          label: "GitHub",
          href: "https://github.com/franiachettiar",
          icon: Github,
          tone: "fuchsia",
        },
        {
          label: "Email",
          href: "mailto:frania.chettiar1@gmail.com",
          icon: Mail,
          tone: "emerald",
        },
        {
          label: "Google Scholar",
          href: "https://scholar.google.com/citations?user=ra6MCKkAAAAJ&hl=en",
          icon: GraduationCap,
          tone: "cyan",
        },
      ],
    }),
    []
  );

  const { ref: sectionRef, shown: sectionShown } = useReveal(0.12);
  const { ref: leftRef, shown: leftShown } = useReveal(0.15);
  const { ref: rightRef, shown: rightShown } = useReveal(0.15);

  const [status, setStatus] = useState({ type: "idle", msg: "" });
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);

  function onChange(e) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (status.type !== "idle") setStatus({ type: "idle", msg: "" });
  }

  function onSubmit(e) {
    e.preventDefault();
    if (sending) return;

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({ type: "error", msg: "Please complete all fields." });
      return;
    }

    const subject = encodeURIComponent(
      `Portfolio inquiry — ${form.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}
Email: ${form.email.trim()}

${form.message.trim()}
`
    );

    setSending(true);
    setStatus({ type: "success", msg: "Opening email client…" });

    // tiny delay so button feels responsive (and shows animation)
    window.setTimeout(() => {
      window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
      window.setTimeout(() => setSending(false), 600);
    }, 250);
  }

  const input =
    "w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white placeholder:text-white/35 outline-none transition focus:border-white/25 focus:bg-white/[0.08]";

  const revealBase = "transition-all duration-700 ease-out";
  const hidden = "opacity-0 translate-y-4";
  const shown = "opacity-100 translate-y-0";

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="mx-auto max-w-7xl px-6 py-24"
      style={{ scrollMarginTop: 90 }}
    >
      {/* subtle animated background accents */}
      <div className="pointer-events-none relative">
        <div className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-cyan-400/10 blur-2xl animate-[floaty_8s_ease-in-out_infinite]" />
        <div className="absolute -bottom-16 right-10 h-48 w-48 rounded-full bg-fuchsia-400/10 blur-2xl animate-[floaty_10s_ease-in-out_infinite]" />
      </div>

      {/* Header */}
      <div
        className={cn(
          "max-w-3xl",
          revealBase,
          sectionShown ? shown : hidden
        )}
      >
        <p className="text-xs uppercase tracking-[0.42em] text-white/45">
          Contact
        </p>

        <h2 className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight text-white">
          Let’s connect.
        </h2>

        <p className="mt-4 text-white/62">
          For opportunities, research collaboration, or technical discussions.
        </p>
      </div>

      {/* Body */}
      <div className="relative mt-12 grid grid-cols-12 gap-8">
        {/* Left: Profiles */}
        <div
          ref={leftRef}
          className={cn(
            "col-span-12 md:col-span-4",
            revealBase,
            leftShown ? shown : hidden
          )}
          style={{ transitionDelay: "70ms" }}
        >
          <div
            className={cn(
              "rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur",
              "transition hover:-translate-y-[2px] hover:bg-white/[0.05]",
              "hover:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_20px_60px_-30px_rgba(34,211,238,0.25)]"
            )}
          >
            <div className="text-xs uppercase tracking-[0.32em] text-white/45">
              Profiles
            </div>

            <div className="mt-4 space-y-2">
              {CONTACT.links.map((l, i) => (
                <LinkPill key={l.label} {...l} delay={i * 60} />
              ))}
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <div
          ref={rightRef}
          className={cn(
            "col-span-12 md:col-span-8",
            revealBase,
            rightShown ? shown : hidden
          )}
          style={{ transitionDelay: "140ms" }}
        >
          <div
            className={cn(
              "rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-8 backdrop-blur",
              "transition hover:-translate-y-[2px] hover:bg-white/[0.05]",
              "hover:shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_20px_60px_-30px_rgba(244,114,182,0.22)]"
            )}
          >
            <div>
              <div className="text-xs uppercase tracking-[0.32em] text-white/45">
                Message
              </div>
              <div className="mt-2 text-2xl font-extrabold text-white">
                Send a note
              </div>
            </div>

            {status.type !== "idle" && (
              <div
                className={cn(
                  "mt-4 rounded-2xl border px-4 py-2 text-sm",
                  status.type === "success"
                    ? "border-emerald-300/35 bg-emerald-300/12 text-emerald-100"
                    : "border-rose-300/35 bg-rose-300/12 text-rose-100"
                )}
              >
                {status.msg}
              </div>
            )}

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  name="name"
                  value={form.name}
                  onChange={onChange}
                  placeholder="Full name"
                  className={input}
                  autoComplete="name"
                />
                <input
                  name="email"
                  value={form.email}
                  onChange={onChange}
                  placeholder="Email"
                  className={input}
                  autoComplete="email"
                />
              </div>

              <textarea
                name="message"
                value={form.message}
                onChange={onChange}
                rows={6}
                placeholder="Message"
                className={cn(input, "resize-none")}
              />

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={sending}
                  className={cn(
                    "relative inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3 text-sm font-semibold text-black transition",
                    "hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed"
                  )}
                >
                  {/* tiny shimmer while “sending” */}
                  {sending && (
                    <span className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
                      <span className="absolute -left-1/2 top-0 h-full w-1/2 bg-black/10 animate-[shimmer_1.1s_linear_infinite]" />
                    </span>
                  )}

                  {sending ? (
                    <>
                      Sending <ArrowUpRight size={16} />
                    </>
                  ) : status.type === "success" ? (
                    <>
                      Sent <Check size={16} />
                    </>
                  ) : (
                    <>
                      Send <ArrowUpRight size={16} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* local keyframes (Tailwind-friendly) */}
      <style>{`
        @keyframes floaty {
          0%, 100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(0,-10px,0); }
        }
        @keyframes shimmer {
          0% { transform: translateX(0); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </section>
  );
}
