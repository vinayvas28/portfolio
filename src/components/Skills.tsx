import { certifications, education, skills } from "../data/content";
import { Reveal, Section } from "./ui";

export function Skills() {
  return (
    <Section id="skills" label="04 / Skills" title="What I work with.">
      <dl className="divide-y divide-line border-y border-line">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.04} className="grid gap-3 py-6 md:grid-cols-[240px_1fr]">
            <dt className="font-mono text-xs uppercase tracking-[0.15em] text-muted md:pt-1">{g.group}</dt>
            <dd className="text-lg leading-relaxed">{g.items.join("  ·  ")}</dd>
          </Reveal>
        ))}
      </dl>

      <div className="mt-24 grid gap-14 lg:grid-cols-[2fr_1fr]">
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Certifications</h3>
          <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
            {certifications.map((c) => {
              const body = (
                <>
                  <p className="flex justify-between gap-3 font-mono text-[11px] text-muted">
                    {c.issuer}
                    {c.url && (
                      <span aria-hidden className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent">
                        ↗
                      </span>
                    )}
                  </p>
                  <p className="mt-1 leading-snug">{c.name}</p>
                </>
              );
              return (
                <li key={c.name} className="bg-bg">
                  {c.url ? (
                    <a
                      href={c.url}
                      target="_blank"
                      rel="noreferrer"
                      className="group block h-full p-4 transition-colors hover:bg-surface"
                    >
                      {body}
                      <span className="sr-only"> (opens certificate in a new tab)</span>
                    </a>
                  ) : (
                    <div className="p-4">{body}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
        <div>
          <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Education</h3>
          <div className="mt-6 rounded-xl border border-line p-5">
            <p className="font-mono text-[11px] text-muted">{education.dates}</p>
            <p className="mt-1 text-lg font-medium leading-snug">{education.degree}</p>
            <p className="mt-1 text-muted">{education.school}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
