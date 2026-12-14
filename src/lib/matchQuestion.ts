import type { QA } from "../data/content";

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Best-scoring entry by keyword hits; keywords match at a word start ("relocat" hits "relocation",
// "ai" does not hit "email"). Returns null when nothing matches.
export function matchQuestion(input: string, qa: QA[]): QA | null {
  const text = input.toLowerCase();
  let best: QA | null = null;
  let bestScore = 0;
  for (const item of qa) {
    const score = item.keywords.filter((k) => new RegExp(`(^|[^a-z0-9])${esc(k.toLowerCase())}`).test(text)).length;
    if (score > bestScore) {
      best = item;
      bestScore = score;
    }
  }
  return best;
}
