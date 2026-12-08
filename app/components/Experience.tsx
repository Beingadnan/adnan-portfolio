"use client";

import { useEffect, useRef, useState } from "react";
import { experience } from "../content";

/* Experience as a sticky list and a deck of cards. The section holds the
   screen while you scroll: on the left the company list slides so the current
   one sits in the light; on the right each job's card rises over the last,
   which sinks back into the deck. Without script, or with reduced motion,
   the cards are listed in order. */
export default function Experience() {
  const track = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const n = experience.length;

  useEffect(() => {
    const el = track.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setPinned(true);
    let raf = 0;
    let last = -1;
    const smooth = (t: number) => t * t * (3 - 2 * t);
    const read = () => {
      raf = 0;
      const len = el.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (len || 1)));
      // each job holds for a while, then the next slides in
      const seg = p * (n - 1);
      const k = Math.min(n - 2, Math.floor(seg));
      const f = seg - k;
      const pos = k + smooth(Math.min(1, Math.max(0, (f - 0.3) / 0.4)));
      el.style.setProperty("--pos", pos.toFixed(4));
      el.style.setProperty("--xp", p.toFixed(4));
      const i = Math.round(pos);
      if (i !== last) { last = i; setActive(i); }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(read); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    read();
    return () => { removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); };
  }, [n]);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const len = el.offsetHeight - innerHeight;
    scrollTo({ top: el.offsetTop + (i / (n - 1)) * len, behavior: "smooth" });
  };

  return (
    <section
      ref={track}
      id="experience"
      className={`xq${pinned ? " is-pinned" : ""}`}
      style={{ ["--n" as string]: n }}
      aria-labelledby="xq-head"
    >
      <div className="xq-stage">
        <p className="xq-side" aria-hidden="true">
          <span>Experience</span>
          <span>{experience[n - 1].years.split("-")[0]} – now</span>
        </p>

        <div className="xq-left">
          <h2 id="xq-head" className="xq-head">
            Where I&apos;ve <span className="font-pixel">shipped</span>
          </h2>
          <div className="xq-window">
            <ol className="xq-list">
              {experience.map((e, i) => (
                <li key={e.company} style={{ ["--i" as string]: i }} data-on={i === active || undefined}>
                  <button type="button" onClick={() => go(i)} aria-current={i === active ? "step" : undefined}>
                    <span className="xq-li-year">{e.years.replace("-", " – ")}</span>
                    <span className="xq-li-name">{e.company}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="xq-progress" aria-hidden="true">
            <span className="font-pixel">{String(active + 1).padStart(2, "0")}</span>
            <i><b /></i>
            <span className="font-pixel">{String(n).padStart(2, "0")}</span>
          </div>
        </div>

        <div className="xq-deck">
          {experience.map((e, i) => (
            <article
              key={e.company}
              className="xq-card"
              style={{ ["--i" as string]: i }}
              aria-hidden={pinned && i !== active ? true : undefined}
            >
              <span className="xq-mark font-pixel" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <header className="xq-card-top">
                <span className="xq-num font-pixel">{String(i + 1).padStart(2, "0")}</span>
                <span>{e.industry}</span>
                <span>{e.location}</span>
              </header>
              <h3 className="xq-role">
                {e.role}
                <span>{e.company}</span>
              </h3>
              <div className="xq-body">
                {e.summary.map((s) => <p key={s}>{s}</p>)}
              </div>
              <ul className="xq-tags" aria-label="Stack">
                {e.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
