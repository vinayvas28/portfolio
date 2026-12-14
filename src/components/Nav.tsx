import { profile, sections } from "../data/content";

type Props = {
  dark: boolean;
  debug: boolean;
  onTheme: () => void;
  onDebug: () => void;
  onPalette: () => void;
};

export function Nav({ dark, debug, onTheme, onDebug, onPalette }: Props) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1120px] items-center gap-4 px-5 sm:px-8">
        <a href="#top" className="font-mono text-sm font-medium tracking-tight">
          {profile.name.toLowerCase().replace(" ", ".")}
        </a>
        <ul className="ml-auto hidden items-center gap-6 text-sm text-muted md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a href={`#${s.id}`} className="transition-colors hover:text-ink">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-2 md:ml-4">
          <button
            onClick={onPalette}
            className="hidden items-center gap-2 rounded-md border border-line px-2.5 py-1.5 font-mono text-xs text-muted transition-colors hover:text-ink sm:flex"
            aria-label="Open command palette"
          >
            <kbd>Ctrl</kbd>
            <kbd>K</kbd>
          </button>
          <button
            onClick={onDebug}
            role="switch"
            aria-checked={debug}
            className={`flex items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-xs transition-colors ${
              debug ? "border-accent text-accent" : "border-line text-muted hover:text-ink"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${debug ? "bg-accent" : "bg-muted"}`} aria-hidden />
            debug
          </button>
          <button
            onClick={onTheme}
            className="rounded-md border border-line p-1.5 text-muted transition-colors hover:text-ink"
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {dark ? (
                <>
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </>
              ) : (
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
              )}
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}
