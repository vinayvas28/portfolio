import { useEffect, useRef, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { caseStudies, type CaseStudy } from "../data/content";
import { Reveal, Section, Tag, trackSpotlight } from "./ui";

function Pipeline({ steps }: { steps: string[] }) {
  return (
    <ol
      aria-label={`Pipeline: ${steps.join(", then ")}`}
      className="flex flex-col gap-2 md:flex-row md:flex-wrap md:items-center"
    >
      {steps.map((s, i) => (
        <m.li
          key={s}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 + i * 0.12, duration: 0.3 }}
          className="flex items-center gap-2 md:flex-row"
        >
          <span className="rounded-md border border-line bg-surface px-3 py-2 font-mono text-xs">{s}</span>
          {i < steps.length - 1 && (
            <svg width="28" height="10" viewBox="0 0 28 10" aria-hidden className="shrink-0 rotate-90 text-accent md:rotate-0">
              <m.path
                d="M1 5h24M21 1l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.25 + i * 0.12, duration: 0.3 }}
              />
            </svg>
          )}
        </m.li>
      ))}
    </ol>
  );
}

function DebugPanel({ d }: { d: NonNullable<CaseStudy["debug"]> }) {
  const rows = [
    ["What failed", d.failed],
    ["How I found it", d.found],
    ["How it recovers", d.recovers],
  ];
  return (
    <m.dl
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="overflow-hidden"
    >
      <div className="mt-5 space-y-3 rounded-lg border border-dashed border-accent bg-accent-soft p-4">
        {rows.map(([k, v]) => (
          <div key={k}>
            <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">{k}</dt>
            <dd className="mt-0.5 text-sm leading-relaxed">{v}</dd>
          </div>
        ))}
      </div>
    </m.dl>
  );
}

function CaseModal({ study, debug, onClose }: { study: CaseStudy | null; debug: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  // Native <dialog> gives focus trapping, Esc to close and a top layer for free.
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (study && !d.open) d.showModal();
    if (!study && d.open) d.close();
  }, [study]);

  const blocks: [string, keyof CaseStudy][] = [
    ["Problem", "problem"],
    ["What I built", "built"],
    ["How it fails safely", "failsSafe"],
    ["Outcome", "outcome"],
  ];

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="case-title"
      className="m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 text-ink backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:h-auto sm:max-h-[90vh] sm:max-w-3xl"
    >
      {study && (
        <m.article
          key={study.id}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="min-h-full border-line bg-raised p-6 sm:min-h-0 sm:rounded-2xl sm:border sm:p-10"
        >
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">{study.kicker}</p>
              <h3 id="case-title" className="mt-2 text-3xl font-semibold tracking-tight">
                {study.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              autoFocus
              className="rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted hover:text-ink"
            >
              Esc
              <span className="sr-only"> Close case study</span>
            </button>
          </div>

          <div className="mt-8 rounded-xl border border-line bg-bg p-5">
            <p className="mb-4 font-mono text-[11px] uppercase tracking-wider text-muted">Pipeline</p>
            <Pipeline steps={study.pipeline} />
          </div>

          <AnimatePresence>{debug && study.debug && <DebugPanel d={study.debug} />}</AnimatePresence>

          <div className="mt-8 grid gap-7 sm:grid-cols-2">
            {blocks.map(([label, key], i) => (
              <section key={key}>
                <h4 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-muted">
                  <span className="text-accent">0{i + 1}</span> {label}
                </h4>
                <p className="mt-2 leading-relaxed">{study[key] as string}</p>
              </section>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-1.5">
            {study.tags.map((t) => (
              <Tag key={t}>{t}</Tag>
            ))}
          </div>
        </m.article>
      )}
    </dialog>
  );
}

export function CaseStudies({ debug }: { debug: boolean }) {
  const [active, setActive] = useState<CaseStudy | null>(null);

  return (
    <Section id="work" label="02 / Case studies" title="Problems I owned, start to finish.">
      <div className="grid gap-4 md:grid-cols-2">
        {caseStudies.map((c, i) => (
          <Reveal key={c.id} delay={(i % 2) * 0.08}>
            <article
              onMouseMove={trackSpotlight}
              className="spotlight group relative flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-colors hover:border-muted sm:p-7"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">{c.kicker}</p>
              <h3 className="mt-3 text-2xl font-medium tracking-tight">
                {/* Whole card is clickable via the stretched button. */}
                <button onClick={() => setActive(c)} className="text-left after:absolute after:inset-0 after:content-['']">
                  {c.title}
                </button>
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{c.summary}</p>
              <AnimatePresence>{debug && c.debug && <DebugPanel d={c.debug} />}</AnimatePresence>
              <div className="mt-auto flex items-end justify-between gap-4 pt-6">
                <div className="flex flex-wrap gap-1.5">
                  {c.tags.slice(0, 3).map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <span aria-hidden className="font-mono text-sm text-muted transition-all group-hover:translate-x-1 group-hover:text-accent">
                  →
                </span>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <CaseModal study={active} debug={debug} onClose={() => setActive(null)} />
    </Section>
  );
}
