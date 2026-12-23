// Cloudflare Worker: turns an unanswered portfolio-assistant question into a Jira task in PORT,
// and counts new visitors (POST /visit) in the title of one Jira ticket.
import { cleanName, cleanQuestion, cleanSection, nextVisitorTitle, normalize } from "./validate.ts";

interface Env {
  ALLOWED_ORIGIN: string;
  KV: KVNamespace;
  JIRA_BASE_URL: string;
  JIRA_EMAIL: string;
  JIRA_API_TOKEN: string;
  JIRA_PROJECT_KEY: string;
  VISITOR_ISSUE: string;
}

type KVNamespace = {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expiration?: number }): Promise<void>;
};

const PER_HOUR = 3;
const VISITS_PER_HOUR = 10;

const sha256 = async (s: string) =>
  [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");

// The IP is only hashed, never stored or sent to Jira.
async function rateLimited(req: Request, env: Env, prefix: string, max: number): Promise<boolean> {
  const key = `${prefix}:${await sha256(req.headers.get("CF-Connecting-IP") ?? "unknown")}`;
  const now = Math.floor(Date.now() / 1000);
  const rl = JSON.parse((await env.KV.get(key)) ?? "null") as { n: number; until: number } | null;
  const win = rl && rl.until > now ? rl : { n: 0, until: now + 3600 };
  if (win.n >= max) return true;
  // shortcut: KV is eventually consistent, so a burst can slip a few extra past the limit; use a Durable Object if abused.
  await env.KV.put(key, JSON.stringify({ n: win.n + 1, until: win.until }), { expiration: win.until + 60 });
  return false;
}

const jira = (env: Env, path: string, method: string, body?: unknown) =>
  fetch(`${env.JIRA_BASE_URL.replace(/\/$/, "")}/rest/api/3/issue${path}`, {
    method,
    headers: {
      Authorization: `Basic ${btoa(`${env.JIRA_EMAIL}:${env.JIRA_API_TOKEN}`)}`,
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

// shortcut: read then write, so two visitors in the same second can count as one; use a Durable Object if traffic grows.
async function countVisitor(env: Env): Promise<boolean> {
  const path = `/${env.VISITOR_ISSUE}`;
  const res = await jira(env, `${path}?fields=summary`, "GET");
  if (!res.ok) {
    console.log("jira error", res.status, await res.text());
    return false;
  }
  const summary = nextVisitorTitle(((await res.json()) as { fields?: { summary?: unknown } }).fields?.summary);
  if (!summary) {
    console.log("visitor ticket title has no number at the end");
    return false;
  }
  const put = await jira(env, path, "PUT", { fields: { summary } });
  if (!put.ok) console.log("jira error", put.status, await put.text());
  return put.ok;
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const cors = {
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    };
    const reply = (status: number, result: string) =>
      new Response(JSON.stringify({ result }), { status, headers: { ...cors, "Content-Type": "application/json" } });

    if (req.headers.get("Origin") !== env.ALLOWED_ORIGIN) return reply(403, "forbidden");
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method !== "POST") return reply(405, "method not allowed");

    if (new URL(req.url).pathname === "/visit") {
      if (await rateLimited(req, env, "visit", VISITS_PER_HOUR)) return reply(429, "rate limited");
      return (await countVisitor(env)) ? reply(200, "counted") : reply(502, "jira error");
    }

    let body: { question?: unknown; name?: unknown; section?: unknown };
    try {
      body = await req.json();
    } catch {
      return reply(400, "invalid json");
    }
    const question = cleanQuestion(body.question);
    if (!question) return reply(400, "invalid question");
    const name = cleanName(body.name);
    const section = cleanSection(body.section);

    const dupKey = `q:${await sha256(normalize(question))}`;
    if (await env.KV.get(dupKey)) return reply(200, "duplicate");

    if (await rateLimited(req, env, "ip", PER_HOUR)) return reply(429, "rate limited");

    const date = new Date().toISOString().slice(0, 10);
    const lines = [`Question: ${question}`, `Name: ${name ?? "not given"}`, `Date: ${date}`, `Section: ${section ?? "not given"}`];
    const res = await jira(env, "", "POST", {
      fields: {
        project: { key: env.JIRA_PROJECT_KEY },
        issuetype: { name: "Task" },
        labels: ["portfolio-assistant"],
        summary: `Unanswered: ${question}`.slice(0, 250),
        description: {
          type: "doc",
          version: 1,
          content: lines.map((text) => ({ type: "paragraph", content: [{ type: "text", text }] })),
        },
      },
    });
    if (!res.ok) {
      console.log("jira error", res.status, await res.text());
      return reply(502, "jira error");
    }
    await env.KV.put(dupKey, date);
    return reply(201, "created");
  },
};
