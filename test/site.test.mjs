import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { checkHtmlLinks, checkSiteContent, readText, ROOT } from "../scripts/check-docs.mjs";

test("the static site files exist", () => {
  for (const file of ["site/index.html", "site/printables.html", "site/styles.css"]) {
    assert.equal(existsSync(join(ROOT, file)), true, `missing ${file}`);
  }
});

test("every local HTML href and src resolves", () => {
  const result = checkHtmlLinks();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("the site has metadata, credit, styles, and the safety note", () => {
  const result = checkSiteContent();
  assert.equal(result.ok, true, result.problems.join("; "));
});

test("the home page links to all four guides and the printables page", () => {
  const html = readText("site/index.html");
  for (const guide of ["01-start-here", "02-training-and-drills", "03-grants-fundraising-recruitment", "04-verify-nfpa-and-state"]) {
    assert.ok(html.includes(`../docs/${guide}.md`), `missing link to ${guide}`);
  }
  assert.ok(html.includes("printables.html"));
});

test("the printables page links to all six templates and the CSV", () => {
  const html = readText("site/printables.html");
  for (const template of ["training-log.md", "drill-plan.md", "study-plan.md", "fundraiser-checklist.md", "recruitment-tracker.md", "source-log.md"]) {
    assert.ok(html.includes(`../templates/${template}`), `missing link to ${template}`);
  }
  assert.ok(html.includes("../templates/training-log.csv"));
});

test("the site does not load remote scripts or styles", () => {
  for (const file of ["site/index.html", "site/printables.html"]) {
    const html = readText(file);
    assert.doesNotMatch(html, /<script[^>]+src=["']https?:/i, `${file} should not load a remote script`);
    assert.doesNotMatch(html, /<link[^>]+href=["']https?:/i, `${file} should not load a remote stylesheet`);
  }
});

test("print styles exist for clean printable output", () => {
  const css = readText("site/styles.css");
  assert.match(css, /@media print/);
  assert.match(css, /prefers-reduced-motion/);
});
