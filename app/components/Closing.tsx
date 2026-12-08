"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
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

  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const msg = String(f.get("message") || "").trim();
    const subject = name ? `Hello from ${name}` : "Hello from your portfolio";
    window.location.href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(msg)}`;
  };

  const Icon = ({ d }: { d: string }) => (
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
  );

  return (
    <section className={`ct sec-rise${inView ? " is-in" : ""}`} id="contact" ref={root} aria-labelledby="ct-head">
      <div className="ct-tickers" aria-hidden="true">
        {row("ct-sans")}
        {row("ct-pixel font-pixel")}
      </div>

      <div className="ct-wrap">
        <div className="ct-card">
          <i className="ct-corner" data-c="tl" aria-hidden="true" /><i className="ct-corner" data-c="tr" aria-hidden="true" />
          <i className="ct-corner" data-c="bl" aria-hidden="true" /><i className="ct-corner" data-c="br" aria-hidden="true" />

          <div className="ct-info">
            <p className="ct-status"><i className="hx-dot" />Open to full-time roles from June 2027</p>
            <h2 id="ct-head" className="ct-h">Get in touch</h2>
            <p className="ct-lead">Hiring for a backend or full-stack role, or want to talk about a project? Send me a note.</p>

            <ul className="ct-items">
              <li className="ct-item-mail">
                <span className="ct-ic"><Icon d="M4 6h16v12H4zM4 7l8 6 8-6" /></span>
                <span className="ct-it">
                  <span className="ct-k">Email</span>
                  <a href={`mailto:${person.email}`} className="ct-v ct-v--mail">{person.email.split("@")[0]}<wbr />@{person.email.split("@")[1]}</a>
                </span>
                <button type="button" className="ct-copy" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
              </li>
              <li>
                <span className="ct-ic"><Icon d="M6 10v8M6 6.5v.01M10 18v-8M10 13.5c0-2 1.3-3.5 3.2-3.5S16 11.2 16 13v5" /></span>
                <span className="ct-it">
                  <span className="ct-k">LinkedIn</span>
                  <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="ct-v">adnan-khan-901324207</a>
                </span>
              </li>
              <li>
                <span className="ct-ic"><Icon d="M9 19c-4 1.3-4-2-6-2.5M15 21v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.3 4.3 0 0 0-.1-3.2s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C6.6 2.8 5.6 3.1 5.6 3.1a4.3 4.3 0 0 0-.1 3.2A4.6 4.6 0 0 0 4.2 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></span>
                <span className="ct-it">
                  <span className="ct-k">GitHub</span>
                  <a href={person.github} target="_blank" rel="noopener noreferrer" className="ct-v">Beingadnan</a>
                </span>
              </li>
              <li>
                <span className="ct-ic"><Icon d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" /></span>
                <span className="ct-it">
                  <span className="ct-k">Based in</span>
                  <span className="ct-v">{person.place} <em>{time ? `${time} IST` : "IST"}</em></span>
                </span>
              </li>
            </ul>
          </div>

          <form className="ct-form" onSubmit={send}>
            <label>
              <span>Your name</span>
              <input name="name" autoComplete="name" maxLength={80} />
            </label>
            <label>
              <span>Message</span>
              <textarea name="message" rows={6} maxLength={2000} required placeholder="Role, team, or what you'd like to build" />
            </label>
            <button type="submit" className="ct-send">Send message</button>
            <p className="ct-note">Opens your email app with the message filled in. Nothing is stored on this site.</p>
          </form>
        </div>

        <div className="ct-foot">
          <p>{person.name} &copy; 2026. Built with Next.js and three.js.</p>
          <p>Polaris School of Technology &bull; B.Tech CSE &bull; 2023–2027</p>
          <a href="#about" className="ct-top-link">Back to top ↑</a>
        </div>
      </div>
    </section>
  );
}
