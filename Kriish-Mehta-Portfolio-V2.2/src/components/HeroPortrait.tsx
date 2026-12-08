"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Photo } from "@/data/portfolio";
import { gsap } from "@/animations/gsap";

type Particle = { x: number; y: number; dx: number; dy: number; phase: number; color: string; alpha: number };
const clamp = (x: number) => Math.max(0, Math.min(1, x));
export default function HeroPortrait({ photo }: { photo: Photo }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLButtonElement>(null);
  const crisp = useRef<HTMLSpanElement>(null);
  const pinnedRef = useRef(false);
  const hoverRef = useRef(false);
  const [ready, setReady] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [failed, setFailed] = useState(false);
  const progress = useRef(0);
  const pointer = useRef({ x: -9999, y: -9999 });
  useEffect(() => {
    if (!canvas.current || !frame.current) return;
    const el = canvas.current, host = frame.current;
    const ctx = el.getContext("2d", { alpha: true });
    if (!ctx) { setFailed(true); return; }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");
    let alive = true, loaded = false, visible = false, running = false, w = 0, h = 0, dpr = 1, spacing = 4;
    let particles: Particle[] = [];
    const img = new window.Image();
    const off = document.createElement("canvas");
    const sample = off.getContext("2d", { willReadFrequently: true });
    if (!sample) { setFailed(true); return; }
    let phase = 0;
    function rebuild() {
      if (!loaded || !alive || !ctx || !sample) return;
      const rect = host.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width)); h = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      el.width = Math.round(w * dpr); el.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Cap particle budget to ~7k desktop and ~2.8k mobile.
      const budget = coarse.matches || w < 450 ? 2800 : 7200;
      spacing = Math.max(3, Math.sqrt(w * h / budget));
      const cols = Math.max(1, Math.round(w / spacing)); const rows = Math.max(1, Math.round(h / spacing));
      off.width = cols; off.height = rows;
      const ratio = Math.max(cols / img.width, rows / img.height);
      sample.drawImage(img, (cols - img.width * ratio) / 2, (rows - img.height * ratio) / 2, img.width * ratio, img.height * ratio);
      let pixels: Uint8ClampedArray;
      try { pixels = sample.getImageData(0, 0, cols, rows).data; } catch { setFailed(true); stop(); return; }
      particles = [];
      const rand = (i: number) => { const n = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return n - Math.floor(n); };
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
        const index = (y * cols + x) * 4; const r = pixels[index], g = pixels[index + 1], b = pixels[index + 2];
        const lum = r * .2126 + g * .7152 + b * .0722;
        // Suppress dim studio background in the scattered state. Full photo fades in on hover.
        if (lum < 39 && rand(index) < .72) continue;
        const a = rand(index + 4) * Math.PI * 2; const radius = Math.pow(rand(index + 9), .65) * Math.min(w, h) * .20;
        particles.push({ x: (x + .5) * w / cols, y: (y + .5) * h / rows, dx: Math.cos(a) * radius, dy: Math.sin(a) * radius, phase: rand(index + 3) * 6.28, color: `rgb(${r},${g},${b})`, alpha: .40 + lum / 425 });
      }
      setReady(true); render(0, 16.7);
    }
    function render(_time: number, deltaMs: number) {
      if (!ctx || !loaded || !w || !h || !alive) return;
      const reveal = reduced.matches || pinnedRef.current || hoverRef.current;
      const target = reveal ? 1 : 0;
      const dt = Math.min(50, deltaMs || 16.7);
      progress.current += (target - progress.current) * (1 - Math.exp(-dt / 155));
      const p = progress.current; phase += dt * .0009;
      const sharp = clamp((p - .79) / .17);
      if (crisp.current) crisp.current.style.opacity = String(reduced.matches ? 1 : sharp);
      ctx.clearRect(0, 0, w, h);
      if (sharp > .995 || reduced.matches) return;
      const scatter = 1 - p; const size = spacing * (.52 + p * .55);
      // One Canvas 2D surface, no thousands of DOM nodes or state updates per frame.
      for (const dot of particles) {
        const drift = Math.sin(phase + dot.phase) * scatter * 3.5;
        let x = dot.x + dot.dx * scatter + drift, y = dot.y + dot.dy * scatter + Math.cos(phase + dot.phase) * scatter * 2.5;
        if (!reveal) {
          const ax = x - pointer.current.x, ay = y - pointer.current.y; const distance = ax * ax + ay * ay;
          if (distance > 1 && distance < 65 * 65) { const pull = (1 - Math.sqrt(distance) / 65) * 0.35; x += ax * pull; y += ay * pull; }
        }
        ctx.fillStyle = dot.color; ctx.globalAlpha = (.74 + .26 * p) * dot.alpha * (1 - sharp); ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;
    }
    function start() { if (!running && visible && loaded && !reduced.matches && !document.hidden) { running = true; gsap.ticker.add(render); } }
    function stop() { if (running) { gsap.ticker.remove(render); running = false; } }
    function sync() { if (reduced.matches) { stop(); progress.current = 1; if (crisp.current) crisp.current.style.opacity = "1"; ctx?.clearRect(0, 0, w, h); } else if (visible && !document.hidden) start(); else stop(); }
    img.onload = () => { if (!alive) return; loaded = true; rebuild(); sync(); };
    img.onerror = () => { if (alive) setFailed(true); };
    const ro = new ResizeObserver(rebuild); ro.observe(host);
    const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { rootMargin: "80px" }); io.observe(host);
    reduced.addEventListener("change", sync); document.addEventListener("visibilitychange", sync);
    img.src = photo.src;
    return () => { alive = false; stop(); ro.disconnect(); io.disconnect(); reduced.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, [photo.src]);
  return (
    <button type="button" ref={frame} className={`portrait-trigger ${ready && !failed ? "is-ready" : ""}`} aria-label="Reveal Kriish's portrait. Press to keep it assembled." aria-pressed={pinned}
      onPointerEnter={(e) => { if(e.pointerType !== "touch") hoverRef.current = true; }}
      onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top }; }}
      onPointerLeave={() => { hoverRef.current = false; pointer.current = { x: -9999, y: -9999 }; }}
      onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) hoverRef.current = true; }} onBlur={() => { hoverRef.current = false; }}
      onClick={() => { pinnedRef.current = !pinnedRef.current; setPinned(pinnedRef.current); }}>
      <span className="portrait-crisp" ref={crisp}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 700px) 85vw, (max-width: 1200px) 47vw, 550px" priority unoptimized /></span>
      <canvas ref={canvas} aria-hidden="true" className="portrait-canvas" />
      <span className="frame-corner top-left"/><span className="frame-corner top-right"/><span className="frame-corner bottom-left"/><span className="frame-corner bottom-right"/>
      <span className="portrait-hint"><span className="status-dot"/>{pinned ? "FRAME LOCKED / TAP TO RELEASE" : "HOVER OR TAP TO ASSEMBLE"}</span>
    </button>
  );
}
