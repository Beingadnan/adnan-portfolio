"use client";

import { useEffect, useRef, useState } from "react";
import { person, stack } from "../content";
import Mark from "./Mark";

const LINKS = [
  { label: "WORK", href: "#work" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "GITHUB", href: person.github, ext: true },
  { label: "CONTACT", href: "#contact" },
];

const SLICES = 7;

const MenuIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M4 7h16M4 17h16" /></svg>
);
const XIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
);

/* letters that flip up one by one */
function Flip({ text, from, className }: { text: string; from: number; className?: string }) {
  return (
    <span className={`hx-flip ${className ?? ""}`} aria-hidden="true">
      {text.split("").map((ch, i) => (
        <span key={i} style={{ ["--d" as string]: `${from + i * 70}ms` }}>{ch}</span>
      ))}
    </span>
  );
}

/* the cut-out, revealed in vertical slices; a colour copy fades in as you scroll */
function SlicedPortrait() {
  return (
    <div className="hx-slices" aria-hidden="true">
      {Array.from({ length: SLICES }, (_, i) => (
        <div
          key={i}
          className="hx-slice"
          style={{
            ["--i" as string]: i,
            clipPath: `inset(0 ${((SLICES - i - 1) / SLICES) * 100}% 0 ${(i / SLICES) * 100}%)`,
          }}
        >
          <picture>
            <source media="(max-width: 1023px)" srcSet="/person-640.webp" />
            { }
            <img className="hx-img hx-img--mono" src="/person.webp" alt="" width={1100} height={1075} fetchPriority={i === 3 ? "high" : "auto"} />
          </picture>
          <picture>
            <source media="(max-width: 1023px)" srcSet="/person-color-640.webp" />
            { }
            <img className="hx-img hx-img--color" src="/person-color.webp" alt="" width={1100} height={1075} loading="lazy" />
          </picture>
        </div>
      ))}
    </div>
  );
}

export default function Intro() {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  // scroll progress through the pinned hero (--s) and a little pointer drift (--mx, --my)
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, last = -1;
    const onMove = (e: PointerEvent) => { tx = (e.clientX / innerWidth - 0.5) * 2; ty = (e.clientY / innerHeight - 0.5) * 2; };
    const loop = () => {
      const len = el.offsetHeight - innerHeight;
      const s = Math.min(1, Math.max(0, scrollY / (len || 1)));
      if (s !== last) { el.style.setProperty("--s", s.toFixed(4)); last = s; }
      if (!reduced) {
        x += (tx - x) * 0.06; y += (ty - y) * 0.06;
        el.style.setProperty("--mx", x.toFixed(3));
        el.style.setProperty("--my", y.toFixed(3));
      }
      raf = requestAnimationFrame(loop);
    };
    if (!reduced) addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); };
  }, []);

  return (
    <section className="hx" id="about" ref={root} aria-labelledby="hx-head">
      <div className="hx-stage">
        <p id="hx-name" className="visually-hidden">Md Adnan Khan</p>
        <div className="hx-back" aria-hidden="true">
          <span className="hx-n1"><Flip text="ADNAN" from={250} /></span>
          <span className="hx-n2"><Flip text="KHAN" from={450} className="font-pixel hx-px" /></span>
        </div>

        <div className="hx-person"><SlicedPortrait /></div>

        <header className="hx-nav">
          <a className="hx-brand" href="#about" aria-label={`${person.name}, home`}><Mark size={22} /><span>ADNAN KHAN</span></a>
          <nav className="hx-links" aria-label="Main">
            {LINKS.map((l) => (
              <a key={l.label} href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>
            ))}
          </nav>
          <button type="button" className="hx-burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><MenuIcon /></button>
        </header>

        <div className="hx-foot">
          <div className="hx-foot-l hx-fade" style={{ ["--d" as string]: "1000ms" }}>
            <p className="hx-kicker"><i className="hx-dot" />Full-stack &amp; backend engineer, Gurugram</p>
            <h1 id="hx-head" className="hx-tag">I build <span className="font-pixel hx-tpx">backends</span> that <span className="font-pixel hx-tpx">scale</span>.</h1>
            <p className="hx-sub">Multi-tenant APIs, job queues, event pipelines and websites people use every day. Open to full-time roles from June 2027.</p>
          </div>
          <div className="hx-actions hx-fade" style={{ ["--d" as string]: "1150ms" }}>
            <a className="hx-btn hx-btn--solid" href="#work">SEE THE WORK</a>
            <a className="hx-btn" href={`mailto:${person.email}`}>EMAIL ME</a>
          </div>
        </div>

        <a className="hx-next" href="#work" aria-label="Scroll to the work">
          <span>Selected work</span><i aria-hidden="true" />
        </a>

        <div className="hx-ticker hx-fade" style={{ ["--d" as string]: "1250ms" }} aria-label="Stack">
          <div className="hx-track">
            {[0, 1].map((k) => (
              <ul key={k} aria-hidden={k === 1}>
                {stack.map((s) => <li key={s}>{s}</li>)}
              </ul>
            ))}
          </div>
        </div>
      </div>

      <div className={`hx-menu${open ? " is-open" : ""}`} aria-hidden={!open} role="dialog" aria-label="Menu">
        <div className="hx-menu-head">
          <Mark size={22} />
          <button type="button" className="hx-burger" aria-label="Close menu" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}><XIcon /></button>
        </div>
        <nav className="hx-menu-nav" aria-label="Mobile">
          {LINKS.map((l, i) => (
            <a key={l.label} href={l.href} tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
              {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>
          ))}
        </nav>
      </div>
    </section>
  );
}
