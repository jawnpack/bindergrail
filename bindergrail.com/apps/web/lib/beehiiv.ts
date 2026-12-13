const BASE = "https://api.beehiiv.com/v2";
const PUB = process.env.BEEHIIV_PUBLICATION_ID!;
const KEY = process.env.BEEHIIV_API_KEY!;

/** Upper bound for any single Beehiiv call. Routes and login must never hang on it. */
export const BEEHIIV_TIMEOUT_MS = 8000;

/** fetch with a hard timeout. Rejects with a TimeoutError when Beehiiv stalls. */
function beehiivFetch(url: string, init: RequestInit = {}): Promise<Response> {
  return fetch(url, { ...init, signal: AbortSignal.timeout(BEEHIIV_TIMEOUT_MS) });
}

// ─── Types ────────────────────────────────────────────────────────────────────

export type Issue = {
  id: string;
  title: string;
  subtitle: string;
  /** Unix timestamp (seconds) from Beehiiv */
  date: number;
  /** Chronological issue number — highest = most recent */
  number: number;
  tag: "Market" | "Advice" | "News";
  /** The article on the Common Rare site; unset if Beehiiv sends none */
  url?: string;
};

export type IssueDetail = {
  id: string;
  title: string;
  date: number;
  /** Cleaned HTML content ready to render */
  content: string;
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

function isConfigured() {
  return Boolean(process.env.BEEHIIV_API_KEY && process.env.BEEHIIV_PUBLICATION_ID);
}

/** The subset of a Beehiiv post (list endpoint) this module reads. */
type BeehiivPostSummary = {
  id: string;
  title: string;
  subtitle?: string | null;
  preview_text?: string | null;
  meta_default_description?: string | null;
  /** Unix timestamp (seconds) */
  publish_date: number;
  web_url?: string | null;
};

type BeehiivPostsResponse = { data?: BeehiivPostSummary[] };

function detectTag(post: BeehiivPostSummary): Issue["tag"] {
  const desc: string =
    (post.meta_default_description ?? post.subtitle ?? post.preview_text ?? "").toLowerCase();
  if (desc.includes("advice") || desc.includes("tip")) return "Advice";
  if (desc.includes("news") || desc.includes("announc")) return "News";
  return "Market";
}

/** Strip Beehiiv navigation chrome from issue HTML */
function stripChrome(html: string): string {
  return html
    .replace(/<a[^>]*>[\s\S]*?unsubscribe[\s\S]*?<\/a>/gi, "")
    .replace(/<a[^>]*>[\s\S]*?view in browser[\s\S]*?<\/a>/gi, "")
    .replace(/Keep Reading[\s\S]*?$/i, "")
    .replace(/<a[^>]*>[\s\S]*?manage preferences[\s\S]*?<\/a>/gi, "")
    .replace(/<a[^>]*>[\s\S]*?privacy policy[\s\S]*?<\/a>/gi, "");
}

// ─── Newsletter API ───────────────────────────────────────────────────────────

/** Fetch paginated list of published issues, ordered newest first. */
export async function getIssues(): Promise<Issue[]> {
  if (!isConfigured()) return [];

  try {
    const res = await beehiivFetch(
      `${BASE}/publications/${PUB}/posts?status=confirmed&platform=both&limit=100&order_by=publish_date&direction=desc`,
      {
        headers: { Authorization: `Bearer ${KEY}` },
        next: { revalidate: 3600 }, // cache 1 hour
      }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as BeehiivPostsResponse;
    const posts = data.data ?? [];

    return posts.map(
      (post, index): Issue => ({
        id: post.id as string,
        title: post.title as string,
        subtitle: (post.subtitle ?? post.preview_text ?? "") as string,
        date: post.publish_date as number,
        number: posts.length - index, // highest number = most recent
        tag: detectTag(post),
        url: post.web_url ?? undefined,
      })
    );
  } catch {
    return [];
  }
}

/** Fetch full HTML content of a single issue. */
export async function getIssue(id: string): Promise<IssueDetail | null> {
  if (!isConfigured()) return null;

  try {
    const res = await beehiivFetch(
      `${BASE}/publications/${PUB}/posts/${id}?expand[]=free_email_content`,
      {
        headers: { Authorization: `Bearer ${KEY}` },
        next: { revalidate: 86400 }, // cache 24 hours
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const post = data.data;
    if (!post) return null;

    const rawHtml: string =
      post.free_email_content ?? post.content_html ?? post.content ?? "";

    return {
      id: post.id as string,
      title: post.title as string,
      date: post.publish_date as number,
      content: stripChrome(rawHtml),
    };
  } catch {
    return null;
  }
}

// ─── Subscription helpers ─────────────────────────────────────────────────────

// Source attribution via utm_source — Beehiiv captures it natively and it's
// filterable in the dashboard. Tags/custom fields are gated on the current plan.
export async function subscribeToBeehiiv(
  email: string,
  utmSource: string = "site"
): Promise<string | undefined> {
  const res = await beehiivFetch(`${BASE}/publications/${PUB}/subscriptions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${KEY}`,
    },
    body: JSON.stringify({
      email,
      reactivate_existing: true,
      send_welcome_email: true,
      utm_source: utmSource,
    }),
  });
  // A failed upstream call must surface: callers report failure instead of
  // telling the visitor they are subscribed. Status only, never the body.
  if (!res.ok) throw new Error(`Beehiiv subscribe failed: ${res.status}`);
  const data = (await res.json()) as { data?: { id?: string } };
  return data.data?.id;
}

/**
 * Outcome of a Beehiiv lookup by email. Only "found" and "not_found" are
 * positive answers from Beehiiv; "unknown" means we could not tell (missing
 * keys, timeout, 429, 5xx, bad payload) and callers must NOT write state.
 */
export type BeehiivLookup =
  | { status: "found"; id: string; active: boolean }
  | { status: "not_found" }
  | { status: "unknown" };

/**
 * Look up a Beehiiv subscription by email. The id is returned even for
 * inactive subscriptions so a later re-subscribe can reuse it; `active`
 * reflects real subscription status. Never throws.
 */
export async function lookupBeehiivSubscription(email: string): Promise<BeehiivLookup> {
  if (!isConfigured()) return { status: "unknown" };
  try {
    const res = await beehiivFetch(
      `${BASE}/publications/${PUB}/subscriptions/by_email/${encodeURIComponent(email)}`,
      { headers: { Authorization: `Bearer ${KEY}` } }
    );
    if (res.status === 404) return { status: "not_found" };
    if (!res.ok) return { status: "unknown" };
    const data = (await res.json()) as { data?: { id?: unknown; status?: unknown } };
    const sub = data.data;
    if (!sub || typeof sub.id !== "string" || !sub.id) return { status: "unknown" };
    // "validating" is Beehiiv still checking a brand new address.
    const active = sub.status === "active" || sub.status === "validating";
    return { status: "found", id: sub.id, active };
  } catch {
    return { status: "unknown" };
  }
}

export async function updateBeehiivTag(
  subscriberId: string,
  plan: "free" | "premium" | "premium_waitlist"
): Promise<void> {
  await beehiivFetch(`${BASE}/publications/${PUB}/subscriptions/${subscriberId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${KEY}`,
    },
    body: JSON.stringify({ tags: [plan] }),
  });
}

/**
 * Stop all newsletter email to this subscription. Throws when Beehiiv does not
 * accept it, so callers never report an opt-out that did not happen.
 */
export async function unsubscribeFromBeehiiv(subscriberId: string): Promise<void> {
  const res = await beehiivFetch(`${BASE}/publications/${PUB}/subscriptions/${subscriberId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${KEY}`,
    },
    body: JSON.stringify({ unsubscribe: true }),
  });
  if (!res.ok) throw new Error(`Beehiiv unsubscribe failed: ${res.status}`);
}
