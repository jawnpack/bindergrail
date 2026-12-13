// Self-test for check-copy.mjs. Run: node --test scripts/check-copy.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const script = join(dirname(fileURLToPath(import.meta.url)), "check-copy.mjs");
const dir = mkdtempSync(join(tmpdir(), "check-copy-"));

function run(name, content) {
  const file = join(dir, name);
  writeFileSync(file, content);
  let out;
  try {
    out = execFileSync("node", [script, "--json", file], { encoding: "utf8" });
  } catch (e) {
    out = e.stdout;
  }
  return JSON.parse(out)[0].results;
}
const rules = (r, level) => r.filter((x) => x.level === level).map((x) => x.rule);

test("catches em dash in multi-line JSX text and text split by {\" \"}", () => {
  const r = run("a.tsx", `export function A() {\n  return (\n    <p>\n      Cards—and more\n    </p>\n  );\n}\nexport const B = () => <p>One{" "}– two</p>;\n`);
  const dashes = r.filter((x) => x.rule === "no em or en dash");
  assert.deepEqual(dashes.map((x) => x.line), [4, 8]);
});

test("catches dash entities and the Pok&eacute;mon entity", () => {
  const r = run("b.tsx", `export const C = () => <p>Pok&eacute;mon &mdash; cards</p>;\n`);
  assert.ok(rules(r, "FAIL").includes("no em or en dash"));
  assert.ok(rules(r, "FAIL").includes("write Pokémon with a literal é, not an entity"));
});

test("ignores dashes in comments", () => {
  const r = run("c.tsx", `// a — b\n/* c — d */\nexport const D = 1;\n`);
  assert.equal(rules(r, "FAIL").length, 0);
});

test("no false positive on calc() or a sort comparator", () => {
  const r = run("d.tsx", `export const s = { width: "calc(100% - 20px)", h: "calc(var(--a) - var(--b))" };\nexport const f = (xs: number[]) => xs.sort((a, b) => a - b);\n`);
  assert.equal(rules(r, "FAIL").length, 0);
});

test("still flags a real spaced hyphen dash in visible text", () => {
  const r = run("e.tsx", `export const E = () => <p>Open now - closing soon</p>;\n`);
  assert.ok(rules(r, "FAIL").includes("no spaced hyphen dash"));
});

test("the keyword return is not money-advice drift, real returns still warn", () => {
  const r = run("f.tsx", `export function F() {\n  return (\n    <div>\n      <p>Log product returns here</p>\n    </div>\n  );\n}\nexport const G = (x: number) => {\n  return x > 1 ? <b>a</b> : null;\n};\n`);
  const warns = r.filter((x) => x.level === "WARN");
  assert.equal(warns.length, 1);
  assert.equal(warns[0].line, 4);
});

test("purchase directives fail in code files with a true line number", () => {
  const r = run("g.tsx", `export const H = () => (\n  <p>\n    Buy now\n  </p>\n);\n`);
  const f = r.find((x) => x.rule === "no purchase directives");
  assert.equal(f?.line, 3);
});
