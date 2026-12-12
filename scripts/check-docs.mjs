import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const SKIP_DIRS = new Set([".git", "node_modules", ".cache"]);

export function readText(relPath) {
  return readFileSync(join(ROOT, relPath), "utf8");
}

export function walk(dir = ROOT, out = []) {
  for (const entry of readdirSync(dir)) {
    if (SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

export function relFiles() {
  return walk().map((full) => relative(ROOT, full).split("\\").join("/"));
}

export function countWords(text) {
  const stripped = text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_|~]/g, " ")
    .split(/\s+/)
    .filter((word) => /[A-Za-z0-9]/.test(word));
  return stripped.length;
}

export function docWordCounts() {
  return relFiles()
    .filter((file) => /^docs\/.*\.md$/.test(file))
    .map((file) => ({ file, words: countWords(readText(file)) }))
    .sort((a, b) => a.file.localeCompare(b.file));
}

export function checkIdeaGate() {
  const text = readText("idea.md");
  const lines = text.split(/\r?\n/);
  const labels = ["Problem:", "Who:", "Today:", "Alternatives:", "Why this wins:"];
  const problems = [];
  for (const label of labels) {
    const line = lines.find((item) => item.startsWith(label));
    if (!line) problems.push(`missing line starting with ${label}`);
    else if (line.slice(label.length).trim().length < 20) problems.push(`${label} line is too short`);
  }
  const verdictLines = lines.filter((line) => line.startsWith("VERDICT:"));
  if (verdictLines.length !== 1) problems.push("expected exactly one VERDICT line");
  else if (verdictLines[0].trim() !== "VERDICT: BUILD") problems.push("verdict must be VERDICT: BUILD");
  return { ok: problems.length === 0, problems };
}

export function checkReadme() {
  const text = readText("README.md");
  const problems = [];
  if (!/^## Usage\s*$/m.test(text)) problems.push("missing ## Usage section");
  if (!/```bash[\s\S]*?npm test[\s\S]*?```/.test(text)) problems.push("Usage must include a bash block with npm test");
  if (!text.includes("Asdale Dynamics, LLC")) problems.push("missing Asdale Dynamics, LLC credit");
  if (!/not medical advice|education only/i.test(text)) problems.push("missing education-only or not-medical-advice statement");
  return { ok: problems.length === 0, problems };
}

export function checkLicense() {
  const text = readText("LICENSE");
  const problems = [];
  if (!text.includes("MIT License")) problems.push("missing MIT License heading");
  if (!text.includes("Copyright (c) 2026 Asdale Dynamics, LLC")) problems.push("copyright line is not exact");
  if (!/Permission is hereby granted/i.test(text)) problems.push("missing MIT permission text");
  return { ok: problems.length === 0, problems };
}

export function checkDocs() {
  const counts = docWordCounts();
  const problems = [];
  if (counts.length < 5) problems.push(`expected at least 5 docs, found ${counts.length}`);
  const large = counts.filter((item) => item.words >= 3000);
  if (large.length < 5) problems.push(`expected at least 5 docs with 3000+ words, found ${large.length}`);
  const total = counts.reduce((sum, item) => sum + item.words, 0);
  if (total < 15000) problems.push(`expected at least 15000 total doc words, found ${total}`);
  for (const item of counts) {
    const text = readText(item.file);
    if (!/^#\s+\S+/m.test(text)) problems.push(`${item.file} has no top-level heading`);
  }
  return { ok: problems.length === 0, problems, counts, total };
}

export function checkCoverage() {
  const problems = [];
  const runReports = "docs/05-run-reports.md";
  const audit = "templates/no-overclaim-drill-audit.md";
  const runChecklist = "templates/run-report-checklist.md";
  for (const file of [runReports, audit, runChecklist]) {
    if (!existsSync(join(ROOT, file))) problems.push(`missing ${file}`);
  }
  if (existsSync(join(ROOT, runReports))) {
    const text = readText(runReports);
    if (!/de-identif/i.test(text)) problems.push(`${runReports} must cover de-identification`);
    if (!/education only/i.test(text)) problems.push(`${runReports} must state the education-only boundary`);
    if (!/official system/i.test(text)) problems.push(`${runReports} must point to the official reporting system`);
    if (!/not medical advice/i.test(text)) problems.push(`${runReports} must state that it is not medical advice`);
  }
  if (existsSync(join(ROOT, audit))) {
    const text = readText(audit);
    if (!/certification/i.test(text)) problems.push(`${audit} must address certification claims`);
    if (!/plain replacement/i.test(text)) problems.push(`${audit} must include plain-language replacements`);
  }
  if (existsSync(join(ROOT, runChecklist))) {
    const text = readText(runChecklist);
    if (!/De-identification check/i.test(text)) problems.push(`${runChecklist} must include a de-identification check`);
    if (!/official system/i.test(text)) problems.push(`${runChecklist} must reference the official system`);
  }
  const readme = readText("README.md");
  if (!/run report/i.test(readme)) problems.push("README must mention run reports");
  if (!/no-overclaim/i.test(readme)) problems.push("README must mention the no-overclaim audit");
  return { ok: problems.length === 0, problems };
}

export function checkMarkdownLinks() {
  const problems = [];
  const files = relFiles().filter((file) => /\.md$/i.test(file));
  for (const file of files) {
    const text = readText(file);
    const regex = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
    let match;
    while ((match = regex.exec(text)) !== null) {
      const target = match[1].replace(/^<|>$/g, "");
      if (/^(https?:|mailto:|tel:|data:|#)/i.test(target)) continue;
      if (!target) {
        problems.push(`${file}: empty link target`);
        continue;
      }
      const clean = target.split("#")[0].split("?")[0];
      if (!clean) continue;
      const resolved = resolve(ROOT, dirname(file), clean);
      if (!existsSync(resolved)) problems.push(`${file}: broken link -> ${target}`);
    }
  }
  return { ok: problems.length === 0, problems };
}

export function checkHtmlLinks() {
  const problems = [];
  const files = relFiles().filter((file) => /^site\/.*\.html$/i.test(file));
  if (files.length < 3) problems.push(`expected at least 3 HTML pages, found ${files.length}`);
  for (const file of files) {
    const text = readText(file);
    const regex = /(?:href|src)\s*=\s*["']([^"']+)["']/gi;
    let match;
    while ((match = regex.exec(text)) !== null) {
      const target = match[1].trim();
      if (/^(https?:|mailto:|tel:|data:|javascript:|#)/i.test(target)) continue;
      const clean = target.split("#")[0].split("?")[0];
      if (!clean) continue;
      const resolved = resolve(ROOT, dirname(file), clean);
      if (!existsSync(resolved)) problems.push(`${file}: broken local link -> ${target}`);
    }
  }
  return { ok: problems.length === 0, problems };
}

export function checkTemplates() {
  const required = [
    "templates/training-log.md",
    "templates/training-log.csv",
    "templates/drill-plan.md",
    "templates/study-plan.md",
    "templates/fundraiser-checklist.md",
    "templates/recruitment-tracker.md",
    "templates/source-log.md",
    "templates/run-report-checklist.md",
    "templates/no-overclaim-drill-audit.md"
  ];
  const problems = required.filter((file) => !existsSync(join(ROOT, file))).map((file) => `missing ${file}`);
  if (existsSync(join(ROOT, "templates/training-log.csv"))) {
    const csv = readText("templates/training-log.csv").trim().split(/\r?\n/);
    if (csv[0] !== "date,member,topic,hours,format,instructor_or_lead,proof,notes") {
      problems.push("training-log.csv header does not match the documented columns");
    }
    if (csv.length < 4) problems.push("training-log.csv should include a header and at least three rows");
  }
  return { ok: problems.length === 0, problems };
}

export function checkNoStubs() {
  const problems = [];
  const markers = [
    new RegExp("\\b" + "TO" + "DO" + "\\b", "i"),
    new RegExp("\\b" + "T" + "BD" + "\\b", "i"),
    new RegExp("\\b" + "FIX" + "ME" + "\\b", "i"),
    new RegExp("lorem" + " " + "ipsum", "i"),
    new RegExp("PLACE" + "HOLDER_", "i"),
    new RegExp("<" + "in" + "sert\\b", "i"),
    new RegExp("\\[" + "in" + "sert\\b", "i")
  ];
  const files = relFiles().filter((file) => /\.(md|html|css|mjs|json|csv|txt)$/i.test(file));
  for (const file of files) {
    const text = readText(file);
    for (const marker of markers) {
      if (marker.test(text)) problems.push(`${file}: contains stub marker ${marker}`);
    }
  }
  return { ok: problems.length === 0, problems };
}

export function checkNoSecrets() {
  const problems = [];
  const patterns = [
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
    /\bsk-[A-Za-z0-9]{20,}\b/,
    /\bghp_[A-Za-z0-9]{30,}\b/,
    /\bAKIA[0-9A-Z]{16}\b/,
    /\bAIza[0-9A-Za-z_-]{35}\b/,
    /api[_-]?key\s*[:=]\s*["'][^"']{12,}["']/i
  ];
  const files = relFiles().filter((file) => /\.(md|html|css|mjs|json|csv|txt|yml|yaml)$/i.test(file));
  for (const file of files) {
    const text = readText(file);
    for (const pattern of patterns) {
      if (pattern.test(text)) problems.push(`${file}: possible secret matched ${pattern}`);
    }
  }
  return { ok: problems.length === 0, problems };
}

export function checkSiteContent() {
  const index = readText("site/index.html");
  const printables = readText("site/printables.html");
  const problems = [];
  for (const [name, text] of [["site/index.html", index], ["site/printables.html", printables]]) {
    if (!/<html lang="en">/.test(text)) problems.push(`${name}: missing lang="en"`);
    if (!/name="viewport"/.test(text)) problems.push(`${name}: missing viewport meta`);
    if (!/Asdale Dynamics, LLC/.test(text)) problems.push(`${name}: missing Asdale Dynamics, LLC credit`);
    if (!/not medical advice/i.test(text)) problems.push(`${name}: missing not-medical-advice note`);
    if (!/styles\.css/.test(text)) problems.push(`${name}: missing stylesheet link`);
  }
  if (!existsSync(join(ROOT, "site/styles.css"))) problems.push("missing site/styles.css");
  return { ok: problems.length === 0, problems };
}

export function checks() {
  return [
    ["idea gate", checkIdeaGate()],
    ["README", checkReadme()],
    ["LICENSE", checkLicense()],
    ["docs", checkDocs()],
    ["goal coverage", checkCoverage()],
    ["markdown links", checkMarkdownLinks()],
    ["HTML links", checkHtmlLinks()],
    ["templates", checkTemplates()],
    ["stub scan", checkNoStubs()],
    ["secret scan", checkNoSecrets()],
    ["site content", checkSiteContent()]
  ];
}

const isDirectRun = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isDirectRun) {
  let failed = 0;
  for (const [name, result] of checks()) {
    if (result.ok) {
      const detail = result.total ? ` (${result.total} total words; ${result.counts.filter((c) => c.words >= 3000).length} docs at 3000+)` : "";
      console.log(`PASS  ${name}${detail}`);
    } else {
      failed += 1;
      console.log(`FAIL  ${name}`);
      for (const problem of result.problems) console.log(`      - ${problem}`);
    }
  }
  if (failed) {
    console.log(`\n${failed} check group(s) failed.`);
    process.exitCode = 1;
  } else {
    console.log("\nAll checks passed.");
  }
}
