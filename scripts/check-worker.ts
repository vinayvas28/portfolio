// Self-check for the Worker's input validation. Run: npm run check:worker
import assert from "node:assert/strict";
import { cleanName, cleanQuestion, cleanSection, nextVisitorTitle, normalize } from "../worker/src/validate.ts";

assert.equal(cleanQuestion("  Do you know Kubernetes?  "), "Do you know Kubernetes?");
assert.equal(cleanQuestion(""), null);
assert.equal(cleanQuestion("   "), null);
assert.equal(cleanQuestion(42), null);
assert.equal(cleanQuestion(undefined), null);
assert.equal(cleanQuestion("a".repeat(300)), "a".repeat(300));
assert.equal(cleanQuestion("a".repeat(301)), null);
assert.equal(cleanQuestion("<b>Salary</b> <script>alert(1)</script>?"), "Salary alert(1) ?");
assert.equal(cleanQuestion("see https://evil.example/x and www.spam.com now"), "see and now");
assert.equal(cleanQuestion("visit evil.com/path please"), "visit please");
assert.equal(cleanQuestion("mail me at jane@corp.com"), "mail me at");
assert.equal(cleanQuestion("Do you know ASP.NET and Node.js?"), "Do you know ASP.NET and Node.js?");
assert.equal(cleanQuestion("<a href='x'></a> https://x.io"), null); // nothing left after stripping
assert.equal(cleanSection("work"), "work");
assert.equal(cleanSection("<script>"), undefined);
assert.equal(cleanSection(7), undefined);
assert.equal(normalize("Do you know SQL?"), normalize("do you know sql"));
assert.equal(cleanName(" Priya <b>S</b> "), "Priya S");
assert.equal(cleanName("jane@corp.com"), null);
assert.equal(cleanName("a".repeat(61)), null);
assert.equal(cleanName(undefined), null);
assert.equal(nextVisitorTitle("Portfolio visitors: 0"), "Portfolio visitors: 1");
assert.equal(nextVisitorTitle("Portfolio visitors: 99"), "Portfolio visitors: 100");
assert.equal(nextVisitorTitle("Portfolio visitors"), null);
assert.equal(nextVisitorTitle(undefined), null);

// The whole Worker, with Jira and KV faked.
const { default: worker } = await import("../worker/src/index.ts");
const kv = new Map<string, string>();
const origin = "https://site.test";
const env = {
  ALLOWED_ORIGIN: origin,
  KV: { get: async (k: string) => kv.get(k) ?? null, put: async (k: string, v: string) => void kv.set(k, v) },
  JIRA_BASE_URL: "https://jira.test/",
  JIRA_EMAIL: "e",
  JIRA_API_TOKEN: "t",
  JIRA_PROJECT_KEY: "PORT",
  VISITOR_ISSUE: "PORT-0",
};
let title = "Portfolio visitors: 0";
let created = "";
globalThis.fetch = (async (_url: string, init: RequestInit) => {
  if (init.method === "GET") return Response.json({ fields: { summary: title } });
  if (init.method === "PUT") title = JSON.parse(init.body as string).fields.summary;
  else created = init.body as string;
  return new Response(null, { status: 204 });
}) as typeof fetch;
const post = async (path: string, body?: unknown, from = origin) =>
  (await worker.fetch(new Request(`https://w.test${path}`, { method: "POST", headers: { Origin: from }, body: JSON.stringify(body) }), env)).status;

assert.equal(await post("/visit", undefined, "https://evil.test"), 403);
for (let i = 0; i < 10; i++) assert.equal(await post("/visit"), 200);
assert.equal(await post("/visit"), 429);
assert.equal(title, "Portfolio visitors: 10");
assert.equal(await post("/", { question: "Know Go?", name: "Priya" }), 201); // visits don't use up the question limit
assert.ok(created.includes("Name: Priya"));
assert.equal(await post("/", { question: "Know Rust?" }), 201);
assert.ok(created.includes("Name: not given"));

console.log("worker validation: all checks passed");
