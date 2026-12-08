"use client";
import { useEffect, useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolio } from "@/data/portfolio";
import { Icon } from "./Icons";

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [time, setTime] = useState("IST");
  const [active, setActive] = useState("");
  const reduced = useReducedMotion();
  const toggle = useRef<HTMLButtonElement>(null);
  const mobileLinks = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const update = () => setTime(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: portfolio.timezone, hour12: false }).format(new Date()) + " IST");
    update(); const timer = window.setInterval(update, 15000);
    const observer = new IntersectionObserver((entries) => { for (const entry of entries) if (entry.isIntersecting) setActive(`#${entry.target.id}`); }, { rootMargin: "-25% 0px -58% 0px" });
    portfolio.navigation.forEach(n => { const el = document.querySelector(n.href); if(el) observer.observe(el); });
    const hero = document.querySelector("#top"); if(hero) observer.observe(hero);
    const media = window.matchMedia("(min-width: 901px)"); const close = () => { if(media.matches) setOpen(false); }; media.addEventListener("change", close);
    return () => { clearInterval(timer); observer.disconnect(); media.removeEventListener("change", close); };
  }, []);
  useEffect(() => {
    if (!open) return;
    const id = window.setTimeout(() => mobileLinks.current?.querySelector<HTMLAnchorElement>("a")?.focus(), 40);
    const key = (e: KeyboardEvent) => { if(e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    window.addEventListener("keydown", key); return () => { clearTimeout(id); window.removeEventListener("keydown", key); };
  }, [open]);
  return <header className="site-nav">
    <a href="#top" className="wordmark" aria-label="Back to top"><span className="wordmark-tag">The GenZ pushed in the Grownup World</span></a>
    <nav className="desktop-nav" aria-label="Main navigation">{portfolio.navigation.map(n=><a key={n.href} href={n.href} aria-current={active === n.href ? "location" : undefined}>{n.label}</a>)}</nav>
    <div className="nav-right"><span className="local-clock mono">{time}</span><motion.a whileTap={reduced ? undefined : { scale: .96 }} href="#connect" className="nav-cta">Let&apos;s talk <Icon name="diagonal" width="15" height="15"/></motion.a><button className="menu-toggle icon-button" ref={toggle} onClick={()=>setOpen(v=>!v)} aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-nav"><Icon name={open ? "close" : "menu"}/></button></div>
    <AnimatePresence>{open && <motion.div id="mobile-nav" ref={mobileLinks} className="mobile-nav" initial={reduced ? false : { opacity:0, y:-12 }} animate={{opacity:1,y:0}} exit={reduced ? {opacity:0} : {opacity:0,y:-12}} transition={{duration:reduced ? 0 : .25}}><nav aria-label="Mobile navigation">{portfolio.navigation.map((n,i)=><a key={n.href} href={n.href} onClick={()=>setOpen(false)}><span className="mono">0{i+1}</span>{n.label}<Icon name="diagonal"/></a>)}</nav><p className="mono muted">AHMEDABAD / INDIA / {time}</p></motion.div>}</AnimatePresence>
  </header>;
}
