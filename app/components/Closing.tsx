"use client";

import { useEffect, useRef, useState } from "react";
import { person } from "../content";

const PHRASE = ["LET'S BUILD", "SOMETHING", "THAT HOLDS"];

/* Contact close: two tickers that run faster while you scroll, the email set
   large with a working copy button, big link rows and a live Gurugram clock. */
export default function Closing() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  const [inView, setInView] = useState(false);

  // live local time in Gurugram
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  // tickers: a steady drift plus a push from scroll speed
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.2 });
    io.observe(el);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => io.disconnect();
    let x = 0, v = 0, lastY = scrollY, raf = 0, visible = false;
    const vis = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    vis.observe(el);
    const loop = () => {
      const y = scrollY;
      v += ((y - lastY) * 0.6 - v) * 0.1;
      lastY = y;
      if (visible) {
        x -= 0.6 + Math.abs(v) * 0.5;
        el.style.setProperty("--tx", String(x % 1000));
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); vis.disconnect(); };
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${person.email}`;
    }
  };

  const row = (font: string) => (
    <div className={`ct-row ${font}`} aria-hidden="true">
      <div className="ct-row-track">
        {[0, 1, 2, 3].map((k) => (
          <span key={k}>{PHRASE.join(" ")}<i>✦</i></span>
        ))}
      </div>
    </div>
  );

  const links = [
    { label: "LinkedIn", sub: "adnan-khan-901324207", href: person.linkedin, ext: true },
    { label: "GitHub", sub: "Beingadnan", href: person.github, ext: true },
  ];

  return (
    <section className={`ct sec-rise${inView ? " is-in" : ""}`} id="contact" ref={root} aria-labelledby="ct-head">
      <h2 id="ct-head" className="visually-hidden">Contact: let&apos;s build something that holds</h2>

      <div className="ct-tickers">
        {row("ct-sans")}
        {row("ct-pixel font-pixel")}
      </div>

      <div className="ct-wrap">
        <div className="ct-top">
          <p className="ct-status"><i className="hx-dot" />Open to full-time roles from June 2027</p>
          <p className="ct-clock">Gurugram <span>{time ? `${time} IST` : "IST"}</span></p>
        </div>

        <div className="ct-mailrow">
          <a className="ct-mail" href={`mailto:${person.email}`}>
            <span className="ct-mail-in" data-text={person.email}>{person.email}</span>
          </a>
          <button type="button" className="ct-copy" onClick={copy} aria-live="polite">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <ul className="ct-links">
          {links.map((l, i) => (
            <li key={l.label} style={{ ["--i" as string]: i }}>
              <a href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <span className="ct-link-label">{l.label}</span>
                <span className="ct-link-sub">{l.sub}</span>
                <svg className="ct-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </a>
            </li>
          ))}
        </ul>

        <div className="ct-foot">
          <p>{person.name} &copy; 2026. Built with Next.js and three.js.</p>
          <p>Polaris School of Technology &bull; B.Tech CSE &bull; 2023–2027</p>
          <a href="#about" className="ct-top-link">Back to top ↑</a>
        </div>
      </div>
    </section>
  );
}
