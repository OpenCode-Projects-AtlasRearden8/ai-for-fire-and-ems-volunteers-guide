import test from "node:test";
import assert from "node:assert/strict";
import {
  checkCoverage,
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

test("all five guides have 3000+ words and the set exceeds 15000 words", () => {
  const result = checkDocs();
  assert.equal(result.ok, true, result.problems.join("; "));
  const counts = docWordCounts();
  assert.ok(counts.length >= 5, `expected five guides, found ${counts.length}`);
  assert.ok(counts.filter((item) => item.words >= 3000).length >= 5);
  assert.ok(counts.reduce((sum, item) => sum + item.words, 0) >= 15000);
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
  for (const file of ["docs/01-start-here.md", "docs/02-training-and-drills.md", "docs/03-grants-fundraising-recruitment.md", "docs/04-verify-nfpa-and-state.md", "docs/05-run-reports.md"]) {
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

test("README names all five guides", () => {
  const text = readText("README.md");
  for (const name of ["01-start-here", "02-training-and-drills", "03-grants-fundraising-recruitment", "04-verify-nfpa-and-state", "05-run-reports"]) {
    assert.ok(text.includes(name), `README should mention ${name}`);
  }
});

test("goal coverage includes run reports and no-overclaim support", () => {
  const result = checkCoverage();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("the run report guide keeps the privacy and medical boundaries explicit", () => {
  const text = readText("docs/05-run-reports.md");
  assert.match(text, /de-identif/i);
  assert.match(text, /No patient information/i);
  assert.match(text, /not medical advice/i);
  assert.match(text, /official system/i);
  assert.match(text, /Do not paste the AI draft directly into the final record/i);
});
