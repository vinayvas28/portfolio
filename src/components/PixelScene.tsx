import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { pixelScene } from "../data/content";

// One loop, in 250ms ticks: logs scroll in, an error appears, it gets fixed, the check shows.
const ERROR = 12;
const FIX = 18;
const DONE = 26;
const END = 38;

const RED = "#e5534b";
const GREEN = "#4cb782";
const HAIR = "#3a2a22";
const SKIN = "#c98f68";
const SHIRT = "#4a6fa5";
const CAT = "#d98a3d";

const colors: Record<string, string> = { h: HAIR, s: SKIN, b: SHIRT, c: CAT, k: "#1a1a1a", w: "#f3e3cf", g: GREEN };

const HEAD = ["..hhhhhh..", ".hhhhhhhh.", "hhhhhhhhhh", "hhhhhhhhhh", "shhhhhhhhs", "shhhhhhhhs", ".hhhhhhhh.", "..hhhhhh..", "...ssss..."];
const CAT_SIT = ["c....c..", "cc..cc..", "cccccc..", "ckcckc..", "cwwwwc..", ".cccccc.", ".cwwccc.", ".cwwccc.", ".c.c.cc."];
const CHECK = ["........g", ".......gg", "g.....gg.", "gg...gg..", ".gg.gg...", "..ggg....", "...g....."];
const THREE = ["ggg", "..g", "ggg", "..g", "ggg"];
const ZERO = ["ggg", "g.g", "g.g", "g.g", "ggg"];

function Px({ x, y, w = 1, h = 1, c }: { x: number; y: number; w?: number; h?: number; c: string }) {
  return <rect x={x} y={y} width={w} height={h} fill={c} />;
}

function Sprite({ map, x, y, c }: { map: string[]; x: number; y: number; c?: string }) {
  return map.flatMap((row, j) =>
    [...row].map((ch, i) => ch !== "." && <Px key={`${i}-${j}`} x={x + i} y={y + j} c={c ?? colors[ch]} />),
  );
}

export function PixelScene() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref);
  const reduce = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce || paused || !inView) return;
    const id = setInterval(() => setTick((n) => (n + 1) % END), 250);
    return () => clearInterval(id);
  }, [reduce, paused, inView]);

  const t = reduce ? DONE : tick;
  const odd = t % 2;
  const done = t >= DONE;
  const typing = t < ERROR || (t >= FIX && !done);
  const lines = [18, 12, 21, 15].slice(0, Math.floor(t / 3) + 1);

  return (
    <figure ref={ref} className="mx-auto max-w-xl px-5 sm:px-8">
      <svg
        viewBox="0 0 96 48"
        shapeRendering="crispEdges"
        role="img"
        aria-label={pixelScene.alt}
        className="w-full rounded-xl border border-line bg-raised"
      >
        {/* Window */}
        <Px x={6} y={5} w={18} h={16} c="var(--muted)" />
        <Px x={7} y={6} w={16} h={14} c="#1b2238" />
        <Px x={17} y={8} w={3} h={3} c="#f3e3cf" />
        <Px x={9} y={9} c={t % 8 < 4 ? "#f3e3cf" : "#5b658a"} />
        <Px x={13} y={14} c={t % 8 < 4 ? "#5b658a" : "#f3e3cf"} />
        <Px x={20} y={16} c="#5b658a" />

        {/* Clock: 3:00 */}
        <Px x={72} y={6} w={17} h={9} c="#17191c" />
        <Sprite map={THREE} x={74} y={8} c="#f0a23b" />
        {(reduce || t % 4 < 2) && <><Px x={78} y={9} c="#f0a23b" /><Px x={78} y={11} c="#f0a23b" /></>}
        <Sprite map={ZERO} x={80} y={8} c="#f0a23b" />
        <Sprite map={ZERO} x={84} y={8} c="#f0a23b" />

        {/* Monitor */}
        <Px x={32} y={4} w={32} h={23} c="#3a3d44" />
        <Px x={34} y={6} w={28} h={19} c="#0d0e10" />
        <Px x={46} y={27} w={4} h={4} c="#3a3d44" />
        {done ? (
          <Sprite map={CHECK} x={44} y={9} />
        ) : (
          lines.map((w, i) => {
            const bad = i === 2 && t >= ERROR;
            const c = !bad ? "#6f7680" : t >= FIX ? "#f0a23b" : odd ? RED : "#7a2c28";
            return <Px key={i} x={36} y={8 + i * 3} w={bad && t >= FIX ? Math.min(21, (t - FIX + 1) * 3) : w} c={c} />;
          })
        )}

        {/* Desk */}
        <Px x={8} y={31} w={80} h={3} c="#8a5a3c" />
        <Px x={11} y={34} w={3} h={14} c="#6b452e" />
        <Px x={82} y={34} w={3} h={14} c="#6b452e" />

        {/* Plant */}
        <Px x={15} y={27} w={5} h={4} c="#b5654a" />
        <Px x={17} y={22} h={5} c={GREEN} />
        <Px x={15} y={23} w={2} h={2} c={GREEN} />
        <Px x={18} y={21} w={2} h={2} c={GREEN} />

        {/* Mug and steam */}
        <Px x={68} y={27} w={4} h={4} c="var(--accent)" />
        <Px x={72} y={28} h={2} c="var(--accent)" />
        <Px x={69 + odd} y={25} c="var(--muted)" />
        <Px x={70 - odd} y={23} c="var(--muted)" />

        {/* Cat, flicking its tail */}
        <Sprite map={CAT_SIT} x={76} y={22} />
        <Px x={83} y={t % 8 < 4 ? 27 : 29} w={2} c={CAT} />
        <Px x={84} y={t % 8 < 4 ? 25 : 28} h={2} c={CAT} />

        {/* Person, seen from behind: typing, frozen on the error, arms up when fixed */}
        {done ? (
          [36, 57].map((x) => (
            <g key={x}>
              <Px x={x} y={22 - odd} w={3} h={10 + odd} c={SHIRT} />
              <Px x={x} y={20 - odd} w={3} h={2} c={SKIN} />
            </g>
          ))
        ) : (
          <>
            <Px x={36} y={30 - (typing ? odd : 0)} w={3} h={2} c={SKIN} />
            <Px x={57} y={30 - (typing ? 1 - odd : 0)} w={3} h={2} c={SKIN} />
          </>
        )}
        <Px x={38} y={30} w={20} h={2} c={SHIRT} />
        <Px x={36} y={32} w={24} h={10} c={SHIRT} />
        <Sprite map={HEAD} x={43} y={21} />

        {/* Chair */}
        <Px x={39} y={35} w={18} h={9} c="#2b2e34" />
        <Px x={46} y={44} w={4} h={4} c="#3a3d44" />
      </svg>
      <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-muted">
        {pixelScene.caption}
        {!reduce && (
          <button
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Play animation" : "Pause animation"}
            className="rounded-md border border-line px-2.5 py-1 hover:text-ink"
          >
            {paused ? "play" : "pause"}
          </button>
        )}
      </figcaption>
    </figure>
  );
}
