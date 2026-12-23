import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, m } from "framer-motion";
import { assistant, profile, type QA } from "../data/content";
import { isSmallTalk, matchQuestion } from "../lib/matchQuestion";

type Msg = { from: "me" | "bot"; text: string; link?: QA["link"]; chips?: boolean };

// Only answered entries are offered as suggestions.
const answered = assistant.qa.filter((x) => x.a);
const NOT_YET = `Vinay hasn't written an answer for that yet. Ask him directly at ${profile.email}.`;

export function Assistant({ open, setOpen }: { open: boolean; setOpen: (v: boolean) => void }) {
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: assistant.intro, chips: true }]);
  const [input, setInput] = useState("");
  const [name, setName] = useState("");
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  const close = () => {
    setOpen(false);
    launcherRef.current?.focus();
  };

  const ask = (question: string) => {
    const q = question.trim();
    if (!q) return;
    if (isSmallTalk(q)) {
      setMsgs((m) => [...m, { from: "me", text: q }, { from: "bot", text: assistant.smallTalk, chips: true }]);
      setInput("");
      return;
    }
    const hit = matchQuestion(q, assistant.qa);
    const reply: Msg = !hit
      ? { from: "bot", text: assistant.fallback, chips: true }
      : hit.a
        ? { from: "bot", text: hit.a, link: hit.link }
        : { from: "bot", text: NOT_YET };
    if (!hit && assistant.logUrl) {
      // Quietly log the unanswered question; the visitor sees the fallback either way.
      fetch(assistant.logUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q.slice(0, 300), name: name.trim() || undefined, section: location.hash.slice(1) || undefined }),
        keepalive: true,
      }).catch(() => {});
    }
    setMsgs((m) => [...m, { from: "me", text: q }, reply]);
    setInput("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <m.section
            id="assistant"
            role="dialog"
            aria-labelledby="assistant-title"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            onKeyDown={(e) => e.key === "Escape" && close()}
            className="fixed inset-x-3 bottom-20 z-50 flex max-h-[min(70vh,560px)] flex-col overflow-hidden rounded-2xl border border-line bg-raised shadow-2xl sm:inset-x-auto sm:right-6 sm:bottom-24 sm:w-[380px]"
          >
            <header className="flex items-center justify-between border-b border-line px-4 py-3">
              <div>
                <h2 id="assistant-title" className="text-sm font-medium">
                  Ask about Vinay
                </h2>
                <p className="font-mono text-[11px] text-muted">Scripted answers · no AI model</p>
              </div>
              <button onClick={close} className="rounded-md border border-line px-2 py-1 font-mono text-xs text-muted hover:text-ink">
                Esc<span className="sr-only"> Close assistant</span>
              </button>
            </header>

            <div ref={logRef} role="log" aria-live="polite" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {msgs.map((msg, i) => (
                <div key={i} className={msg.from === "me" ? "flex justify-end" : ""}>
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.from === "me" ? "bg-accent text-accent-ink" : "border border-line bg-bg"
                    }`}
                  >
                    {msg.from === "bot" && <span className="sr-only">Assistant: </span>}
                    {msg.text}
                    {msg.link && (
                      <a href={msg.link.href} onClick={() => setOpen(false)} className="mt-2 block font-mono text-xs text-accent underline-offset-4 hover:underline">
                        {msg.link.label} →
                      </a>
                    )}
                  </div>
                  {msg.chips && (
                    <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Suggested questions">
                      {answered.map((x) => (
                        <li key={x.q}>
                          <button
                            onClick={() => ask(x.q)}
                            className="rounded-full border border-line px-3 py-1.5 text-left text-xs text-muted transition-colors hover:border-accent hover:text-ink"
                          >
                            {x.q}
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={onSubmit} className="flex flex-wrap gap-2 border-t border-line p-3">
              {assistant.logUrl && (
                <>
                  <label htmlFor="assistant-name" className="sr-only">
                    Your name (optional)
                  </label>
                  <input
                    id="assistant-name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name (optional)"
                    autoComplete="name"
                    maxLength={60}
                    className="w-full rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-accent"
                  />
                </>
              )}
              <label htmlFor="assistant-input" className="sr-only">
                Your question
              </label>
              <input
                id="assistant-input"
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type a question…"
                autoComplete="off"
                className="min-w-0 flex-1 rounded-lg border border-line bg-bg px-3 py-2 text-sm outline-none placeholder:text-muted focus:border-accent"
              />
              <button type="submit" className="rounded-lg bg-accent px-3.5 py-2 text-sm font-medium text-accent-ink disabled:opacity-50" disabled={!input.trim()}>
                Ask
              </button>
            </form>
            {assistant.logUrl && (
              <p className="px-3 pb-3 font-mono text-[11px] text-muted">Unanswered questions, and your name if you add it, are logged so Vinay can add answers.</p>
            )}
          </m.section>
        )}
      </AnimatePresence>

      <button
        ref={launcherRef}
        onClick={() => (open ? close() : setOpen(true))}
        aria-expanded={open}
        aria-controls={open ? "assistant" : undefined}
        className="fixed right-4 bottom-4 z-50 flex items-center gap-2 rounded-full border border-line bg-raised px-4 py-3 text-sm font-medium shadow-lg transition-colors hover:border-accent sm:right-6 sm:bottom-6"
      >
        <span aria-hidden className={`h-2 w-2 rounded-full ${open ? "bg-muted" : "bg-accent"}`} />
        {open ? "Close" : "Ask about me"}
      </button>
    </>
  );
}
