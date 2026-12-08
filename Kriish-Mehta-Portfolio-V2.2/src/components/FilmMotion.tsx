"use client";
import { useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger, SplitText, useGSAP } from "@/animations/gsap";

/** One GSAP ticker drives Lenis and the two canvas/orbit renderers. All work is scoped. */
export default function FilmMotion({ children }: { children: ReactNode }) {
  const scope = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const root = scope.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let alive = true;
      const lenis = new Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, anchors: { offset: -75 }, lerp: .095 });
      const scrollUpdate = () => ScrollTrigger.update();
      const tick = (time: number) => lenis.raf(time * 1000);
      lenis.on("scroll", scrollUpdate);
      gsap.ticker.add(tick);
      // Opening copy is server-rendered and visible if scripting is unavailable.
      gsap.from(root.querySelectorAll("[data-opening]"), { y: 28, opacity: 0, duration: .85, stagger: .09, ease: "power3.out", clearProps: "transform,opacity" });
      const splits: SplitText[] = [];
      root.querySelectorAll<HTMLElement>("[data-split]").forEach((el) => {
        const split = SplitText.create(el, {
          type: "lines", mask: "lines", autoSplit: true,
          onSplit(self) {
            return gsap.from(self.lines, { yPercent: 108, opacity: .25, duration: .8, stagger: .10, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 91%", once: true } });
          },
        });
        splits.push(split);
      });
      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach(el => {
        gsap.from(el, { y: 24, opacity: 0, duration: .65, ease: "power2.out", clearProps: "transform,opacity", scrollTrigger: { trigger: el, start: "top 94%", once: true } });
      });
      root.querySelectorAll<HTMLElement>("[data-photo-wipe]").forEach(el => {
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: .85, ease: "power3.inOut", clearProps: "clipPath", scrollTrigger: { trigger: el, start: "top 91%", once: true } });
      });
      const manifesto = root.querySelector<HTMLElement>("[data-manifesto]");
      if (manifesto) {
        const words = manifesto.querySelectorAll<HTMLElement>(".word");
        gsap.fromTo(words, { color: "#9b968b" }, { color: "#f2ece2", stagger: .035, ease: "none", scrollTrigger: { trigger: manifesto, start: "top 83%", end: "bottom 47%", scrub: .45 } });
        // Animate individual words vertically without changing their layout.
        // Pause the wave outside the viewport; the existing matchMedia scope
        // also disables it for reduced-motion users and reverts it on cleanup.
        gsap.to(words, {
          yPercent: -5, rotate: .35, duration: 1.9, ease: "sine.inOut",
          stagger: .06, repeat: -1, yoyo: true,
          scrollTrigger: { trigger: manifesto, start: "top bottom", end: "bottom top", toggleActions: "play pause resume pause" },
        });
      }
      gsap.to(root.querySelector("[data-progress]"), { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: .15 } });
      // Refresh once after font loading. No refresh calls in scrolling callbacks.
      void document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh(); });
      return () => {
        alive = false;
        splits.forEach(split => split.revert());
        lenis.off("scroll", scrollUpdate);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });
    return () => mm.revert();
  }, { scope });
  return <div ref={scope} className="film-app">{children}<div className="reading-progress" data-progress aria-hidden="true" /></div>;
}
