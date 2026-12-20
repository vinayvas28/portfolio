import { useCallback, useEffect, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Experience } from "./components/Experience";
import { CaseStudies } from "./components/CaseStudies";
import { AISection } from "./components/AISection";
import { Skills } from "./components/Skills";
import { PixelScene } from "./components/PixelScene";
import { Contact } from "./components/Contact";
import { CommandPalette } from "./components/CommandPalette";
import { Assistant } from "./components/Assistant";

const stored = (k: string) => {
  try {
    return localStorage.getItem(k);
  } catch {
    return null;
  }
};
const save = (k: string, v: string) => {
  try {
    localStorage.setItem(k, v);
  } catch {
    /* private mode: preference just won't persist */
  }
};

export default function App() {
  const [dark, setDark] = useState(() => stored("theme") !== "light");
  const [debug, setDebug] = useState(() => stored("debug") === "on");
  const [palette, setPalette] = useState(false);
  const [chat, setChat] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#0D0E10" : "#F6F5F2");
    save("theme", dark ? "dark" : "light");
  }, [dark]);

  useEffect(() => save("debug", debug ? "on" : "off"), [debug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleTheme = useCallback(() => setDark((d) => !d), []);
  const toggleDebug = useCallback(() => setDebug((d) => !d), []);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav dark={dark} debug={debug} onTheme={toggleTheme} onDebug={toggleDebug} onPalette={() => setPalette(true)} />
      <main id="main">
        <Hero />
        <Experience />
        <CaseStudies debug={debug} />
        <AISection />
        <Skills />
        <PixelScene />
        <Contact />
      </main>
      <CommandPalette
        open={palette}
        onClose={() => setPalette(false)}
        onTheme={toggleTheme}
        onDebug={toggleDebug}
        onAssistant={() => setChat(true)}
      />
      <Assistant open={chat} setOpen={setChat} />
    </>
  );
}
