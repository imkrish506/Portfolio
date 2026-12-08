"use client";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { Icon } from "./Icons";
export default function ContactActions({email,linkedin}:{email:string;linkedin:string}) {
  const [message,setMessage] = useState(""); const timer = useRef<ReturnType<typeof setTimeout> | null>(null); const reduced = useReducedMotion();
  useEffect(()=>()=>{ if(timer.current) clearTimeout(timer.current); },[]);
  async function copy() { try { await navigator.clipboard.writeText(email); setMessage("Email copied. Talk soon!"); } catch { setMessage("Copy unavailable. Use the email link instead."); } if(timer.current)clearTimeout(timer.current); timer.current=setTimeout(()=>setMessage(""),3500); }
  return <div className="contact-actions">
    <motion.a whileTap={reduced ? undefined : {scale:.97}} className="button button-primary" href={linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn <Icon name="diagonal" width="19" height="19"/></motion.a>
    {email.trim() && <><motion.button whileTap={reduced ? undefined : {scale:.97}} type="button" className="button button-outline" onClick={copy}>Copy my email <Icon name="copy" width="19" height="19"/></motion.button><a className="email-link" href={`mailto:${email}`}>{email}</a></>}
    <AnimatePresence><motion.span key={message} className="contact-status" role="status" initial={reduced ? false : {opacity:0}} animate={{opacity:1}} exit={{opacity:0}}>{message}</motion.span></AnimatePresence>
  </div>;
}
