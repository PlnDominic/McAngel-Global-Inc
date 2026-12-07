import test from "node:test";
import assert from "node:assert/strict";
import { validateQuote } from "../lib/quote.js";

const good = { type: "Air cargo", name: "A", email: "a@b.co", destination: "Accra", details: "2 boxes" };

test("accepts a valid request and trims it", () => {
  const { data, errors } = validateQuote({ ...good, name: "  A  ", company: " Co " });
  assert.deepEqual(errors, {});
  assert.equal(data.name, "A");
  assert.equal(data.company, "Co");
});
test("rejects missing, malformed, oversized and non-string values", () => {
  assert.deepEqual(Object.keys(validateQuote({}).errors), ["type", "name", "email", "destination", "details"]);
  assert.ok(validateQuote({ ...good, email: "nope" }).errors.email);
  assert.ok(validateQuote({ ...good, details: "x".repeat(2001) }).errors.details);
  assert.ok(validateQuote({ ...good, company: "x".repeat(101) }).errors.company);
  assert.ok(validateQuote({ ...good, name: { a: 1 } }).errors.name);
});
test("only accepts the listed enquiry types", () => {
  assert.ok(validateQuote({ ...good, type: "Sea freight" }).errors.type);
  assert.ok(validateQuote({ ...good, type: ["Air cargo"] }).errors.type);
});
