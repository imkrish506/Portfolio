"use client";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { portfolio } from "@/data/portfolio";
import { Icon } from "./Icons";

export default function Translator() {
  const [index, setIndex] = useState(0); const reduced = useReducedMotion();
  const examples = portfolio.translator; const example = examples[index];
  const go = (d:number) => setIndex(i=>(i+d+examples.length)%examples.length);
  return <div className="translator" data-reveal>
    <div className="translator-top mono"><span><span className="status-dot"/> INTERACTIVE SCENE / ILLUSTRATIVE EXAMPLES</span><span>0{index+1} / 0{examples.length}</span></div>
    <AnimatePresence mode="wait" initial={false}><motion.div className="translation-grid" key={index} initial={reduced ? false : {opacity:0,y:8}} animate={{opacity:1,y:0}} exit={reduced ? {opacity:0} : {opacity:0,y:-8}} transition={{duration:reduced ? 0 : .22}}>
      <div className="translation-side"><span className="mono muted">THE CLIENT SAYS</span><p>“{example.client}”</p></div>
      <div className="translation-bridge"><span className="bridge-line"/><span className="bridge-core"><span>KM</span></span><span className="bridge-line"/></div>
      <div className="translation-side translation-result"><span className="mono muted">THE TEAM NEEDS TO KNOW</span><p>{example.team}</p></div>
    </motion.div></AnimatePresence>
    <div className="translator-bottom"><span className="mono muted">THE SPACE BETWEEN WORDS AND WORK.</span><div className="orbit-controls"><button className="icon-button" onClick={()=>go(-1)} type="button" aria-label="Previous example"><Icon name="left"/></button><button className="icon-button" onClick={()=>go(1)} type="button" aria-label="Next example"><Icon name="arrow"/></button></div></div>
  </div>;
}
