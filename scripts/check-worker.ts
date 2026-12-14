// Self-check for the Worker's input validation. Run: npm run check:worker
import assert from "node:assert/strict";
import { cleanQuestion, cleanSection, normalize } from "../worker/src/validate.ts";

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

console.log("worker validation: all checks passed");
