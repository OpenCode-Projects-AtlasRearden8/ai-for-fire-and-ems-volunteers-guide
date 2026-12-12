import test from "node:test";
import assert from "node:assert/strict";
import {
  checkDocs,
  checkIdeaGate,
  checkLicense,
  checkMarkdownLinks,
  checkNoSecrets,
  checkNoStubs,
  checkReadme,
  checkTemplates,
  docWordCounts,
  readText
} from "../scripts/check-docs.mjs";

test("idea gate has all required labels and a BUILD verdict", () => {
  const result = checkIdeaGate();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("README has usage commands, a credit, and the education boundary", () => {
  const result = checkReadme();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("LICENSE carries the exact 2026 Asdale Dynamics copyright line", () => {
  const result = checkLicense();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("at least three guides have 3000+ words and the set exceeds 9000 words", () => {
  const result = checkDocs();
  assert.equal(result.ok, true, result.problems.join("; "));
  const counts = docWordCounts();
  assert.ok(counts.length >= 4, `expected four guides, found ${counts.length}`);
  assert.ok(counts.filter((item) => item.words >= 3000).length >= 3);
  assert.ok(counts.reduce((sum, item) => sum + item.words, 0) >= 9000);
});

test("every relative Markdown link resolves to a real file", () => {
  const result = checkMarkdownLinks();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("the printable pack includes every promised template", () => {
  const result = checkTemplates();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("no stub markers remain in docs, code, or site content", () => {
  const result = checkNoStubs();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("no secret-shaped strings are present", () => {
  const result = checkNoSecrets();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("each guide includes a next-step or return link", () => {
  for (const file of ["docs/01-start-here.md", "docs/02-training-and-drills.md", "docs/03-grants-fundraising-recruitment.md", "docs/04-verify-nfpa-and-state.md"]) {
    const text = readText(file);
    assert.match(text, /\[[^\]]+\]\([^)]+\.md\)/, `${file} should link to another guide or template`);
  }
});

test("the safety chapter states the education-only boundary", () => {
  const text = readText("docs/04-verify-nfpa-and-state.md");
  assert.match(text, /education only/i);
  assert.match(text, /not medical advice/i);
  assert.match(text, /No patient data, ever/i);
});

test("README names all four guides", () => {
  const text = readText("README.md");
  for (const name of ["01-start-here", "02-training-and-drills", "03-grants-fundraising-recruitment", "04-verify-nfpa-and-state"]) {
    assert.ok(text.includes(name), `README should mention ${name}`);
  }
});
