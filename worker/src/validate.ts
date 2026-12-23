// Input cleaning for the assistant Worker. Pure functions so scripts/check-worker.ts can test them.
export const MAX_LEN = 300;

// Returns the cleaned question, or null when it is empty or too long.
// URLs, HTML and email addresses are removed so tickets never carry links or visitor contact details.
export function cleanQuestion(raw: unknown): string | null {
  if (typeof raw !== "string" || raw.length > MAX_LEN) return null;
  const q = raw
    .replace(/<[^>]*>/g, " ")
    .replace(/\b(?:https?:\/\/|www\.)\S+/gi, " ")
    .replace(/\S+@\S+/g, " ")
    .replace(/\b[a-z0-9.-]+\.(?:com|org|io|co|dev|app|xyz|ru|info)\b\S*/gi, " ")
    .replace(/[\u0000-\u001f\u007f<>]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return q ? q : null;
}

// Name is optional and self-declared; it gets the same cleaning as the question.
export const cleanName = (raw: unknown): string | null =>
  typeof raw === "string" && raw.length <= 60 ? cleanQuestion(raw) : null;

// "Portfolio visitors: 41" -> "Portfolio visitors: 42". Null when the title has no number at the end.
export function nextVisitorTitle(title: unknown): string | null {
  const hit = typeof title === "string" && /^(.*?)(\d+)\s*$/.exec(title);
  return hit ? `${hit[1]}${Number(hit[2]) + 1}` : null;
}

// Section is optional; only a plain id like "work" or "experience" is kept.
export function cleanSection(raw: unknown): string | undefined {
  return typeof raw === "string" && /^[a-z-]{1,30}$/.test(raw) ? raw : undefined;
}

// Same question with different case or punctuation counts as a duplicate.
export const normalize = (q: string) => q.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
