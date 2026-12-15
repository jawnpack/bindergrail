import { NextResponse } from "next/server";
import { isPlayable, openCaseIds } from "@/lib/arcade/legitcheck/daily";
import { CALLS, judge } from "@/lib/arcade/legitcheck/logic";
import { getCase } from "@/lib/arcade/legitcheck/live";
import type { Call } from "@/lib/arcade/legitcheck/types";

// Keeps replies and answers on the server. Nothing is stored.
//  GET  ?n=1                      the listing and its questions
//  POST { number, question: 0-3 } one reply
//  POST { number, call }          the answer
// The two-question limit is enforced in the browser only; nothing rides on it.

const bad = () => NextResponse.json({ error: "bad request" }, { status: 400 });

async function find(number: unknown) {
  if (!isPlayable()) return null;
  if (typeof number !== "number" || !Number.isInteger(number)) return null;
  if (!openCaseIds().includes(number)) return null;
  return getCase(number).catch(() => null);
}

export async function GET(request: Request) {
  const number = Number(new URL(request.url).searchParams.get("n"));
  const c = await find(number);
  return c ? NextResponse.json(c.open) : bad();
}

export async function POST(request: Request) {
  let b: Record<string, unknown>;
  try {
    b = (await request.json()) ?? {};
  } catch {
    return bad();
  }
  const found = await find(b.number);
  if (!found) return bad();
  const c = found.full;
  if (typeof b.question === "number") {
    const q = c.questions[b.question];
    return q ? NextResponse.json({ reply: q.reply }) : bad();
  }
  return CALLS.includes(b.call as Call) ? NextResponse.json(judge(c, b.call as Call)) : bad();
}
