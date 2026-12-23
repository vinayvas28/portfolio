import { m } from "framer-motion";
import { ai } from "../data/content";
import { Reveal, Section, Tag } from "./ui";

const WHO = {
  py: { label: "Python", cls: "border-line text-muted" },
  ai: { label: "Model", cls: "border-accent text-accent" },
  me: { label: "Me", cls: "border-ink text-ink" },
} as const;

export function AISection() {
  const jh = ai.jobHunter;
  const ft = ai.fitThali;
  return (
    <Section id="ai" label="03 / How I use AI" title="Useful, and kept on a short leash." className="border-y border-line bg-surface">
      <Reveal>
        <blockquote className="max-w-4xl">
          <p className="text-4xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
            <span className="text-accent">AI writes,</span> Python decides.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{ai.principle}</p>
        </blockquote>
      </Reveal>

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
        <Reveal>
          <div className="rounded-2xl border border-line bg-raised p-6 sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="text-2xl font-medium tracking-tight">{jh.name}</h3>
              <ul className="flex flex-wrap gap-3 font-mono text-[11px]" aria-label="Legend">
                {Object.values(WHO).map((w) => (
                  <li key={w.label} className="flex items-center gap-1.5 text-muted">
                    <span className={`h-2 w-2 rounded-full border ${w.cls}`} /> {w.label}
                  </li>
                ))}
              </ul>
            </div>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted">{jh.blurb}</p>

            <ol className="mt-8 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {jh.flow.map((f, i) => {
                const w = WHO[f.who as keyof typeof WHO];
                return (
                  <m.li
                    key={f.label}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex gap-4 bg-raised p-4"
                  >
                    <span className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                    <div className="min-w-0">
                      <p className="flex flex-wrap items-center gap-2 font-medium">
                        {f.label}
                        <span className={`rounded border px-1.5 py-0.5 font-mono text-[10px] leading-none ${w.cls}`}>
                          {w.label}
                        </span>
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{f.detail}</p>
                    </div>
                  </m.li>
                );
              })}
            </ol>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {jh.stack.map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="flex flex-col gap-10">
          <Reveal delay={0.1}>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Safeguards</h3>
            <ul className="mt-4 divide-y divide-line border-y border-line">
              {ai.safeguards.map((s) => (
                <li key={s} className="flex items-center gap-3 py-3">
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden className="shrink-0 text-accent">
                    <path d="M2 7.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-xl border border-line bg-raised p-6">
              <h3 className="text-lg font-medium tracking-tight">{ai.chatbot.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{ai.chatbot.features.join(" · ")}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {ai.chatbot.stack.map((s) => (
                  <Tag key={s}>{s}</Tag>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Tools I use</h3>
            <p className="mt-3 text-lg">{ai.tools.join(", ")}</p>
          </Reveal>
        </div>
      </div>

      <Reveal className="mt-10">
        <div className="rounded-2xl border border-line bg-raised p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="text-2xl font-medium tracking-tight">{ft.name}</h3>
            <a href={ft.url} target="_blank" rel="noreferrer" className="font-mono text-xs text-accent underline-offset-4 hover:underline">
              Visit the FitThali site →
            </a>
          </div>
          <div className="mt-3 grid gap-4 leading-relaxed text-muted lg:grid-cols-2 lg:gap-10">
            <p>{ft.blurb}</p>
            <p>{ft.howAI}</p>
          </div>
          <p className="mt-6 font-mono text-xs text-muted">{ft.facts.join(" · ")}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {ft.stack.map((s) => (
              <Tag key={s}>{s}</Tag>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
