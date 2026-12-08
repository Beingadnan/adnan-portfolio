"use client";

import { useEffect } from "react";
import * as THREE from "three";
import { person, work } from "../content";

/* Video Ribbon: the MotionSites "Vante" scroll hero, ported verbatim into React.
   Changes from the spec: the videos are Adnan's own work, a grid card opens its site,
   and everything is torn down on unmount. */
export default function Ribbon() {
  useEffect(() => {
    const WORK = work.map((w) => [w.title, w.src] as const);
    const $ = (id: string) => document.getElementById(id)!;
    const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const mix = (a: number, b: number, t: number) => a + (b - a) * t;
    const ease = (t: number) => t * t * (3 - 2 * t);
    const out = (t: number) => 1 - (1 - t) ** 3;
    const span = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

    /* ---------- renderer ---------- */
    const canvas = $("gl") as HTMLCanvasElement;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setClearColor(0, 0);
    renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    const scene = new THREE.Scene();
    const FOV = 35, camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 100);

    /* ---------- ribbon path ---------- */
    let path: THREE.CatmullRomCurve3, PATH_L = 1;
    const SAMPLES = 1200, pathP: THREE.Vector3[] = [], pathT: THREE.Vector3[] = [];
    const PH0 = -1.5, PH1 = Math.PI * 2 + 1.35;
    function buildPath() {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 160; i++) {
        const t = i / 160, ph = mix(PH0, PH1, t), cs = Math.cos(ph), u = 2 * t - 1;
        const depth = cs > 0 ? 7.6 + 16.4 * cs ** 0.9 : 7.6 + 2.2 * cs;
        const edge = 0.84 + 0.5 * span(0.14 - t, 0, 0.14) + 0.8 * span(t, 0.84, 1);
        pts.push(new THREE.Vector3(edge * Math.sin(ph) * depth * 0.561, 0.5 * Math.sign(u) * Math.abs(u) ** 1.4 * depth * 0.63, -depth));
      }
      path = new THREE.CatmullRomCurve3(pts, false, "centripetal");
      path.arcLengthDivisions = 1500;
      PATH_L = path.getLength(); pathP.length = pathT.length = 0;
      for (let i = 0; i <= SAMPLES; i++) { const u = i / SAMPLES; pathP.push(path.getPointAt(u)); pathT.push(path.getTangentAt(u)); }
    }
    const at = (s: number, op: THREE.Vector3, ot: THREE.Vector3) => {
      const f = clamp(s / PATH_L) * SAMPLES, i = Math.min(SAMPLES - 1, Math.floor(f)), k = f - i;
      op.lerpVectors(pathP[i], pathP[i + 1], k); ot.lerpVectors(pathT[i], pathT[i + 1], k).normalize();
    };

    /* ---------- cards ---------- */
    const CARD_W = 2.1, CARD_H = 1.32, GAP = 0.03, STEP = CARD_W + GAP, NX = 28, NY = 3;
    const vs = `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`;
    const fs = `uniform sampler2D map;uniform vec2 cover;uniform float aspect,ready,radius;varying vec2 vUv;
void main(){
  vec2 q=(abs(vUv-.5)-.5)*vec2(aspect,1.)+radius;
  float d=length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
  float px=fwidth(d),a=1.-smoothstep(-px,px,d);
  if(a<.01)discard;
  vec2 uv=vUv;if(!gl_FrontFacing)uv.x=1.-uv.x;
  vec3 c=mix(vec3(.075),texture2D(map,(uv-.5)*cover+.5).rgb,ready);
  float edge=smoothstep(-.012-px,-.012,d);
  gl_FragColor=vec4(mix(c,vec3(1.),edge*.1),a);
}`;
    type Rect = { x: number; y: number; w: number; h: number; vw: number; vh: number; c: number; r: number };
    type Card = { i: number; title: string; v: HTMLVideoElement; tex: THREE.VideoTexture; geo: THREE.PlaneGeometry; mat: THREE.ShaderMaterial; mesh: THREE.Mesh; rect: Rect | null };
    const cards: Card[] = WORK.map(([title, src], i) => {
      const v = document.createElement("video");
      Object.assign(v, { crossOrigin: "anonymous", muted: true, loop: true, playsInline: true, preload: "auto", src });
      v.setAttribute("playsinline", "");
      const tex = new THREE.VideoTexture(v);
      tex.colorSpace = THREE.NoColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = false;
      const geo = new THREE.PlaneGeometry(1, 1, NX, NY);
      const mat = new THREE.ShaderMaterial({ vertexShader: vs, fragmentShader: fs, transparent: true, side: THREE.DoubleSide,
        uniforms: { map: { value: tex }, cover: { value: new THREE.Vector2(1, 1) }, aspect: { value: CARD_W / CARD_H }, ready: { value: 0 }, radius: { value: 0.018 } } });
      const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false; scene.add(mesh);
      const c: Card = { i, title, v, tex, geo, mat, mesh, rect: null };
      v.addEventListener("loadeddata", () => {
        const va = v.videoWidth / v.videoHeight, ca = CARD_W / CARD_H;
        mat.uniforms.cover.value.set(va > ca ? ca / va : 1, va > ca ? 1 : va / ca);
        mat.uniforms.ready.value = 1;
      });
      return c;
    });

    /* ---------- layout ---------- */
    const GZ = 8;
    let W = 1, H = 1, asp = 1, cols = 3, rows = 2, tanH = 0.3153;
    function resize() {
      W = innerWidth; H = innerHeight; asp = W / H;
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false);
      camera.aspect = asp; camera.fov = asp < 16 / 9 ? Math.atan(0.561 / asp) * 360 / Math.PI : FOV; camera.updateProjectionMatrix();
      tanH = Math.tan(camera.fov * Math.PI / 360);
      cols = asp < 0.9 ? 2 : 3; rows = asp < 0.9 ? 3 : 2;
    }
    addEventListener("resize", resize); resize(); buildPath();
    function grid(i: number): Rect {
      const vh = 2 * GZ * tanH, vw = vh * asp, gw = vw * (cols === 3 ? 0.74 : 0.88), gap = gw * 0.017;
      const cw = (gw - gap * (cols - 1)) / cols, ch = cw / (CARD_W / CARD_H), gh = ch * rows + gap * 1.6 * (rows - 1);
      const c = i % cols, r = Math.floor(i / cols);
      return { x: -gw / 2 + cw / 2 + c * (cw + gap), y: gh / 2 - ch / 2 - r * (ch + gap * 1.6), w: cw, h: ch, vw, vh, c, r };
    }

    /* ---------- scroll ---------- */
    let target = 0, p = 0, raf = 0;
    const track = $("track");
    const readScroll = () => { const r = track.getBoundingClientRect(); target = clamp(-r.top / (track.offsetHeight - innerHeight)); };
    addEventListener("scroll", readScroll, { passive: true }); readScroll();

    /* ---------- pose ---------- */
    const op = new THREE.Vector3(), ot = new THREE.Vector3(), up = new THREE.Vector3(), Y = new THREE.Vector3(0, 1, 0), vp = new THREE.Vector3();
    function poseRibbon(c: Card, head: number) {
      const pos = c.geo.attributes.position, centre = head - c.i * STEP;
      for (let iy = 0; iy <= NY; iy++) for (let ix = 0; ix <= NX; ix++) {
        const k = iy * (NX + 1) + ix, lu = ix / NX - 0.5, lv = 0.5 - iy / NY;
        at(centre + lu * CARD_W, op, ot);
        up.copy(Y).addScaledVector(ot, -Y.dot(ot)).normalize();
        vp.copy(op).addScaledVector(up, lv * CARD_H);
        pos.setXYZ(k, vp.x, vp.y, vp.z);
      }
      pos.needsUpdate = true;
    }
    function poseGrid(c: Card, q: number) {
      const g = grid(c.i), pos = c.geo.attributes.position;
      const dx = (g.c - (cols - 1) / 2) * 1.2, dy = g.r < rows / 2 ? 1 : -1;
      const ox = dx * g.vw * 0.62 * (1 - q), oy = dy * g.vh * (g.c === 1 ? 0.95 : 0.34) * (1 - q), tilt = (1 - q) * 0.22 * (g.c - 1 || 0.5) * dy;
      const cs = Math.cos(tilt), sn = Math.sin(tilt);
      for (let iy = 0; iy <= NY; iy++) for (let ix = 0; ix <= NX; ix++) {
        const k = iy * (NX + 1) + ix, x = (ix / NX - 0.5) * g.w, y = (0.5 - iy / NY) * g.h;
        pos.setXYZ(k, g.x + ox + x * cs - y * sn, g.y + oy + x * sn + y * cs, -GZ - (1 - q) * 0.6 * Math.sin(ix / NX * Math.PI));
      }
      pos.needsUpdate = true;
      c.rect = g;
    }

    const RIB_A = 0.14, RIB_B = 0.63;
    const l1 = $("l1"), l2 = $("l2"), cap = $("cap"), rule = $("rule");
    function render() {
      const pp = p;
      const rise = 0;
      const run = mix(0, 76, span(pp, 0.02, 0.58));
      l1.style.transform = `translate3d(${run}vw,${rise * 34}vh,0)`;
      l2.style.transform = `translate3d(${-run}vw,${rise * 34}vh,0)`;
      const capA = 1 - span(pp, 0.52, 0.57);
      cap.style.opacity = String(capA); cap.style.transform = `translate(-50%,calc(-50% + ${rise * 34}vh))`;
      rule.style.transform = `scaleX(${ease(span(pp, 0.72, 0.86))})`;
      const pr = span(pp, RIB_A, RIB_B), head = mix(0, PATH_L + cards.length * STEP, pr);
      for (const c of cards) {
        const s = head - c.i * STEP, end = PATH_L - CARD_W;
        if (s < end) {
          c.mesh.visible = s > CARD_W; c.rect = null;
          if (c.mesh.visible) poseRibbon(c, head);
        } else if (c.i < cols * rows) {
          const st = mix(RIB_A, RIB_B, (end + c.i * STEP) / (PATH_L + cards.length * STEP)), q = out(span(pp, st, st + 0.13));
          c.mesh.visible = q > 0.001;
          if (c.mesh.visible) poseGrid(c, q);
        } else { c.mesh.visible = false; c.rect = null; }
      }
      renderer.render(scene, camera);
    }

    /* ---------- hover + click (open the site) ---------- */
    const stage = $("stage"), nameEl = $("name");
    const hitAt = (e: PointerEvent | MouseEvent) => {
      let hit: Card | null = null;
      if (p > 0.86) {
        const nx = e.clientX / W - 0.5, ny = 0.5 - e.clientY / H;
        for (const c of cards) { const g = c.rect; if (!g) continue; const x = nx * g.vw, y = ny * g.vh; if (Math.abs(x - g.x) < g.w / 2 && Math.abs(y - g.y) < g.h / 2) hit = c; }
      }
      return hit;
    };
    const onMove = (e: PointerEvent) => {
      const hit = hitAt(e);
      nameEl.style.opacity = hit ? "1" : "0";
      stage.style.cursor = hit ? "pointer" : "";
      if (hit) { nameEl.textContent = hit.title + "  ↗"; nameEl.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 16}px)`; }
    };
    const onClick = (e: MouseEvent) => { const hit = hitAt(e); if (hit) window.open(work[hit.i].url, "_blank", "noopener,noreferrer"); };
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("click", onClick);

    /* ---------- loop (sleeps while the ribbon is off screen) ---------- */
    let onScreen = true;
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; }, { threshold: 0 });
    io.observe(track);
    function loop() {
      if (onScreen) {
        p += (target - p) * 0.09;
        if (Math.abs(target - p) < 0.00005) p = target;
        for (const c of cards) {
          if (c.mesh.visible && c.v.paused) c.v.play().catch(() => {});
          else if (!c.mesh.visible && !c.v.paused) c.v.pause();
        }
        render();
      } else {
        for (const c of cards) if (!c.v.paused) c.v.pause();
      }
      raf = requestAnimationFrame(loop);
    }
    loop();

    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      removeEventListener("resize", resize); removeEventListener("scroll", readScroll);
      stage.removeEventListener("pointermove", onMove); stage.removeEventListener("click", onClick);
      for (const c of cards) { c.v.pause(); c.v.removeAttribute("src"); c.v.load(); c.tex.dispose(); c.geo.dispose(); c.mat.dispose(); }
      renderer.dispose();
    };
  }, []);

  return (
    <div id="track" className="vr">
      <section className="stage" id="stage" aria-labelledby="work-head">
        <span id="work" className="vr-anchor" />
        <h2 id="work-head" aria-label="Built to scale">
          <div className="hl" id="l1" aria-hidden="true"><span>BUILT TO</span></div>
          <div className="hl" id="l2" aria-hidden="true"><span>SCALE</span></div>
        </h2>
        <div id="cap">Live sites and backend systems, shipped to production.</div>
        <div id="rule" />
        <canvas id="gl" aria-hidden="true" />
        <header className="vr-head" id="vr-head">
          <span>Selected work <s>({String(work.length).padStart(2, "0")})</s></span>
          <span className="vr-scroll">Scroll <i aria-hidden="true" /></span>
        </header>
        <footer className="bot">
          <p>Sites I built and backend systems I designed. Scroll, then click a card to open it.</p>
          <div className="mid">BACKEND<s>/</s>FRONTEND<s>/</s>KAFKA<s>/</s>CLOUD</div>
          <a className="r" href={person.linkedin} target="_blank" rel="noopener noreferrer">VIEW LINKEDIN</a>
        </footer>
        <div id="name" aria-hidden="true" />
        <ul className="visually-hidden">
          {work.map((w) => <li key={w.src}><a href={w.url} target="_blank" rel="noopener noreferrer">{w.title}</a></li>)}
        </ul>
      </section>
    </div>
  );
}
