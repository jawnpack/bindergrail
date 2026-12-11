"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import { fieldErrorClass } from "@/components/ui/field";
import type { Confidence, ResultKind } from "@/lib/arcade/gutcheck/config";
import { gutCheckShareText } from "@/lib/arcade/gutcheck/grade";
import type { PlayCard, RevealResult, DistributionRow } from "@/lib/arcade/gutcheck/types";
import { ANON_ID_KEY, GUT_CHECK_STREAK_KEY } from "../storage";
import { useKeepInView } from "../useKeepInView";
import ResultMark from "./ResultMark";
import CardViewer from "./CardViewer";
import GradePicker from "./GradePicker";
import RevealPanel from "./RevealPanel";
import GutCheckResults from "./GutCheckResults";

// Gut Check game state: rounds, the guess request (/api/arcade/gut-check/guess,
// body unchanged), the local streak and sharing. Rendering is delegated to
// CardViewer, GradePicker, RevealPanel and GutCheckResults.

function getAnonId(): string {
  try {
    let v = localStorage.getItem(ANON_ID_KEY);
    if (!v) {
      v = crypto.randomUUID();
      localStorage.setItem(ANON_ID_KEY, v);
    }
    return v;
  } catch {
    return "anon";
  }
}

// Persist a simple local daily streak (account-based comes later).
function bumpDailyStreak(dateET: string): number {
  try {
    const raw = localStorage.getItem(GUT_CHECK_STREAK_KEY);
    const prev = raw ? (JSON.parse(raw) as { date: string; streak: number }) : null;
    if (prev?.date === dateET) return prev.streak;
    const y = new Date(dateET + "T12:00:00Z");
    y.setUTCDate(y.getUTCDate() - 1);
    const yest = y.toISOString().slice(0, 10);
    const streak = prev?.date === yest ? prev.streak + 1 : 1;
    localStorage.setItem(GUT_CHECK_STREAK_KEY, JSON.stringify({ date: dateET, streak }));
    return streak;
  } catch {
    return 1;
  }
}

type RoundState = { reveal?: RevealResult; distribution?: DistributionRow[] };

// Labels max 24; error max 90.
const L = {
  card: "Card",
  exact: "exact",
  lockIn: "Lock in",
  sending: "Sending…",
  error: "Your guess didn't send. Check your connection and try again.",
  inspector: "Condition notes",
};

export default function GutCheckGame({
  cards,
  challengeDate,
  puzzleNumber,
  mode,
}: {
  cards: PlayCard[];
  challengeDate: string | null;
  puzzleNumber: number;
  mode: "daily" | "practice";
}) {
  const [index, setIndex] = useState(0);
  const [rounds, setRounds] = useState<RoundState[]>(() => cards.map(() => ({})));
  const [guess, setGuess] = useState<number | null>(null);
  const [confidence, setConfidence] = useState<Confidence | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [phase, setPhase] = useState<"play" | "results">("play");
  const [copied, setCopied] = useState(false);
  const [streak, setStreak] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  useKeepInView(panelRef, `${phase}-${index}`);

  const card = cards[index];
  const round = rounds[index];
  const revealed = !!round.reveal;
  const results: ResultKind[] = rounds
    .map((r) => r.reveal?.result)
    .filter((r): r is ResultKind => !!r);
  const exactCount = results.filter((r) => r === "exact").length;

  const clues = [
    card.condition_report,
    card.centering_notes,
    card.corner_notes,
    card.edge_notes,
    card.surface_notes,
    card.whitening_notes,
    card.print_line_notes,
  ].filter((c): c is string => !!c);

  async function submit() {
    if (guess === null || submitting || revealed) return;
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/arcade/gut-check/guess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cardId: card.id,
          guess,
          confidence: confidence ?? undefined,
          challengeDate,
          roundIndex: index,
          anonId: getAnonId(),
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      const data = (await res.json()) as {
        reveal: RevealResult;
        distribution: DistributionRow[];
      };
      setRounds((prev) => {
        const next = prev.slice();
        next[index] = { reveal: data.reveal, distribution: data.distribution };
        return next;
      });
    } catch {
      setError(L.error);
    } finally {
      setSubmitting(false);
    }
  }

  function next() {
    if (index + 1 >= cards.length) {
      if (mode === "daily" && challengeDate) setStreak(bumpDailyStreak(challengeDate));
      setPhase("results");
      return;
    }
    setIndex((i) => i + 1);
    setGuess(null);
    setConfidence(null);
  }

  // Keys listed on the page: 1 to 9 and 0 (= 10) call the grade, Enter locks
  // in or moves on. Enter on a focused button is left to the button.
  useEffect(() => {
    if (phase !== "play") return;
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (!revealed && /^[0-9]$/.test(e.key)) {
        setGuess(e.key === "0" ? 10 : Number(e.key));
        return;
      }
      if (e.key === "Enter" && t?.tagName !== "BUTTON" && t?.tagName !== "A") {
        if (revealed) next();
        else void submit();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  async function share() {
    const text = gutCheckShareText({ number: puzzleNumber, results });
    try {
      if (navigator.share && mode === "daily") {
        await navigator.share({ text });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setCopied(true);
      }
    } catch {
      /* user dismissed */
    }
  }

  return (
    <div
      ref={panelRef}
      className="mx-auto flex w-full max-w-measure grow scroll-mt-6 flex-col gap-6 p-5 sm:p-8"
    >
      {phase === "results" ? (
        <GutCheckResults
          mode={mode}
          puzzleNumber={puzzleNumber}
          results={results}
          total={cards.length}
          streak={streak}
          copied={copied}
          onShare={share}
        />
      ) : (
        <>
          <div className="figures flex items-center justify-between gap-3 font-mono text-meta">
            <span className="text-fg">
              {L.card} {index + 1}/{cards.length}
            </span>
            <span className="flex gap-1.5">
              {rounds.map((r, i) => (
                <ResultMark
                  key={i}
                  state={r.reveal ? r.reveal.result : i === index ? "current" : "empty"}
                />
              ))}
            </span>
            <span className="text-fg-muted">
              {exactCount} {L.exact}
            </span>
          </div>

          <CardViewer
            key={card.id}
            frontSrc={card.front_crop_url ?? card.certificate_redacted_image_url}
            backSrc={card.back_crop_url}
            revealedName={revealed ? (round.reveal?.card_name ?? card.card_name) : null}
          />

          {clues.length > 0 ? (
            <div>
              <p className="mb-2 font-mono text-caps uppercase text-fg-muted">{L.inspector}</p>
              <ul className="border-b border-line">
                {clues.map((c) => (
                  <li key={c} className="border-t border-line py-2 text-meta text-pretty text-fg">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {!revealed ? (
            <div className="flex flex-col gap-5">
              <GradePicker
                guess={guess}
                confidence={confidence}
                onGuess={setGuess}
                onConfidence={setConfidence}
              />
              <Button
                onClick={submit}
                disabled={guess === null || submitting}
                className="w-full sm:w-auto sm:self-start"
              >
                {submitting ? L.sending : L.lockIn}
              </Button>
              {error ? (
                <p role="alert" className={fieldErrorClass}>
                  {error}
                </p>
              ) : null}
            </div>
          ) : round.reveal ? (
            <RevealPanel
              reveal={round.reveal}
              distribution={round.distribution ?? []}
              guess={guess}
              onNext={next}
              isLast={index + 1 >= cards.length}
            />
          ) : null}
        </>
      )}
    </div>
  );
}
