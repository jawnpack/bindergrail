#!/usr/bin/env node
// Binder Grail copy checker: the mechanical house rules for words, in one place.
//
// Usage (from /Users/jonathanpaek/bindergrail.com/bindergrail.com):
//   node scripts/check-copy.mjs <file.mdx|.tsx|.md|.txt> [more files]
//   node scripts/check-copy.mjs --json <file>        machine-readable output
//   node scripts/check-copy.mjs <file> --ack return,very   hide WARNs a reviewer already cleared (never hides FAIL)
//
// Code files (.tsx/.ts): comments ignored, line numbers are true file lines, dashes and
// dash entities are scanned in the whole source, JSX text split by {" "} or <span> is covered.
//
// Checks (exit 1 if any FAIL, 0 otherwise; WARN never fails):
//   FAIL  em dash or en dash; " - " or " -- " used as a dash
//   FAIL  "Pokemon" without the accent in prose (URLs, code, slugs, imports ignored)
//   FAIL  purchase directives (buy, buys, buying, grab, pick up, must-have, top picks, best ... to buy/hold)
//   FAIL  perishable time words in MDX articles (currently, this week, just announced, right now, recently)
//   FAIL  MDX only: pipe tables, H1 in body, compile error, missing/overlong frontmatter fields,
//         title not 50-60 chars, description not 140-160 chars, internal /blog/ links to missing slugs
//   WARN  money-advice drift (invest, returns, profit, when to sell/hold), filler words, word count outside 900-1500
//   INFO  word count, headings, list of every number (for the data appendix)
//
// For .mdx files it compiles with the repo's @mdx-js/mdx (no remark-gfm, like the site).

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, extname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const asJson = args.includes("--json");
const ackIdx = args.indexOf("--ack");
const acked = new Set((ackIdx >= 0 ? (args[ackIdx + 1] ?? "") : "").toLowerCase().split(",").filter(Boolean));
const files = args.filter((a, i) => !a.startsWith("--") && !(ackIdx >= 0 && i === ackIdx + 1));
if (!files.length) {
  console.error("Usage: node scripts/check-copy.mjs <file> [more files]");
  process.exit(2);
}

const blogDir = join(root, "apps/web/content/blog");
const publishedSlugs = existsSync(blogDir)
  ? new Set(readdirSync(blogDir).filter((f) => f.endsWith(".mdx")).map((f) => f.replace(/\.mdx$/, "")))
  : new Set();

function parseFrontmatter(raw) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { data: {}, body: raw };
  const data = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return { data, body: raw.slice(m[0].length) };
}

// Prose only: drop code blocks, inline code, link/image URLs, import lines, JSX attribute values, bare URLs.
function proseOf(text) {
  return text
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`\n]*`/g, " ")
    .replace(/\]\([^)]*\)/g, "]")
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/^\s*import .*$/gm, " ")
    .replace(/\b(href|src|id|className|slug|canonical|image)=("[^"]*"|\{[^}]*\})/g, " ");
}

// Replace comments with spaces (newlines kept) so line numbers stay true file lines.
function blankComments(code) {
  const blank = (m) => m.replace(/[^\n]/g, " ");
  return code
    .replace(/\/\*[\s\S]*?\*\//g, blank)
    .replace(/(^|[^:"'`\\])\/\/.*$/gm, (m, pre) => pre + blank(m.slice(pre.length)))
    .replace(/^\s*import .*$/gm, blank);
}

// JSX text chunks are not code if they contain statement or operator syntax
// (arrow bodies, `return (`, comparisons). This is what produced the old
// "return" false positives.
const looksLikeCode = (raw) => {
  const t = raw.replace(/&#?\w+;/g, " "); // entities contain ; but are text
  return /[;{}]|=>|&&|\|\||===|!==|\breturn\s*[(<]|^\s*(const|let|var|return|function)\b/.test(t);
};

// For code files: keep only text a reader can see (string literals with a space or capital,
// and JSX text between tags, including multi-line text and text split by {" "} or <span>),
// as pieces with their true file line, so identifiers like `return` never match.
function visiblePieces(code) {
  const src = blankComments(code);
  const out = [];
  const push = (t, index) => out.push({ text: t, line: lineOf(src, index) });
  for (const m of src.matchAll(/"([^"\n]{2,})"|'([^'\n]{2,})'|`([^`]{2,})`/g)) {
    const t = m[1] ?? m[2] ?? m[3];
    const looksLikeClasses = /^[a-z0-9:\[\]\/.\-_()%#!]+( [a-z0-9:\[\]\/.\-_()%#!]+)*$/.test(t) && /[-:]/.test(t);
    if (!looksLikeClasses && (/\s/.test(t) || /^[A-Z]/.test(t))) push(t, m.index + 1); // skip bare tokens such as "flex" or "use client"
  }
  for (const m of src.matchAll(/(?<![=\-])[>}]([^<>{}]*[^<>{}\s][^<>{}]*)[<{]/g)) {
    if (!looksLikeCode(m[1])) push(m[1].trim(), m.index + 1 + (m[1].length - m[1].trimStart().length));
  }
  return out;
}

function lineOf(text, index) {
  return text.slice(0, index).split("\n").length;
}

function scan(text, regex, label, level, out, flags = "g") {
  const re = new RegExp(regex, flags);
  let m;
  while ((m = re.exec(text))) {
    out.push({ level, rule: label, line: lineOf(text, m.index), text: m[0].trim().slice(0, 60) });
    if (m[0].length === 0) re.lastIndex++;
  }
}

async function compileMdx(body) {
  try {
    const req = createRequire(join(root, "apps/web/package.json"));
    const entry = req.resolve("@mdx-js/mdx");
    const { compile } = await import(pathToFileURL(entry).href);
    await compile(body);
    return null;
  } catch (e) {
    return String(e.message || e).split("\n")[0];
  }
}

async function checkFile(file) {
  const path = resolve(file);
  const raw = readFileSync(path, "utf8");
  const ext = extname(path);
  const isMdx = ext === ".mdx";
  const { data, body } = isMdx ? parseFrontmatter(raw) : { data: {}, body: raw };
  const results = [];
  const offsetLines = isMdx ? raw.slice(0, raw.length - body.length).split("\n").length - 1 : 0;

  // Prose to scan. For code files, scan visible pieces (each with its true line);
  // dashes are scanned on the whole comment-blanked source because any em or en
  // dash in code is either visible text or a mistake.
  const isCode = !isMdx && [".tsx", ".ts", ".jsx", ".js"].includes(ext);
  const pieces = isCode ? visiblePieces(raw) : [{ text: isMdx ? proseOf(raw) : raw.replace(/https?:\/\/\S+/g, " "), line: 1 }];
  const prose = pieces.map((p) => p.text).join("\n");
  const scanPieces = (regex, label, level, flags = "g") => {
    for (const p of pieces) {
      const found = [];
      scan(p.text, regex, label, level, found, flags);
      for (const f of found) results.push({ ...f, line: f.line + p.line - 1 });
    }
  };

  if (isCode) {
    scan(blankComments(raw), "[—–]|&mdash;|&ndash;|&#821[12];|&#x201[34];", "no em or en dash", "FAIL", results);
    scanPieces("\\p{L}{2,}[ \\t]--?[ \\t]\\p{L}{2,}(?![.(\\w])", "no spaced hyphen dash", "FAIL", "gu");
    scanPieces("Pok&(?:e|#)", "write Pokémon with a literal é, not an entity", "FAIL");
  } else {
    scan(prose, "[—–]|&mdash;|&ndash;", "no em or en dash", "FAIL", results);
    scan(prose, "\\S[ \\t]--?[ \\t]\\S", "no spaced hyphen dash", "FAIL", results);
  }
  scanPieces("\\bPokemon\\b", "Pokémon needs the accent", "FAIL");
  scanPieces("\\bpokemon\\b", "Pokémon needs the accent (lowercase)", "FAIL");
  scanPieces(
    "\\b(buy|buys|buying)\\b|\\bgrab\\b|\\bpick up\\b|\\bmust-have\\b|\\btop picks?\\b|\\bbest [a-z ]{1,30} to (buy|hold)\\b|\\bget yours\\b|\\badd to cart\\b",
    "no purchase directives",
    "FAIL",
    "gi",
  );
  if (isMdx) {
    scanPieces("\\b(currently|this week|just announced|right now|recently)\\b", "no perishable time words", "FAIL", "gi");
  }
  scanPieces("\\binvest(ing|ment|ments|or|ors)?\\b|\\bwhen to (sell|hold)\\b|\\bprofits?\\b|\\breturns?\\b", "money-advice drift (judge in context)", "WARN", "gi");
  scanPieces("\\b(simply|really|very|easily|seamless|unlock|elevate|journey|game-changer|revolutionary)\\b", "filler word", "WARN", "gi");

  if (isMdx) {
    for (const r of results) r.line += offsetLines;
    const bodyResults = [];
    scan(body, "^\\s*\\|.*\\|\\s*$", "pipe table will not render (no remark-gfm)", "FAIL", bodyResults, "gm");
    scan(body, "^# [^\\n]+", "no H1 in the body (page renders the title)", "FAIL", bodyResults, "gm");
    for (const r of bodyResults) r.line += offsetLines;
    results.push(...bodyResults);

    for (const key of ["title", "date", "description", "tag", "canonical"]) {
      if (!data[key]) results.push({ level: "FAIL", rule: `frontmatter missing ${key}`, line: 1, text: "" });
    }
    const t = (data.title ?? "").length;
    const d = (data.description ?? "").length;
    if (t && (t < 50 || t > 60)) results.push({ level: "FAIL", rule: `title is ${t} chars (want 50 to 60)`, line: 2, text: data.title });
    if (d && (d < 140 || d > 160)) results.push({ level: "FAIL", rule: `description is ${d} chars (want 140 to 160)`, line: 4, text: "" });
    if (data.tag && !["Advice", "Market"].includes(data.tag)) results.push({ level: "WARN", rule: `tag "${data.tag}" is not Advice or Market`, line: 1, text: "" });

    const linkRe = /\]\((?:https:\/\/bindergrail\.com)?\/blog\/([a-z0-9-]+)\/?\)/g;
    let m;
    while ((m = linkRe.exec(body))) {
      if (!publishedSlugs.has(m[1])) {
        results.push({ level: "FAIL", rule: `internal link to missing article /blog/${m[1]}`, line: lineOf(body, m.index) + offsetLines, text: "" });
      }
    }

    const compileError = await compileMdx(body);
    if (compileError) results.push({ level: "FAIL", rule: "MDX does not compile", line: 0, text: compileError });
  }

  const words = proseOf(body).replace(/[#*_>\-\[\]()]/g, " ").split(/\s+/).filter(Boolean).length;
  if (isMdx && (words < 900 || words > 1500)) {
    results.push({ level: "WARN", rule: `word count ${words} (target 900 to 1500)`, line: 0, text: "" });
  }
  const headings = isMdx ? [...body.matchAll(/^#{2,3} .+$/gm)].map((h) => h[0]) : [];
  // Numbers for the data appendix: skip list ordinals ("1. ") and the ISO date in frontmatter.
  const numbers = isMdx
    ? [...new Set([...body.replace(/^\s*\d+\.\s/gm, "").matchAll(/\$?\d[\d,]*(?:\.\d+)?%?/g)].map((n) => n[0]))]
    : [];

  // --ack word1,word2 silences WARNs a reviewer already cleared. FAILs can never be acked.
  const shown = results.filter((x) => !(x.level === "WARN" && acked.has(x.text.toLowerCase())));
  return { file: path, words, headings, numbers, results: shown };
}

let failed = false;
const all = [];
for (const f of files) {
  const r = await checkFile(f);
  all.push(r);
  if (r.results.some((x) => x.level === "FAIL")) failed = true;
}

if (asJson) {
  console.log(JSON.stringify(all, null, 2));
} else {
  for (const r of all) {
    console.log(`\n${r.file}`);
    console.log(`words: ${r.words}${r.headings.length ? `, headings: ${r.headings.length}` : ""}`);
    if (!r.results.length) console.log("  all checks passed");
    for (const x of r.results) {
      console.log(`  ${x.level.padEnd(4)} line ${String(x.line).padStart(3)}  ${x.rule}${x.text ? `: ${x.text}` : ""}`);
    }
    if (r.numbers.length) console.log(`numbers to place in the data appendix: ${r.numbers.join(" ")}`);
  }
  console.log(failed ? "\nRESULT: FAIL" : "\nRESULT: PASS");
}
process.exit(failed ? 1 : 0);
