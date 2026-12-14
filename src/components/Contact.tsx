import { useState } from "react";
import { profile } from "../data/content";
import { Section } from "./ui";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const rows = [
    { k: "Email", v: profile.email, href: `mailto:${profile.email}` },
    { k: "LinkedIn", v: profile.linkedin.replace("https://www.", ""), href: profile.linkedin },
    { k: "GitHub", v: profile.github.replace("https://", ""), href: profile.github },
  ];

  return (
    <Section id="contact" label="05 / Contact" title="Have a problem that needs owning?">
      <p className="-mt-6 mb-10 max-w-xl text-lg text-muted">
        Open to Customer Success Engineer roles. {profile.interests}
      </p>
      <ul className="divide-y divide-line border-y border-line">
        {rows.map((r) => (
          <li key={r.k} className="flex flex-wrap items-center gap-x-6 gap-y-1 py-5">
            <span className="w-24 font-mono text-xs uppercase tracking-[0.15em] text-muted">{r.k}</span>
            <a
              href={r.href}
              {...(r.href.startsWith("http") && { target: "_blank", rel: "noreferrer" })}
              className="break-all text-xl font-medium tracking-tight underline-offset-4 hover:text-accent hover:underline sm:text-2xl"
            >
              {r.v}
            </a>
            {r.k === "Email" && (
              <button
                onClick={copy}
                className="ml-auto rounded-md border border-line px-2.5 py-1 font-mono text-xs text-muted hover:text-ink"
              >
                <span aria-live="polite">{copied ? "copied" : "copy"}</span>
              </button>
            )}
          </li>
        ))}
      </ul>
      <footer className="mt-24 font-mono text-xs text-muted">
        {profile.name} · {profile.location}
      </footer>
    </Section>
  );
}
