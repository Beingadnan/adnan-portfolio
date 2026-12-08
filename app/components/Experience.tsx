"use client";

import { useEffect, useRef, useState } from "react";
import { experience } from "../content";

/* Scroll-pinned experience: the section holds the screen while you scroll,
   one job per screen of scrolling. The rail fills, the counter ticks and the
   company wordmark builds letter by letter. Without script, or with reduced
   motion, every job is listed in order. */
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
    const read = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const len = el.offsetHeight - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (len || 1)));
      el.style.setProperty("--xp", p.toFixed(4));
      const i = Math.min(n - 1, Math.floor(p * n * 0.999));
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
    scrollTo({ top: el.offsetTop + ((i + 0.5) / n) * len, behavior: "smooth" });
  };

  return (
    <section
      ref={track}
      id="experience"
      className={`xp sec-rise${pinned ? " is-pinned" : ""}`}
      style={{ ["--n" as string]: n }}
      aria-labelledby="xp-head"
    >
      <div className="xp-stage">
        <aside className="xp-rail">
          <h2 id="xp-head" className="xp-title">Experience</h2>
          <div className="xp-count font-pixel" aria-hidden="true">
            <span className="xp-count-now" key={active}>{String(active + 1).padStart(2, "0")}</span>
            <span className="xp-count-of">/{String(n).padStart(2, "0")}</span>
          </div>
          <ol className="xp-steps">
            <i className="xp-fill" aria-hidden="true" />
            {experience.map((e, i) => (
              <li key={e.company} data-on={i === active || undefined} data-done={i < active || undefined}>
                <button type="button" onClick={() => go(i)} aria-current={i === active ? "step" : undefined}>
                  <span className="xp-step-years">{e.years.replace("-", " – ")}</span>
                  <span className="xp-step-name">{e.company}</span>
                </button>
              </li>
            ))}
          </ol>
        </aside>

        <div className="xp-panels">
          {experience.map((e, i) => (
            <article
              key={e.company}
              className="xp-panel"
              data-state={i === active ? "in" : i < active ? "past" : "next"}
              aria-hidden={pinned && i !== active ? true : undefined}
            >
              <div className="xp-meta">
                <span>{e.industry}</span>
                <span>{e.location}</span>
              </div>
              <h3 className="xp-name" aria-label={e.company} style={{ ["--len" as string]: e.company.length }}>
                {e.company.split("").map((ch, k) => (
                  <span key={k} aria-hidden="true" style={{ ["--k" as string]: k }}>{ch === " " ? " " : ch}</span>
                ))}
              </h3>
              <p className="xp-role">{e.role}</p>
              <div className="xp-body">
                {e.summary.map((s) => <p key={s}>{s}</p>)}
                <ul className="xp-tags" aria-label="Stack">
                  {e.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
