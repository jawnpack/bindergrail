#!/usr/bin/env node
// Binder Grail search performance pull: Google Search Console + GA4 (optional).
//
// Usage (from the repo root, /Users/jonathanpaek/bindergrail.com/bindergrail.com):
//   node scripts/search-performance.mjs [--days 28] [--out <dir>] [--no-ga4]
//   node scripts/search-performance.mjs --check      verify setup, no network
//   node scripts/search-performance.mjs --self-test  verify the JWT signer offline
//   node scripts/search-performance.mjs --demo       render a report from fake rows (clearly labelled)
//
// Setup: .claude/handoffs/seo/ANALYTICS-SETUP.md. No npm dependencies: it signs a
// service-account JWT with node:crypto and calls the Google REST APIs with fetch.
//
// Config (env or apps/web/.env.local):
//   GOOGLE_APPLICATION_CREDENTIALS  absolute path to the service-account JSON key
//                                   (keep it OUTSIDE the repo), or
//   GOOGLE_SERVICE_ACCOUNT_JSON     the JSON itself
//   GSC_SITE_URL                    default "sc-domain:bindergrail.com"
//                                   (or "https://bindergrail.com/" for a URL-prefix property)
//   GA4_PROPERTY_ID                 numeric property id, optional
//
// Output: <out>/YYYY-MM-DD.search.json and .search.md
// (default <git root>/.claude/handoffs/research/performance/).
// Exit codes: 0 ok, 2 credentials/config missing, 1 API or runtime error.

import crypto from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const gitRoot = resolve(root, "..");
const SETUP_DOC = ".claude/handoffs/seo/ANALYTICS-SETUP.md";

// ---------- args and env ----------

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

function loadEnvFile(path) {
  if (!existsSync(path)) return {};
  const out = {};
  for (const line of readFileSync(path, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}

const env = {
  ...loadEnvFile(join(root, "apps/web/.env.local")),
  ...process.env,
};

const days = Number(opt("days", "28"));
const outDir = resolve(opt("out", join(gitRoot, ".claude/handoffs/research/performance")));
const siteUrl = env.GSC_SITE_URL || "sc-domain:bindergrail.com";
const ga4Property = env.GA4_PROPERTY_ID || "";

// ---------- service account auth (JWT bearer, RS256) ----------

const b64url = (input) =>
  Buffer.from(input).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");

export function signJwt({ clientEmail, privateKey, scope, now = Math.floor(Date.now() / 1000) }) {
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claims = b64url(
    JSON.stringify({
      iss: clientEmail,
      scope,
      aud: "https://oauth2.googleapis.com/token",
      iat: now,
      exp: now + 3600,
    }),
  );
  const unsigned = `${header}.${claims}`;
  const signature = crypto.createSign("RSA-SHA256").update(unsigned).sign(privateKey);
  return `${unsigned}.${b64url(signature)}`;
}

function readCredentials() {
  const inline = env.GOOGLE_SERVICE_ACCOUNT_JSON;
  const path = env.GOOGLE_APPLICATION_CREDENTIALS;
  let raw = inline;
  if (!raw && path) {
    if (!existsSync(path)) throw new SetupError(`GOOGLE_APPLICATION_CREDENTIALS points to a missing file: ${path}`);
    raw = readFileSync(path, "utf8");
  }
  if (!raw) throw new SetupError("No service-account credentials found.");
  let json;
  try {
    json = JSON.parse(raw);
  } catch {
    throw new SetupError("The service-account key is not valid JSON.");
  }
  if (!json.client_email || !json.private_key) {
    throw new SetupError("The key file is missing client_email or private_key. Use a service-account JSON key.");
  }
  return { clientEmail: json.client_email, privateKey: json.private_key };
}

class SetupError extends Error {}

async function accessToken(creds, scope) {
  const assertion = signJwt({ ...creds, scope });
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const body = await res.json();
  if (!res.ok) throw new Error(`Token request failed (${res.status}): ${body.error_description || body.error}`);
  return body.access_token;
}

// ---------- Search Console ----------

const iso = (d) => d.toISOString().slice(0, 10);
const addDays = (d, n) => new Date(d.getTime() + n * 86400000);

function windows() {
  // Search Console data lags about 2 to 3 days. End the window 3 days back.
  const end = addDays(new Date(), -3);
  const start = addDays(end, -(days - 1));
  const prevEnd = addDays(start, -1);
  const prevStart = addDays(prevEnd, -(days - 1));
  return { start: iso(start), end: iso(end), prevStart: iso(prevStart), prevEnd: iso(prevEnd) };
}

async function gscQuery(token, body) {
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`;
  const res = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({ rowLimit: 1000, dataState: "final", ...body }),
  });
  const json = await res.json();
  if (!res.ok) {
    const msg = json.error?.message || res.statusText;
    if (res.status === 403) {
      throw new SetupError(
        `Search Console refused access (${msg}). Add the service-account email as a user on the property "${siteUrl}" (Settings, Users and permissions, Restricted is enough).`,
      );
    }
    throw new Error(`Search Console error ${res.status}: ${msg}`);
  }
  return json.rows ?? [];
}

const toPage = (r) => ({
  page: r.keys[0],
  clicks: r.clicks,
  impressions: r.impressions,
  ctr: r.ctr,
  position: r.position,
});

async function fetchGsc(creds) {
  const w = windows();
  const token = await accessToken(creds, "https://www.googleapis.com/auth/webmasters.readonly");
  const [pages, prevPages, queryPages] = await Promise.all([
    gscQuery(token, { startDate: w.start, endDate: w.end, dimensions: ["page"] }),
    gscQuery(token, { startDate: w.prevStart, endDate: w.prevEnd, dimensions: ["page"] }),
    gscQuery(token, { startDate: w.start, endDate: w.end, dimensions: ["query", "page"], rowLimit: 5000 }),
  ]);
  return {
    window: w,
    pages: pages.map(toPage),
    previousPages: prevPages.map(toPage),
    queries: queryPages.map((r) => ({
      query: r.keys[0],
      page: r.keys[1],
      clicks: r.clicks,
      impressions: r.impressions,
      ctr: r.ctr,
      position: r.position,
    })),
  };
}

// ---------- GA4 ----------

async function fetchGa4(creds) {
  const token = await accessToken(creds, "https://www.googleapis.com/auth/analytics.readonly");
  const res = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${ga4Property}:runReport`, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify({
      dateRanges: [{ startDate: `${days}daysAgo`, endDate: "yesterday" }],
      dimensions: [{ name: "pagePath" }],
      metrics: [
        { name: "screenPageViews" },
        { name: "sessions" },
        { name: "engagementRate" },
        { name: "averageSessionDuration" },
      ],
      orderBys: [{ metric: { metricName: "screenPageViews" }, desc: true }],
      limit: 250,
    }),
  });
  const json = await res.json();
  if (!res.ok) {
    throw new Error(
      `GA4 error ${res.status}: ${json.error?.message || res.statusText}. Add the service-account email as Viewer on the GA4 property and confirm GA4_PROPERTY_ID.`,
    );
  }
  return (json.rows ?? []).map((r) => ({
    path: r.dimensionValues[0].value,
    views: Number(r.metricValues[0].value),
    sessions: Number(r.metricValues[1].value),
    engagementRate: Number(r.metricValues[2].value),
    avgSessionSeconds: Number(r.metricValues[3].value),
  }));
}

// ---------- analysis and report ----------

const pct = (n) => `${(n * 100).toFixed(1)}%`;
const pathOf = (url) => {
  try {
    return new URL(url).pathname || "/";
  } catch {
    return url;
  }
};

export function analyse(gsc) {
  const prev = new Map(gsc.previousPages.map((p) => [p.page, p]));
  const pages = gsc.pages
    .map((p) => {
      const before = prev.get(p.page);
      return {
        ...p,
        deltaImpressions: before ? p.impressions - before.impressions : null,
        deltaClicks: before ? p.clicks - before.clicks : null,
      };
    })
    .sort((a, b) => b.impressions - a.impressions);

  // Position 8 to 20 with real demand: content and internal-link upside.
  const nearMisses = gsc.queries
    .filter((q) => q.position >= 8 && q.position <= 20 && q.impressions >= 20)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15);

  // Good position, weak CTR: title and description problem.
  const lowCtr = gsc.queries
    .filter((q) => q.position <= 10 && q.impressions >= 50 && q.ctr < 0.02)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 15);

  const blogWinners = pages
    .filter((p) => pathOf(p.page).startsWith("/blog/") && p.clicks > 0)
    .sort((a, b) => b.clicks - a.clicks)
    .slice(0, 10);

  const noImpressions = []; // filled by the caller, which knows the site's page list
  return { pages, nearMisses, lowCtr, blogWinners, noImpressions };
}

function table(headers, rows) {
  const head = `| ${headers.join(" | ")} |\n|${headers.map(() => "---").join("|")}|`;
  return [head, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
}

export function renderMarkdown({ gsc, ga4, analysis, demo = false }) {
  const w = gsc.window;
  const lines = [];
  if (demo) lines.push("> DEMO DATA. These rows are fake and exist only to show the report format. Never cite them.\n");
  lines.push(`# Search performance, ${w.start} to ${w.end}`, "");
  lines.push(`Property: \`${siteUrl}\`. Previous window: ${w.prevStart} to ${w.prevEnd}. Search Console data lags 2 to 3 days. Pages under about 100 impressions are noise; do not read trends into them.`, "");

  lines.push("## Pages by impressions", "");
  lines.push(
    table(
      ["Page", "Impr.", "Δ impr.", "Clicks", "Δ clicks", "CTR", "Avg pos."],
      analysis.pages.slice(0, 30).map((p) => [
        pathOf(p.page),
        p.impressions,
        p.deltaImpressions ?? "new",
        p.clicks,
        p.deltaClicks ?? "new",
        pct(p.ctr),
        p.position.toFixed(1),
      ]),
    ),
    "",
  );

  lines.push("## Winners to extend (blog pages with clicks)", "");
  lines.push(
    analysis.blogWinners.length
      ? table(
          ["Page", "Clicks", "Impr.", "CTR", "Avg pos."],
          analysis.blogWinners.map((p) => [pathOf(p.page), p.clicks, p.impressions, pct(p.ctr), p.position.toFixed(1)]),
        )
      : "None yet.",
    "",
  );

  lines.push("## Near misses: position 8 to 20, 20+ impressions (strengthen content and internal links)", "");
  lines.push(
    analysis.nearMisses.length
      ? table(
          ["Query", "Page", "Impr.", "Clicks", "Avg pos."],
          analysis.nearMisses.map((q) => [q.query, pathOf(q.page), `${q.impressions}${q.impressions < 100 ? " (low data)" : ""}`, q.clicks, q.position.toFixed(1)]),
        )
      : "None in this window.",
    "",
  );

  lines.push("## Low CTR at good position (rewrite title and description)", "");
  lines.push(
    analysis.lowCtr.length
      ? table(
          ["Query", "Page", "Impr.", "CTR", "Avg pos."],
          analysis.lowCtr.map((q) => [q.query, pathOf(q.page), `${q.impressions}${q.impressions < 100 ? " (low data)" : ""}`, pct(q.ctr), q.position.toFixed(1)]),
        )
      : "None in this window.",
    "",
  );

  if (analysis.noImpressions.length) {
    lines.push("## Published pages with zero impressions (check indexing and links)", "");
    lines.push(analysis.noImpressions.map((p) => `- ${p}`).join("\n"), "");
  }

  lines.push("## GA4 (engagement)", "");
  lines.push(
    ga4
      ? table(
          ["Path", "Views", "Sessions", "Engagement", "Avg session (s)"],
          ga4.slice(0, 30).map((r) => [r.path, r.views, r.sessions, pct(r.engagementRate), r.avgSessionSeconds.toFixed(0)]),
        )
      : "Not included (GA4_PROPERTY_ID not set or --no-ga4).",
    "",
  );
  return lines.join("\n");
}

async function listPublishedPaths() {
  const { readdirSync } = await import("node:fs");
  const dir = join(root, "apps/web/content/blog");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => `/blog/${f.replace(/\.mdx$/, "")}`);
}

// ---------- commands ----------

function printSetupHelp(reason) {
  console.error(
    `Cannot run: ${reason}\n\nFull steps: ${SETUP_DOC}\nShort version:\n` +
      "  1. Google Cloud: create a project, enable 'Google Search Console API' (and 'Google Analytics Data API' for GA4).\n" +
      "  2. Create a service account, make a JSON key, store it OUTSIDE the repo.\n" +
      "  3. Search Console: Settings > Users and permissions > add the service-account email (Restricted).\n" +
      "  4. GA4: Admin > Property access management > add the same email as Viewer. Note the property id.\n" +
      "  5. export GOOGLE_APPLICATION_CREDENTIALS=/absolute/path/key.json GSC_SITE_URL=sc-domain:bindergrail.com GA4_PROPERTY_ID=123456789\n" +
      "  6. node scripts/search-performance.mjs --check",
  );
}

function selfTest() {
  const { publicKey, privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 2048 });
  const pem = privateKey.export({ type: "pkcs8", format: "pem" });
  const jwt = signJwt({ clientEmail: "test@example.iam.gserviceaccount.com", privateKey: pem, scope: "x", now: 1000 });
  const [h, c, s] = jwt.split(".");
  const ok = crypto
    .createVerify("RSA-SHA256")
    .update(`${h}.${c}`)
    .verify(publicKey, Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64"));
  const claims = JSON.parse(Buffer.from(c, "base64url").toString());
  const good = ok && claims.iss.startsWith("test@") && claims.exp === 4600 && claims.aud.endsWith("/token");
  console.log(good ? "self-test ok: JWT signs and verifies" : "self-test FAILED");
  process.exit(good ? 0 : 1);
}

function demoData() {
  const w = windows();
  const p = (path, clicks, impressions, position) => ({
    page: `https://bindergrail.com${path}`,
    clicks,
    impressions,
    ctr: clicks / impressions,
    position,
  });
  const gsc = {
    window: w,
    pages: [p("/blog/example-a", 40, 2000, 6.2), p("/blog/example-b", 3, 900, 14.8), p("/", 12, 400, 9.1)],
    previousPages: [p("/blog/example-a", 25, 1500, 7.0), p("/blog/example-b", 2, 700, 15.9)],
    queries: [
      { query: "example query one", page: "https://bindergrail.com/blog/example-b", clicks: 3, impressions: 600, ctr: 0.005, position: 12.3 },
      { query: "example query two", page: "https://bindergrail.com/blog/example-a", clicks: 4, impressions: 300, ctr: 0.013, position: 4.1 },
    ],
  };
  return { gsc, ga4: null };
}

async function main() {
  if (flag("self-test")) return selfTest();

  if (flag("demo")) {
    const { gsc, ga4 } = demoData();
    console.log(renderMarkdown({ gsc, ga4, analysis: analyse(gsc), demo: true }));
    return;
  }

  let creds;
  try {
    creds = readCredentials();
  } catch (e) {
    if (e instanceof SetupError) {
      printSetupHelp(e.message);
      process.exit(2);
    }
    throw e;
  }

  if (flag("check")) {
    console.log(`credentials ok for ${creds.clientEmail}`);
    console.log(`GSC property: ${siteUrl}`);
    console.log(`GA4 property: ${ga4Property || "(not set, GA4 will be skipped)"}`);
    console.log(`output dir:   ${outDir}`);
    return;
  }

  const gsc = await fetchGsc(creds);
  const ga4 = !flag("no-ga4") && ga4Property ? await fetchGa4(creds) : null;
  const analysis = analyse(gsc);
  const seen = new Set(gsc.pages.map((p) => pathOf(p.page)));
  analysis.noImpressions = (await listPublishedPaths()).filter((p) => !seen.has(p));

  mkdirSync(outDir, { recursive: true });
  const stamp = iso(new Date());
  writeFileSync(join(outDir, `${stamp}.search.json`), JSON.stringify({ gsc, ga4, analysis }, null, 2));
  writeFileSync(join(outDir, `${stamp}.search.md`), renderMarkdown({ gsc, ga4, analysis }));
  console.log(`wrote ${join(outDir, `${stamp}.search.md`)} (+ .json)`);
}

main().catch((e) => {
  if (e instanceof SetupError) {
    printSetupHelp(e.message);
    process.exit(2);
  }
  console.error(e.message || e);
  process.exit(1);
});
