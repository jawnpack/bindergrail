"use client";

import { useState } from "react";
import Link from "next/link";

const SCENES = [
  { title: "Log it in seconds", text: "Type the price, name it, done. Your number updates." },
  { title: "Set money aside", text: "Reserve a monthly box or a preorder so you don't spend it twice." },
  { title: "See what's coming", text: "Recurring charges and holds, in date order." },
  { title: "Work toward your grail", text: "Put sale money aside and watch the bar fill." },
];

function Row({ name, meta, amount, delay }: { name: string; meta: string; amount: string; delay: number }) {
  return (
    <div className="v2-row v2-in" style={{ animationDelay: `${delay}s` }}>
      <span>
        <span className="v2-row-name">{name}</span>
        <span className="v2-row-meta">{meta}</span>
      </span>
      <span className="v2-row-amount">{amount}</span>
    </div>
  );
}

/** The headline number swapping from one value to the next. */
function Swap({ from, to }: { from: string; to: string }) {
  return (
    <p className="v2-figure v2-swap">
      <span className="v2-swap-out">{from}</span>
      <span className="v2-swap-in">{to}</span>
    </p>
  );
}

function Scene({ index }: { index: number }) {
  if (index === 0) {
    return (
      <>
        <div className="v2-hero">
          <p className="v2-label">Spendable</p>
          <Swap from="$200.00" to="$176.00" />
        </div>
        <Row name="Booster bundle" meta="Today · Sealed" amount="-$24.00" delay={0.9} />
      </>
    );
  }
  if (index === 1) {
    return (
      <>
        <div className="v2-hero">
          <p className="v2-label">Spendable</p>
          <Swap from="$176.00" to="$141.00" />
          <div className="v2-meter">
            <i className="v2-meter-spent" style={{ width: "12%" }} />
            <i className="v2-meter-committed v2-grow" style={{ width: "18%", animationDelay: "1.2s" }} />
          </div>
        </div>
        <Row name="Monthly box" meta="Every month · reserved" amount="$35.00" delay={0.5} />
      </>
    );
  }
  if (index === 2) {
    return (
      <>
        <Row name="Monthly box" meta="In 3 days · recurring" amount="$35.00" delay={0.2} />
        <Row name="Preorder deposit" meta="In 9 days · hold" amount="$20.00" delay={0.8} />
        <Row name="Club fee" meta="In 2 weeks · recurring" amount="$10.00" delay={1.4} />
      </>
    );
  }
  return (
    <>
      <div className="v2-card v2-wish">
        <p className="v2-badge">Active grail</p>
        <h3 className="v2-wish-name">Your dream card</h3>
        <p className="v2-wish-price">$300.00</p>
        <div className="v2-progress">
          <i className="v2-grow" style={{ width: "60%", animationDelay: "0.8s" }} />
        </div>
        <p className="v2-row-meta">$180.00 reserved</p>
      </div>
      <Row name="Sold a spare" meta="Sale · goes to your grail" amount="+$40.00" delay={0.4} />
    </>
  );
}

/**
 * About 15 seconds, CSS only. The progress bar drives it, so pausing the
 * animation pauses the story. With reduced motion every scene shows, still.
 * Nothing is stored.
 */
export default function IntroPlayer() {
  const [scene, setScene] = useState(0);
  const [run, setRun] = useState(0);
  const [paused, setPaused] = useState(false);
  const [ended, setEnded] = useState(false);

  function show(index: number) {
    setScene(index);
    setRun((r) => r + 1);
    setEnded(false);
    setPaused(false);
  }

  function advance() {
    if (scene < SCENES.length - 1) show(scene + 1);
    else setEnded(true);
  }

  return (
    <div className="v2-intro" data-paused={paused}>
      <header className="v2-bar">
        <span className="v2-mark">
          pocket <span>money</span>
        </span>
        <Link href="/login" className="v2-link">
          Sign in
        </Link>
      </header>

      <main className="v2-main v2-narrow">
        <h1 className="v2-h1">A budget for your hobby money</h1>

        {SCENES.map((s, i) => (
          <section key={s.title} className="v2-scene" data-on={i === scene} aria-label={s.title}>
            <h2 className="v2-h2">{s.title}</h2>
            <p className="v2-empty">{s.text}</p>
            <div className="v2-stage" aria-hidden="true" key={i === scene ? run : 0}>
              <Scene index={i} />
            </div>
          </section>
        ))}

        <div className="v2-dots">
          {SCENES.map((s, i) => (
            <button key={s.title} type="button" aria-label={s.title} aria-current={i === scene} onClick={() => show(i)}>
              <span>
                {i === scene && <i key={run} onAnimationEnd={advance} />}
                {i < scene && <b />}
              </span>
            </button>
          ))}
        </div>

        <div className="v2-grid2 v2-controls">
          <button type="button" className="pm-btn" onClick={() => (ended ? show(0) : setPaused((p) => !p))}>
            {ended ? "Watch again" : paused ? "Play" : "Pause"}
          </button>
          <Link href="/signup" className="pm-btn">
            Skip
          </Link>
        </div>

        <Link href="/signup" className="pm-btn pm-btn-primary pm-btn-block">
          Create a free account
        </Link>
        <p className="v2-empty" style={{ textAlign: "center" }}>
          No bank linking. No ads. The examples above are made up.
        </p>
      </main>
    </div>
  );
}
