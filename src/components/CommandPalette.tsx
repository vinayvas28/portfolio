import { useEffect, useMemo, useRef, useState } from "react";
import { profile, sections } from "../data/content";

type Cmd = { label: string; hint: string; run: () => void };

type Props = {
  open: boolean;
  onClose: () => void;
  onTheme: () => void;
  onDebug: () => void;
  onAssistant: () => void;
};

export function CommandPalette({ open, onClose, onTheme, onDebug, onAssistant }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);

  const cmds: Cmd[] = useMemo(
    () => [
      ...sections.map((s) => ({
        label: `Go to ${s.label}`,
        hint: "section",
        run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: "smooth" }),
      })),
      { label: "Toggle theme", hint: "action", run: onTheme },
      { label: "Toggle debug mode", hint: "action", run: onDebug },
      { label: "Ask the assistant", hint: "action", run: onAssistant },
      { label: "Copy email", hint: "action", run: () => navigator.clipboard.writeText(profile.email) },
      { label: "Download resume", hint: "link", run: () => window.open(`${import.meta.env.BASE_URL}${profile.resumeUrl}`) },
    ],
    [onTheme, onDebug, onAssistant],
  );

  const list = cmds.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setQ("");
      setSel(0);
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  const exec = (c?: Cmd) => {
    if (!c) return;
    onClose();
    c.run();
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSel((s) => Math.min(s + 1, list.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSel((s) => Math.max(s - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      exec(list[sel]);
    }
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label="Command palette"
      className="mx-auto mt-[15vh] w-[calc(100%-2rem)] max-w-lg rounded-xl border border-line bg-raised p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <input
        autoFocus
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setSel(0);
        }}
        onKeyDown={onKey}
        placeholder="Type a command or section…"
        aria-label="Search commands"
        aria-controls="cmd-list"
        aria-activedescendant={list[sel] ? `cmd-${sel}` : undefined}
        role="combobox"
        aria-expanded="true"
        className="w-full border-b border-line bg-transparent px-5 py-4 text-base outline-none placeholder:text-muted"
      />
      <ul id="cmd-list" role="listbox" className="max-h-80 overflow-y-auto p-2">
        {list.length === 0 && <li className="px-3 py-3 text-sm text-muted">No matches.</li>}
        {list.map((c, i) => (
          <li
            key={c.label}
            id={`cmd-${i}`}
            role="option"
            aria-selected={i === sel}
            onMouseEnter={() => setSel(i)}
            onClick={() => exec(c)}
            className={`flex cursor-pointer items-center justify-between rounded-md px-3 py-2.5 text-sm ${
              i === sel ? "bg-accent-soft text-ink" : "text-muted"
            }`}
          >
            {c.label}
            <span className="font-mono text-[11px] text-muted">{c.hint}</span>
          </li>
        ))}
      </ul>
    </dialog>
  );
}
