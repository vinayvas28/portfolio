import { useRef, useState } from "react";
import { AnimatePresence, m, useScroll, useSpring } from "framer-motion";
import { experience } from "../data/content";
import { Section } from "./ui";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 50%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [open, setOpen] = useState<number | null>(0);

  return (
    <Section id="experience" label="01 / Experience" title="Where I've done it.">
      <ol ref={ref} className="relative ml-1.5 border-l border-line">
        <m.span
          aria-hidden
          className="absolute -left-px top-0 h-full w-px origin-top bg-accent"
          style={{ scaleY: fill }}
        />
        {experience.map((job, i) => {
          const isOpen = open === i;
          const panelId = `job-${i}`;
          return (
            <li key={job.title} className="relative pb-10 pl-8 last:pb-0 sm:pl-12">
              <span
                aria-hidden
                className={`absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full border-2 ${
                  isOpen ? "border-accent bg-accent" : "border-line bg-bg"
                }`}
              />
              <button
                onClick={() => setOpen(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="group w-full text-left"
              >
                <p className="font-mono text-xs text-muted">{job.dates}</p>
                <h3 className="mt-1.5 flex items-start justify-between gap-4 text-xl font-medium tracking-tight sm:text-2xl">
                  <span className="transition-colors group-hover:text-accent">{job.title}</span>
                  <span aria-hidden className={`mt-1 font-mono text-base text-muted transition-transform ${isOpen ? "rotate-45" : ""}`}>
                    +
                  </span>
                </h3>
                <p className="mt-1 text-muted">
                  {[job.team, job.company, job.place].filter(Boolean).join(" · ")}
                </p>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    id={panelId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-5 max-w-2xl space-y-3">
                      {job.bullets.map((b) => (
                        <li key={b} className="flex gap-3 leading-relaxed">
                          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-accent" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </m.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
