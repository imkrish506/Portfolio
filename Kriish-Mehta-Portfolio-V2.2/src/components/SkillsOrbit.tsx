"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/animations/gsap";
import { orbitPose, wrapIndex, shortestStep } from "@/lib/orbit";
import { Icon } from "./Icons";
import type { Skill } from "@/data/portfolio";

export default function SkillsOrbit({ skills }: { skills: Skill[] }) {
  const viewport = useRef<HTMLDivElement>(null);
  const nodes = useRef<Array<HTMLButtonElement | null>>([]);
  const state = useRef({ position: 0 });
  const activeRef = useRef(0);
  const auto = useRef(true);
  const hover = useRef(false);
  const focusWithin = useRef(false);
  const dragging = useRef(false);
  const dragStart = useRef({ x: 0, position: 0, moved: false });
  const lastDragEnd = useRef(0);
  const tween = useRef<ReturnType<typeof gsap.to> | null>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [enhanced, setEnhanced] = useState(false);
  const [reduced, setReduced] = useState(false);
  const count = skills.length;

  function go(index: number) {
    if (!count) return;
    tween.current?.kill();
    if (reduced) { state.current.position = index; const i = wrapIndex(Math.round(index), count); activeRef.current = i; setActive(i); const node = nodes.current[i]; if (node && viewport.current) viewport.current.scrollLeft = node.offsetLeft - (viewport.current.clientWidth - node.offsetWidth) / 2; return; }
    tween.current = gsap.to(state.current, { position: index, duration: .66, ease: "power3.out", overwrite: true, onComplete: () => { tween.current = null; } });
  }
  function step(direction: number) { go(Math.round(state.current.position) + direction); }
  function select(i: number) { const current = Math.round(state.current.position); go(current + shortestStep(wrapIndex(current, count), i, count)); }

  useEffect(() => {
    const el = viewport.current;
    if (!el || !count) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    let radiusX = 0, radiusY = 0, visible = false, running = false;
    const update = () => { radiusX = Math.min(el.clientWidth * .39, 530); radiusY = el.clientWidth < 620 ? 51 : 94; render(0, 0); };
    const render = (_time: number, delta: number) => {
      if (auto.current && !mq.matches && !hover.current && !focusWithin.current && !dragging.current && !tween.current && visible) {
        state.current.position += Math.min(delta, 48) * .00022; // ~4.5 sec per card, endless loop
      }
      const idx = wrapIndex(Math.round(state.current.position), count);
      if (activeRef.current !== idx) { activeRef.current = idx; setActive(idx); }
      nodes.current.forEach((node, i) => {
        if (!node) return;
        const p = orbitPose(i, state.current.position, count, radiusX, radiusY);
        node.style.transform = `translate(-50%, -50%) translate3d(${p.x.toFixed(2)}px,${p.y.toFixed(2)}px,0) rotateY(${p.rotation.toFixed(2)}deg) scale(${p.scale.toFixed(3)})`;
        node.style.opacity = p.opacity.toFixed(3);
        node.style.zIndex = String(Math.round(p.depth * 100));
        node.style.pointerEvents = p.depth > .51 ? "auto" : "none";
      });
    };
    const stop = () => { if (running) { gsap.ticker.remove(render); running = false; } };
    const sync = () => {
      setReduced(mq.matches);
      if (mq.matches) { tween.current?.kill(); tween.current = null; stop(); return; }
      if (visible && !document.hidden && !running) { running = true; gsap.ticker.add(render); } else if (!visible || document.hidden) stop();
      render(0, 0);
    };
    const resize = new ResizeObserver(update); resize.observe(el);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }, { rootMargin: "120px" }); observer.observe(el);
    mq.addEventListener("change", sync); document.addEventListener("visibilitychange", sync);
    update(); setEnhanced(true); sync();
    return () => { stop(); tween.current?.kill(); tween.current = null; resize.disconnect(); observer.disconnect(); mq.removeEventListener("change", sync); document.removeEventListener("visibilitychange", sync); };
  }, [count]);

  const toggle = () => { auto.current = !auto.current; setPaused(!auto.current); };
  if (!count) return null;
  const selectedIndex = wrapIndex(active, count);
  const selected = skills[selectedIndex];
  return (
    <div className={`orbit ${enhanced && !reduced ? "orbit-enhanced" : "orbit-static"}`} role="region" aria-roledescription="carousel" aria-label="Skills carousel" onFocusCapture={() => { focusWithin.current = true; }} onBlurCapture={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) focusWithin.current = false; }}>
      <div className="orbit-track" ref={viewport}
        onPointerEnter={() => { hover.current = true; }} onPointerLeave={(e) => { hover.current = false; if (!e.currentTarget.hasPointerCapture(e.pointerId)) dragging.current = false; }}
        onKeyDown={e => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); step(e.key === "ArrowRight" ? 1 : -1); } }}
        onPointerDown={e => { if (reduced || e.button !== 0) return; dragging.current = true; dragStart.current = { x: e.clientX, position: state.current.position, moved: false }; tween.current?.kill(); tween.current = null; }}
        onPointerMove={e => { if (!dragging.current || reduced) return; const dx = e.clientX - dragStart.current.x; if (Math.abs(dx) > 9) { dragStart.current.moved = true; if (!e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.setPointerCapture(e.pointerId); state.current.position = dragStart.current.position - dx / 115; } }}
        onPointerUp={() => { if (!dragging.current) return; dragging.current = false; if (dragStart.current.moved) { lastDragEnd.current = Date.now(); go(Math.round(state.current.position)); } }}
        onPointerCancel={() => { dragging.current = false; }} onLostPointerCapture={() => { dragging.current = false; }}
        onWheel={e => { if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && !reduced) { tween.current?.kill(); tween.current = null; state.current.position += Math.max(-.35, Math.min(.35, e.deltaX / 300)); } }}>
        <div className="orbit-rings" aria-hidden="true"><span/><span/><span/></div>
        <span className="orbit-label mono" aria-hidden="true">ORBIT / {String(count).padStart(2, "0")} CAPABILITIES</span>
        {skills.map((skill, i) => <button key={skill.title} type="button" ref={node => { nodes.current[i] = node; }} className={`skill-card ${selectedIndex === i ? "is-active" : ""}`} tabIndex={enhanced && !reduced && selectedIndex !== i ? -1 : 0} aria-label={`${skill.title}, ${i + 1} of ${count}`} aria-pressed={selectedIndex === i} onClick={() => { if(Date.now() - lastDragEnd.current > 300) select(i); }}>
          <span className="skill-card-top mono"><span>{String(i+1).padStart(2,"0")}</span><Icon name="diagonal" width="15" height="15"/></span>
          <Icon name={skill.icon} className="skill-icon" width="38" height="38"/>
          <span className="skill-card-title">{skill.title}</span><span className="skill-category mono">{skill.category}</span>
        </button>)}
      </div>
      <div className="orbit-info">
        <div className="orbit-controls"><button className="icon-button" type="button" onClick={() => step(-1)} aria-label="Previous skill"><Icon name="left"/></button><button type="button" className="icon-button" onClick={() => step(1)} aria-label="Next skill"><Icon name="arrow"/></button><button type="button" className="icon-button" onClick={toggle} aria-label={paused ? "Play automatic rotation" : "Pause automatic rotation"} disabled={reduced}><Icon name={paused ? "play" : "pause"} width="17" height="17"/></button></div>
        <div className="orbit-description" aria-live={paused || reduced ? "polite" : "off"}><span className="mono muted">{String(selectedIndex+1).padStart(2,"0")} / {String(count).padStart(2,"0")} / {selected.category}</span><h3>{selected.title}</h3><p>{selected.description}</p></div>
        <span className="orbit-instruction mono">DRAG / SWIPE<br/>OR USE THE ARROWS</span>
      </div>
      <details className="skills-all"><summary>View all {count} skills <span>+</span></summary><div>{skills.map(skill=><article key={skill.title}><Icon name={skill.icon} width="20" height="20"/><div><h4>{skill.title}</h4><p>{skill.description}</p></div></article>)}</div></details>
    </div>
  );
}
