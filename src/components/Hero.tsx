import { useEffect, useState } from "react";
import { m, useReducedMotion } from "framer-motion";
import { profile, trace, traceCaption } from "../data/content";

function IncidentTrace() {
  const reduce = useReducedMotion();
  // step = number of lines revealed; one extra tick holds the finished state before looping.
  const [step, setStep] = useState(reduce ? trace.length : 1);

  useEffect(() => {
    if (reduce) return setStep(trace.length);
    const t = setInterval(() => setStep((s) => (s > trace.length ? 1 : s + 1)), 1500);
    return () => clearInterval(t);
  }, [reduce]);

  const shown = Math.min(step, trace.length);
  const resolved = shown === trace.length;

  return (
    <div
      className="w-full rounded-xl border border-line bg-raised shadow-[0_30px_80px_-40px_rgb(0_0_0/0.6)]"
      role="img"
      aria-label="Incident trace: a failure is found in the logs, its root cause classified as bot-side or user-side, then fixed and verified."
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3 font-mono text-[11px] text-muted">
        <span>incident.log</span>
        <span className={resolved ? "text-accent" : ""}>{resolved ? "● resolved" : "○ investigating"}</span>
      </div>

      {/* Stage path */}
      <svg viewBox="0 0 300 40" className="w-full px-4 pt-5" aria-hidden>
        <line x1="20" y1="20" x2="280" y2="20" stroke="var(--line)" strokeWidth="2" />
        <line
          x1="20"
          y1="20"
          x2="280"
          y2="20"
          stroke="var(--accent)"
          strokeWidth="2"
          style={{
            transform: `scaleX(${(shown - 1) / (trace.length - 1)})`,
            transformOrigin: "20px 20px",
            transition: "transform .6s ease-in-out",
          }}
        />
        {trace.map((t, i) => {
          const x = 20 + (i * 260) / (trace.length - 1);
          const on = i < shown;
          return (
            <g key={t.code}>
              <circle cx={x} cy="20" r="7" fill={on ? "var(--accent)" : "var(--raised)"} stroke={on ? "var(--accent)" : "var(--line)"} strokeWidth="2" style={{ transition: "fill .3s, stroke .3s" }} />
            </g>
          );
        })}
      </svg>

      <ol className="space-y-2.5 px-4 pb-5 pt-3 font-mono text-[12.5px] leading-snug sm:text-[13px]">
        {trace.map((t, i) => (
          // Pending lines stay full opacity in muted colour so they keep AA contrast.
          <li key={t.code} className={`flex gap-3 transition-colors duration-300 ${i < shown ? "text-ink" : "text-muted"}`}>
            <span className={`w-9 shrink-0 font-semibold ${i < shown ? "text-accent" : ""}`}>{t.code}</span>
            <span>{t.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto grid max-w-[1120px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_1fr]">
        <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            {profile.role} · {profile.location}
          </p>
          <h1 className="mt-5 text-5xl font-semibold tracking-[-0.03em] sm:text-7xl">{profile.name}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink sm:text-xl">{profile.tagline}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{profile.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#work"
              className="rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-transform hover:-translate-y-0.5"
            >
              View my work
            </a>
            <a
              href={`${import.meta.env.BASE_URL}${profile.resumeUrl}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-line px-5 py-3 text-sm font-medium transition-colors hover:border-ink"
            >
              Download resume
            </a>
          </div>
        </m.div>
        <m.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}>
          <IncidentTrace />
          <p className="mt-3 font-mono text-xs text-muted">{traceCaption}</p>
        </m.div>
      </div>
    </section>
  );
}
