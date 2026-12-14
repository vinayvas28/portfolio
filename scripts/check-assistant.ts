// Self-check for the scripted assistant matcher. Run: npm run check:assistant
import assert from "node:assert/strict";

(globalThis as any).__BUILD_ID__ = "test"; // normally injected by Vite
const { assistant } = await import("../src/data/content.ts");
const { matchQuestion } = await import("../src/lib/matchQuestion.ts");

const ask = (s: string) => matchQuestion(s, assistant.qa)?.q ?? null;

assert.equal(ask("What did you do in production support?"), "What did you do in production support?");
assert.equal(ask("Are you open to relocation?"), "Are you open to relocation?");
assert.equal(ask("how do you use AI"), "How do you use AI?");
assert.equal(ask("what's your email"), "How can I contact you?"); // "ai" must not match inside "email"
assert.equal(ask("Tell me about your degree"), "What's your education?");
assert.equal(ask("what is your favourite food"), null);
for (const item of assistant.qa) assert.equal(ask(item.q), item.q, `own question should match itself: ${item.q}`);

console.log("assistant matcher: all checks passed");
