"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Button from "@/components/ui/Button";
import SignUpForm from "@/components/SignUpForm";
import { fieldErrorClass } from "@/components/ui/field";
import { puzzleLabel } from "@/lib/arcade/dailySeed";
import { shareText } from "@/lib/arcade/shareText";
import { DAILY_GOAL, MAX_QUESTIONS, goalFor, recordGoal, type GoalState } from "@/lib/arcade/legitcheck/logic";
import type { Call, PublicCase, Reveal } from "@/lib/arcade/legitcheck/types";
import { LEGIT_CHECK_GOAL_KEY, LEGIT_CHECK_PLAYED_KEY, LEGIT_CHECK_STREAK_KEY } from "../storage";
import { useKeepInView } from "../useKeepInView";

const CALL_LABEL: Record<Call, string> = { buy: "Buy it", fake: "Fake card", scam: "Scam" };
const CALL_HINT: Record<Call, string> = {
  buy: "The card and the deal hold up",
  fake: "The card is counterfeit",
  scam: "The deal is the problem",
};
const CALL_KEY: Record<string, Call> = { b: "buy", f: "fake", s: "scam" };

// Local daily streak. Only today's case counts; practice never touches it.
function bumpStreak(dateET: string): number {
  try {
    const raw = localStorage.getItem(LEGIT_CHECK_STREAK_KEY);
    const prev = raw ? (JSON.parse(raw) as { date: string; streak: number }) : null;
    if (prev?.date === dateET) return prev.streak;
    const y = new Date(dateET + "T12:00:00Z");
    y.setUTCDate(y.getUTCDate() - 1);
    const streak = prev?.date === y.toISOString().slice(0, 10) ? prev.streak + 1 : 1;
    localStorage.setItem(LEGIT_CHECK_STREAK_KEY, JSON.stringify({ date: dateET, streak }));
    return streak;
  } catch {
    return 1;
  }
}

// Which cases this browser has played, and whether the call was right. Kept in
// localStorage and read through useSyncExternalStore so it is empty on the
// server and filled in after hydration.
type Played = Record<number, "right" | "wrong">;
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const readPlayed = () => {
  try {
    return localStorage.getItem(LEGIT_CHECK_PLAYED_KEY) ?? "";
  } catch {
    return "";
  }
};
function rememberPlayed(id: number, correct: boolean) {
  try {
    const now = readPlayed();
    const map: Played = now ? JSON.parse(now) : {};
    map[id] = correct ? "right" : "wrong";
    localStorage.setItem(LEGIT_CHECK_PLAYED_KEY, JSON.stringify(map));
  } catch {
    /* storage unavailable: the game still works */
  }
  listeners.forEach((l) => l());
}

// Daily play target: same pattern as the played map. The goal is a nudge only;
// it never blocks play and never touches the streak.
const goalListeners = new Set<() => void>();
const subscribeGoal = (cb: () => void) => {
  goalListeners.add(cb);
  return () => goalListeners.delete(cb);
};
const readGoal = () => {
  try {
    return localStorage.getItem(LEGIT_CHECK_GOAL_KEY) ?? "";
  } catch {
    return "";
  }
};
function rememberGoal(dateET: string, id: number) {
  try {
    const raw = readGoal();
    const prev = raw ? (JSON.parse(raw) as GoalState) : null;
    localStorage.setItem(LEGIT_CHECK_GOAL_KEY, JSON.stringify(recordGoal(prev, dateET, id)));
  } catch {
    /* storage unavailable: the game still works */
  }
  goalListeners.forEach((l) => l());
}

async function request<T>(url: string, body?: object): Promise<T> {
  const res = await fetch(
    url,
    body
      ? { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }
      : undefined
  );
  if (!res.ok) throw new Error("request failed");
  return (await res.json()) as T;
}

const API = "/api/arcade/legit-check";

export default function LegitCheckGame({
  first,
  day,
  todayId,
  openIds,
  dateET,
}: {
  first: PublicCase;
  day: number; // today's daily number
  todayId: number; // the case that is today's daily
  openIds: number[]; // every case a player may open
  dateET: string;
}) {
  const [current, setCurrent] = useState(first);
  const [replies, setReplies] = useState<{ index: number; reply: string }[]>([]);
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [streak, setStreak] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useKeepInView(panelRef, `${current.number}-${reveal ? "done" : "play"}`);

  const raw = useSyncExternalStore(subscribe, readPlayed, () => "");
  const played = useMemo<Played>(() => {
    try {
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }, [raw]);

  const goalRaw = useSyncExternalStore(subscribeGoal, readGoal, () => "");
  const goalDone = useMemo(() => {
    try {
      return goalFor(goalRaw ? (JSON.parse(goalRaw) as GoalState) : null, dateET).length;
    } catch {
      return 0;
    }
  }, [goalRaw, dateET]);
  const goalMet = goalDone >= DAILY_GOAL;

  const isToday = current.number === todayId;
  const asked = new Set(replies.map((r) => r.index));
  const outOfQuestions = replies.length >= MAX_QUESTIONS;

  const practiceIds = openIds.filter((id) => id !== todayId);
  const practicePlayed = practiceIds.filter((id) => played[id]);
  const practiceRight = practicePlayed.filter((id) => played[id] === "right").length;
  // Next unplayed practice case after this one, wrapping around to the start.
  const nextId =
    practiceIds.find((id) => id > current.number && !played[id]) ?? practiceIds.find((id) => !played[id] && id !== current.number);

  async function run(task: () => Promise<void>) {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      await task();
    } catch {
      setError("That didn't send. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  function ask(index: number) {
    if (reveal || outOfQuestions || asked.has(index) || index >= current.questions.length) return;
    void run(async () => {
      const { reply } = await request<{ reply: string }>(API, { number: current.number, question: index });
      setReplies((prev) => [...prev, { index, reply }]);
    });
  }

  function decide(call: Call) {
    if (reveal) return;
    void run(async () => {
      const result = await request<Reveal>(API, { number: current.number, call });
      setReveal(result);
      rememberPlayed(current.number, result.correct);
      rememberGoal(dateET, current.number);
      if (isToday) setStreak(bumpStreak(dateET));
    });
  }

  function open(number: number) {
    if (number === current.number) return;
    void run(async () => {
      const next = await request<PublicCase>(`${API}?n=${number}`);
      setCurrent(next);
      setReplies([]);
      setReveal(null);
      setStreak(null);
      setCopied(false);
    });
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (/^[1-4]$/.test(e.key)) ask(Number(e.key) - 1);
      else if (CALL_KEY[e.key.toLowerCase()]) decide(CALL_KEY[e.key.toLowerCase()]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  async function share() {
    if (!reveal) return;
    const n = replies.length;
    const text = shareText({
      game: isToday ? "Legit Check" : "Legit Check practice",
      number: isToday ? day : current.number,
      score: `${reveal.correct ? "Right" : "Wrong"}, ${n} ${n === 1 ? "question" : "questions"}`,
      grid: [reveal.correct ? "exact" : "wrong"],
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setError("Couldn't copy the result.");
    }
  }

  return (
    <div ref={panelRef} className="mx-auto flex w-full max-w-measure grow scroll-mt-6 flex-col gap-6 p-5 sm:p-8">
      <div className="figures flex items-center justify-between gap-3 text-meta">
        <span className="text-fg">
          {isToday ? `Daily ${puzzleLabel(day)}` : `Practice case ${current.number}`}
        </span>
        <span className="text-fg-muted">
          {replies.length}/{MAX_QUESTIONS} questions asked
        </span>
      </div>
      <div className="-mt-3 flex items-center gap-3" role="group" aria-label="Daily play target">
        <div className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: DAILY_GOAL }, (_, i) => (
            <span key={i} className={`h-2 w-8 rounded-full ${i < goalDone ? "bg-accent" : "bg-bg-band"}`} />
          ))}
        </div>
        <p className="figures text-meta text-fg-muted">
          {goalMet ? `Daily target reached: ${goalDone} cases today` : `Today: ${goalDone} of ${DAILY_GOAL} cases`}
        </p>
      </div>
      {!isToday ? (
        <p className="-mt-3 text-meta text-fg-muted">Practice. This doesn&apos;t count toward your streak.</p>
      ) : null}

      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="text-title-s text-fg">{current.card}</h2>
          <span className="figures text-title-s text-fg">${current.price}</span>
        </div>
        <p className="figures text-meta text-fg-muted">
          {current.priceLabel ?? "Recent sales"}: {current.recentSales}
        </p>
        <p className="text-meta text-fg-muted">Seller: {current.seller}</p>
        <p className="text-ui text-pretty text-fg">“{current.pitch}”</p>
      </div>

      <div>
        <p className="mb-2 text-label text-fg-muted">
          {reveal ? "You asked" : `Ask up to ${MAX_QUESTIONS} questions`}
        </p>
        <ul className="card px-4">
          {current.questions.map((q, i) => {
            const answered = replies.find((r) => r.index === i);
            if (reveal && !answered) return null;
            return (
              <li key={q} className="border-line not-first:border-t">
                <button
                  type="button"
                  onClick={() => ask(i)}
                  disabled={!!answered || outOfQuestions || busy || !!reveal}
                  className={`flex min-h-12 w-full items-center gap-3 py-2 text-left text-meta font-bold ${
                    answered ? "text-fg" : "text-accent-text hover:text-fg disabled:text-fg-muted"
                  }`}
                >
                  <span aria-hidden="true" className="figures text-fg-muted">
                    {i + 1}
                  </span>
                  <span className="text-pretty">{q}</span>
                </button>
                {answered ? <p className="pb-3 pl-6 text-meta text-pretty text-fg">{answered.reply}</p> : null}
              </li>
            );
          })}
          {reveal && replies.length === 0 ? (
            <li className="py-3 text-meta text-fg-muted">Nothing. You went on the listing alone.</li>
          ) : null}
        </ul>
      </div>

      {!reveal ? (
        <div>
          <p className="mb-2 text-label text-fg-muted">Make the call</p>
          <div className="grid gap-2 sm:grid-cols-3">
            {(Object.keys(CALL_LABEL) as Call[]).map((call) => (
              <button
                key={call}
                type="button"
                onClick={() => decide(call)}
                disabled={busy}
                className="flex min-h-12 flex-col gap-1 card p-4 text-left hover:bg-bg-raised disabled:opacity-60"
              >
                <span className="text-ui font-bold text-fg">{CALL_LABEL[call]}</span>
                <span className="text-meta text-pretty text-fg-muted">{CALL_HINT[call]}</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-5">
          <div role="status" className="flex flex-col gap-2">
            <p className={`text-title-m ${reveal.correct ? "text-status-ok" : "text-status-error"}`}>
              {reveal.correct ? "Right call" : "Not this time"}: {CALL_LABEL[reveal.answer]}
            </p>
            <p className="text-ui text-pretty text-fg">{reveal.why}</p>
            <p className="note text-fg-muted">{reveal.lesson}</p>
          </div>
          {streak != null ? <p className="figures text-meta text-fg-muted">Daily streak {streak}</p> : null}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            {nextId ? (
              <Button onClick={() => open(nextId)}>{isToday ? "Play more cases" : "Next case"}</Button>
            ) : null}
            <Button onClick={share} variant={nextId ? "secondary" : "primary"}>
              {copied ? "Copied" : "Share result"}
            </Button>
            <Button
              href="/blog/how-to-tell-if-pokemon-cards-are-fake"
              variant="quiet"
              prefetch={false}
              className="text-accent-text"
            >
              How to spot fakes
            </Button>
          </div>
          {goalDone > 0 ? (
            <p role="status" className="text-meta text-fg">
              {goalMet
                ? `Daily target reached. ${goalDone} cases today, keep going if you like.`
                : `${DAILY_GOAL - goalDone} more ${DAILY_GOAL - goalDone === 1 ? "case" : "cases"} to hit today's target.`}
            </p>
          ) : null}
          {isToday ? (
            <p className="text-meta text-fg-muted">
              Today&apos;s case is done. A new one opens at midnight ET.
            </p>
          ) : null}
          <div className="flex flex-col gap-3 border-t border-line pt-5">
            <p className="text-ui text-pretty text-fg">
              Get Common Rare, our free newsletter for collectors.
            </p>
            <SignUpForm utmSource="legit-check" />
          </div>
        </div>
      )}

      {error ? (
        <p role="alert" className={fieldErrorClass}>
          {error}
        </p>
      ) : null}

      {practiceIds.length > 0 ? (
        <section aria-labelledby="legit-more" className="mt-auto flex flex-col gap-3 border-t border-line pt-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 id="legit-more" className="text-label text-fg-muted">
              More cases
            </h3>
            <p className="figures text-meta text-fg-muted">
              {practicePlayed.length > 0
                ? `Practice: ${practiceRight} right of ${practicePlayed.length} played`
                : `${practiceIds.length} to play`}
            </p>
          </div>
          <p className="text-meta text-pretty text-fg-muted">
            Play earlier and bonus cases as often as you like. They don&apos;t count toward your streak.
          </p>
          <div className="flex flex-wrap gap-2">
            {!isToday ? (
              <button
                type="button"
                onClick={() => open(todayId)}
                disabled={busy}
                className="min-h-11 rounded-2 bg-accent px-4 text-meta font-bold text-accent-fg hover:bg-accent-hover"
              >
                Today&apos;s case
              </button>
            ) : null}
            {practiceIds.map((id) => {
              const result = played[id];
              const selected = id === current.number;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => open(id)}
                  disabled={busy}
                  aria-current={selected ? "true" : undefined}
                  aria-label={`Case ${id}${result ? `, played, ${result}` : ""}`}
                  className={`figures min-h-11 min-w-11 rounded-2 px-2 text-meta ${
                    selected ? "bg-bg-band font-bold text-fg" : "bg-surface text-fg shadow-card hover:bg-bg-raised"
                  } ${result && !selected ? "text-fg-muted" : ""}`}
                >
                  {id}
                  {result ? (
                    <span aria-hidden="true" className={result === "right" ? "text-status-ok" : "text-status-error"}>
                      {result === "right" ? " ✓" : " ✗"}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </section>
      ) : null}
    </div>
  );
}
