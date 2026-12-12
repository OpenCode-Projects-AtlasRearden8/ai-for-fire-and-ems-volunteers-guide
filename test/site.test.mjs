import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { checkHtmlLinks, checkSiteContent, readText, ROOT } from "../scripts/check-docs.mjs";

test("the static site files exist", () => {
  for (const file of ["site/index.html", "site/quick-start.html", "site/printables.html", "site/styles.css"]) {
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

test("the quick start page is a real, linked page with the one rule", () => {
  const html = readText("site/quick-start.html");
  assert.match(html, /Start here in 20 minutes/);
  assert.match(html, /AI drafts\. You verify\. The official source decides\./);
  assert.match(html, /not medical advice/i);
  assert.match(html, /Asdale Dynamics, LLC/);
});

test("the home page links to all five guides and the printables page", () => {
  const html = readText("site/index.html");
  for (const guide of ["01-start-here", "02-training-and-drills", "03-grants-fundraising-recruitment", "04-verify-nfpa-and-state", "05-run-reports"]) {
    assert.ok(html.includes(`../docs/${guide}.md`), `missing link to ${guide}`);
  }
  assert.ok(html.includes("printables.html"));
  assert.match(html, /The five guides/);
});

test("the printables page links to all eight templates and the CSV", () => {
  const html = readText("site/printables.html");
  for (const template of ["training-log.md", "drill-plan.md", "study-plan.md", "fundraiser-checklist.md", "recruitment-tracker.md", "source-log.md", "run-report-checklist.md", "no-overclaim-drill-audit.md"]) {
    assert.ok(html.includes(`../templates/${template}`), `missing link to ${template}`);
  }
  assert.ok(html.includes("../templates/training-log.csv"));
  assert.match(html, /Eight working documents/);
});

test("the home page anchor links have matching section ids", () => {
  const html = readText("site/index.html");
  for (const id of ["start", "guides", "safety", "main"]) {
    assert.match(html, new RegExp(`id="${id}"`), `missing id ${id}`);
  }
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
