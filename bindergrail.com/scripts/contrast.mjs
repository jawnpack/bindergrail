#!/usr/bin/env node
// Contrast proof for design system v2 (.claude/handoffs/specs/design-system.md).
//
//   node scripts/contrast.mjs                 print gamut, WCAG table, hue separation
//   node scripts/contrast.mjs --emit-og       also write apps/web/lib/brand/og-tokens.ts
//   node scripts/contrast.mjs --emit-og=PATH  write the module to PATH instead
//   node scripts/contrast.mjs --emit-pm       also write Pocket Money's tokens
//   node scripts/contrast.mjs --emit-flip     also write the Cardboard Flip's
//                                             css/tokens.css (arcade palette)
//
// Reads the tokens straight from apps/web/app/globals.css (the DESIGN SYSTEM v2
// block), so the proof can never drift from the CSS. oklch -> sRGB via the
// CSS Color 4 OKLab matrices, WCAG 2.x ratios. No dependencies.
// Exit 1 on any failing pair, any primitive outside sRGB, or a parse problem.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CSS_PATH = resolve(ROOT, "apps/web/app/globals.css");
const OG_PATH = resolve(ROOT, "apps/web/lib/brand/og-tokens.ts");
const FLIP_PATH = resolve(ROOT, "apps/web/public/games/thecardboardflip/css/tokens.css");

// ---- color math ----
const toLin = ([L, C, H]) => {
  const h = (H * Math.PI) / 180, a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
};
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const inGamut = (c) => toLin(c).every((v) => v >= -1e-4 && v <= 1 + 1e-4);
const Y = (c) => { const [r, g, b] = toLin(c).map(clamp01); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [Y(a), Y(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const encode = (v) => (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
const hex = (c) => "#" + toLin(c).map((v) => Math.round(clamp01(encode(clamp01(v))) * 255).toString(16).padStart(2, "0")).join("").toUpperCase();

// ---- parse globals.css ----
const die = (msg) => { console.error(`contrast.mjs: ${msg}`); process.exit(1); };
const css = readFileSync(CSS_PATH, "utf8");
const start = css.indexOf("DESIGN SYSTEM v2");
const end = css.indexOf("end DESIGN SYSTEM v2");
if (start < 0 || end < 0) die("DESIGN SYSTEM v2 block not found in globals.css");
const block = css.slice(start, end).replace(/\/\*[\s\S]*?\*\//g, "");

// Primitives: --name: oklch(L C H) (no alpha; alpha values are shadows, not text).
const PRIM = {};
for (const m of block.matchAll(/--([a-z0-9-]+):\s*oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)\s*\)/g)) {
  PRIM[m[1]] = [Number(m[2]), Number(m[3]), Number(m[4])];
}
if (!Object.keys(PRIM).length) die("no oklch primitives parsed");

// Rule bodies keyed by selector list.
const rules = [...block.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map((m) => ({ sel: m[1].trim(), body: m[2] }));
const decls = (body) => Object.fromEntries([...body.matchAll(/--([a-z0-9-]+):\s*var\(--([a-z0-9-]+)\)/g)].map((m) => [m[1], m[2]]));

const semanticRule = rules.find((r) => r.sel === "[data-surface]");
if (!semanticRule) die("[data-surface] semantic block not found");
// Color tokens only: font stacks and other non-color declarations are skipped.
const SEM = Object.fromEntries(Object.entries(decls(semanticRule.body)).filter(([k]) => !k.startsWith("font-")));

const SURF = {}; // surface -> { hue-50: "cobalt-50", ... }
for (const r of rules) {
  const names = [...r.sel.matchAll(/\[data-surface="([a-z-]+)"\]/g)].map((m) => m[1]);
  if (!names.length) continue;
  for (const n of names) SURF[n] = { ...(SURF[n] ?? {}), ...decls(r.body) };
}
if (!Object.keys(SURF).length) die("no [data-surface=...] remap blocks found");
// Every section layout sets one of these (SurfaceName in components/ui/SiteFrame.tsx).
const REQUIRED = ["hub", "journal", "newsletter", "pocket-money", "arcade", "account"];
const missing = REQUIRED.filter((s) => !SURF[s]);
if (missing.length) die(`surface block missing: ${missing.join(", ")}`);

// Resolve a semantic token for a surface to an oklch triple.
const resolveToken = (surface, token) => {
  let name = token, guard = 0;
  while (!PRIM[name]) {
    // A surface rule wins over the shared semantic layer (the dark arcade).
    const next = SURF[surface][name] ?? SEM[name];
    if (!next || ++guard > 8) die(`cannot resolve --${token} on surface "${surface}"`);
    name = next;
  }
  return PRIM[name];
};

// ---- checks ----
let fail = 0;
const gamutBad = Object.entries(PRIM).filter(([, c]) => !inGamut(c)).map(([n]) => n);
if (gamutBad.length) fail += gamutBad.length;
console.log("gamut: " + (gamutBad.length ? "OUT OF sRGB: " + gamutBad.join(", ") : "all primitives inside sRGB"));

const PAIRS = [
  ["fg", "bg", 4.5], ["fg", "bg-raised", 4.5],
  ["fg-muted", "bg", 4.5], ["fg-muted", "bg-raised", 4.5],
  ["line-strong", "bg", 3, "UI boundary"],
  ["accent-text", "bg", 4.5], ["accent-text", "bg-raised", 4.5], ["accent-text", "accent-tint", 4.5],
  ["accent-fg", "accent", 4.5], ["accent-fg", "accent-hover", 4.5],
  ["accent", "bg", 3, "UI boundary"],
  ["focus-ring", "bg", 3], ["focus-ring", "bg-raised", 3],
  ["status-ok", "bg", 4.5], ["status-warn", "bg", 4.5], ["status-error", "bg", 4.5],
  // Kit states (shell pass): text selection and selected rows, hover-raised
  // rows and blocks that carry status text, secondary button on hover.
  ["fg", "bg-selected", 4.5], ["fg-muted", "bg-selected", 4.5],
  ["status-ok", "bg-raised", 4.5], ["line-strong", "bg-raised", 3, "UI boundary"],
  // Section band (review pass 2): heroes, mastheads, rails, and the product
  // stage carry text, links, a primary
  // button, a form field edge, focus and form status.
  ["fg", "bg-band", 4.5], ["fg-muted", "bg-band", 4.5], ["accent-text", "bg-band", 4.5],
  ["accent", "bg-band", 3, "UI boundary"], ["focus-ring", "bg-band", 3],
  ["line-strong", "bg-band", 3, "UI boundary"],
  ["status-ok", "bg-band", 4.5], ["status-error", "bg-band", 4.5],
  // White cards.
  ["fg", "surface", 4.5], ["fg-muted", "surface", 4.5], ["accent-text", "surface", 4.5],
  ["line-strong", "surface", 3, "UI boundary"], ["status-ok", "surface", 4.5], ["status-error", "surface", 4.5],
];

console.log("\n| surface | pair | ratio | min | ok |\n|---|---|---|---|---|");
for (const s of Object.keys(SURF)) {
  for (const [a, b, min, note] of PAIRS) {
    const v = ratio(resolveToken(s, a), resolveToken(s, b));
    const ok = v >= min;
    if (!ok) fail++;
    console.log(`| ${s} | ${a} / ${b}${note ? ` (${note})` : ""} | ${v.toFixed(2)} | ${min} | ${ok ? "pass" : "FAIL"} |`);
  }
}

// Hue separation between surface accent families. Enforced (>= 60 degrees)
// between surfaces with a TINTED ground; surfaces on an untinted neutral
// ground (journal, account) are the documented exceptions and print as info.
const hueSep = (a, b) => { const d = Math.abs(a - b); return Math.min(d, 360 - d); };
const families = new Map(); // ramp -> { hue, tinted }
for (const m of Object.values(SURF)) {
  const ramp = m["hue-600"].replace(/-600$/, "");
  // A dark ground separates a surface by itself, so it is exempt too.
  const tinted = !m["hue-50"].startsWith("neutral-") && PRIM[m["hue-50"]][0] > 0.5;
  const prev = families.get(ramp);
  families.set(ramp, { hue: PRIM[m["hue-600"]][2], tinted: tinted || Boolean(prev?.tinted) });
}
const fam = [...families.entries()];
console.log("\nhue separation (degrees, oklch h; enforced between tinted grounds):");
for (let i = 0; i < fam.length; i++) for (let j = i + 1; j < fam.length; j++) {
  const [[a, A], [b, B]] = [fam[i], fam[j]];
  const sep = hueSep(A.hue, B.hue);
  const enforced = A.tinted && B.tinted;
  const bad = enforced && sep < 60;
  if (bad) fail++;
  console.log(`  ${a}-${b}: ${sep}${sep < 60 ? (bad ? "  FAIL (<60, both tinted)" : "  (<60, untinted exception)") : ""}`);
}

// ---- --emit-og ----
const emitArg = process.argv.find((a) => a === "--emit-og" || a.startsWith("--emit-og="));
if (emitArg) {
  const out = emitArg.includes("=") ? resolve(process.cwd(), emitArg.split("=")[1]) : OG_PATH;
  const primitives = Object.fromEntries(Object.entries(PRIM).map(([n, c]) => [n, hex(c)]));
  const surfaces = Object.fromEntries(Object.keys(SURF).map((s) => [s, Object.fromEntries(Object.keys(SEM).map((t) => [t, hex(resolveToken(s, t))]))]));
  const body = [
    "// GENERATED by scripts/contrast.mjs --emit-og. Do not edit by hand.",
    "// Source: apps/web/app/globals.css (DESIGN SYSTEM v2), oklch converted to sRGB hex.",
    "// For ImageResponse routes, icons, manifest.ts and HTML email (lib/resend.ts), which cannot read CSS variables.",
    "// This is the one non-CSS file allowed to hold literal hex (house rule 2).",
    "",
    `export const primitives = ${JSON.stringify(primitives, null, 2)} as const;`,
    "",
    `export const surfaces = ${JSON.stringify(surfaces, null, 2)} as const;`,
    "",
    "export type SurfaceName = keyof typeof surfaces;",
    "export type SemanticToken = keyof (typeof surfaces)[SurfaceName];",
    "",
  ].join("\n");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, body);
  console.log(`\nwrote ${out}`);
}

// ---- --emit-flip ----
// The Cardboard Flip is a static HTML game (apps/web/public/games/
// thecardboardflip) that cannot read Tailwind or [data-surface]. Its
// stylesheet draws from nine variables; this writes them, resolved on the
// games (arcade, night) surface, into css/tokens.css. Every pair it uses is a
// semantic pair already proven above for "arcade".
const FLIP_SURFACE = "arcade";
const FLIP_MAP = {
  // the game's original nine
  bg: "bg", ink: "fg", muted: "fg-muted", line: "line", panel: "bg-raised",
  accent: "accent", "accent-ink": "accent-fg", soft: "bg-selected",
  // extras the restyle needs (controls, links, focus, status)
  "line-strong": "line-strong", "accent-hover": "accent-hover", "accent-text": "accent-text",
  "focus-ring": "focus-ring", "status-ok": "status-ok", "status-error": "status-error",
};
const flipArg = process.argv.find((a) => a === "--emit-flip" || a.startsWith("--emit-flip="));
if (flipArg) {
  const out = flipArg.includes("=") ? resolve(process.cwd(), flipArg.split("=")[1]) : FLIP_PATH;
  const lines = Object.entries(FLIP_MAP).map(([v, t]) => `  --${v}: ${hex(resolveToken(FLIP_SURFACE, t))}; /* --${t} */`);
  const body = [
    "/* GENERATED by scripts/contrast.mjs --emit-flip. Do not edit by hand.",
    `   Source: apps/web/app/globals.css (DESIGN SYSTEM v2), surface "${FLIP_SURFACE}",`,
    "   oklch converted to sRGB hex. Regenerate from bindergrail.com/:",
    "     node scripts/contrast.mjs --emit-flip */",
    ":root {",
    ...lines,
    "  /* Plus Jakarta Sans, self-hosted in css/fonts. */",
    "  --font: 'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif;",
    "  --font-mono: var(--font);",
    "}",
    "",
  ].join("\n");
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, body);
  console.log(`\nwrote ${out}`);
}

// ---- --emit-pm ----
// Pocket Money is a separate app and cannot import the web app's globals.css.
// This writes the pocket-money surface as hex under [data-pm="v2"] and points
// the app's older --pm-* names at it, so existing screens take the new palette.
const PM_PATH = resolve(dirname(CSS_PATH), "../../pocket-money/app/tokens.css");
const PM_ALIASES = {
  ink: "fg", "ink-light": "fg-muted", "gray-bg": "bg", "gray-border": "line",
  "gray-text": "fg-muted", white: "surface",
  "green-lightest": "accent-tint", "green-light": "line-band", "green-mid": "accent",
  "green-dark": "accent-text", "green-text": "accent-hover",
  "red-light": "bg-raised", "red-mid": "status-error", "red-dark": "status-error",
  "amber-light": "bg-raised", "amber-mid": "status-warn", "amber-dark": "status-warn",
};
if (process.argv.includes("--emit-pm")) {
  const tokens = Object.keys(SEM).filter((t) => t !== "surface").map((t) => `  --${t}: ${hex(resolveToken("pocket-money", t))};`);
  const body = [
    "/* GENERATED by scripts/contrast.mjs --emit-pm. Do not edit by hand.",
    "   Source: apps/web/app/globals.css (DESIGN SYSTEM v2), surface \"pocket-money\".",
    "   Regenerate from bindergrail.com/: node scripts/contrast.mjs --emit-pm */",
    // The root too, so the body behind a new page takes the same background.
    ':root:has([data-pm="v2"]),',
    '[data-pm="v2"] {',
    ...tokens,
    `  --surface: ${hex(PRIM["neutral-0"])};`,
    ...Object.entries(PM_ALIASES).map(([k, t]) => `  --pm-${k}: var(--${t});`),
    "}",
    "",
  ].join("\n");
  writeFileSync(PM_PATH, body);
  console.log(`\nwrote ${PM_PATH}`);
}

console.log(`\nfailures: ${fail}`);
process.exit(fail ? 1 : 0);
