import { Fragment } from "react";
import { portfolio as p } from "@/data/portfolio";
import FilmMotion from "@/components/FilmMotion";
import Navigation from "@/components/Navigation";
import HeroPortrait from "@/components/HeroPortrait";
import SkillsOrbit from "@/components/SkillsOrbit";
import Translator from "@/components/Translator";
import ContactActions from "@/components/ContactActions";
import CurrentWork from "@/components/CurrentWork";
import PhotoFrame from "@/components/PhotoFrame";
import { Icon } from "@/components/Icons";

function SectionLabel({number,label,aside}: {number:string;label:string;aside?:string}) {
  return <div className="section-label mono"><span><span className="label-index">{number}</span> / {label}</span>{aside && <span className="label-aside">{aside}</span>}</div>;
}
function ChapterVisual({visual}: {visual:string}) {
  if (visual === "portrait") return <PhotoFrame photo={p.photos.archive} className="archive-frame"/>;
  if (visual === "personal") return <PhotoFrame photo={p.photos.personal} className="personal-frame"/>;
  if (visual === "education") return <div className="story-graphic education-graphic" data-reveal><div className="graphic-meta mono"><span>FIG 01 / THE ORIGINAL PLAN</span><span>20-26</span></div><div className="film-diagram with-photo"><div className="education-copy"><span>Computer<br/>engineering.</span><div className="diagram-line"/></div><div className="education-photo-wrap" data-photo-wipe><img src={p.photos.originalPlan.src} alt={p.photos.originalPlan.alt} className="education-photo"/></div></div><div className="graphic-foot mono"><span>DIPLOMA / COMPUTER ENGINEERING</span><span>BTECH / COMPUTER ENGINEERING</span></div></div>;
  if (visual === "conversation") return <div className="story-graphic conversation-graphic" data-reveal><div className="graphic-meta mono"><span>FIG 02 / THE QUESTION BEHIND THE QUESTION</span><Icon name="chat" width="20" height="20"/></div><div className="conversation-bubble"><span className="mono muted">WHAT WAS SAID</span><p>“We need an app.”</p></div><div className="conversation-arrow"><Icon name="down"/><span className="mono">LISTEN A LITTLE CLOSER</span></div><div className="conversation-bubble answer"><span className="mono">WHAT WAS NEEDED</span><p>“We need to stop losing customers.”</p></div></div>;
  return <div className="story-graphic workflow-graphic" data-reveal><div className="graphic-meta mono"><span>FIG 04 / A SYSTEM, NOT JUST A SCREEN</span><Icon name="flow" width="20" height="20"/></div><div className="workflow-flow"><div><Icon name="people"/><span>Student journey</span></div><span className="flow-line"/><div><Icon name="file"/><span>Business rules</span></div><span className="flow-line"/><div><Icon name="layers"/><span>Software workflows</span></div></div><p className="mono muted">CONCEPTUAL MAP / NO INTERNAL SYSTEM DATA</p></div>;
}

export default function HomePage() {
  const person = { "@context":"https://schema.org", "@type":"Person", name:p.name, jobTitle:p.role, description:p.intro, sameAs:[p.linkedin], address:{"@type":"PostalAddress",addressLocality:"Ahmedabad",addressCountry:"IN"} };
  return <FilmMotion>
    <a className="skip-link" href="#main">Skip to content</a><Navigation/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person).replace(/</g,"\\u003c")}}/>
    <main id="main">
      <section className="hero section-shell" id="top" aria-labelledby="hero-title">
        <div className="hero-top mono" data-opening><span><span className="status-dot"/> VOLUME 1</span><span>AHMEDABAD, INDIA</span></div>
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="hero-kicker mono" data-opening>{p.name.toUpperCase()} / {p.role.toUpperCase()}</div>
            <h1 id="hero-title" data-opening>{p.heroLine.map((word,i)=><span key={word} className={i===2?"hero-accent":""}>{word}</span>)}</h1>
            <p className="hero-intro" data-opening>{p.intro}</p>
            <div className="hero-actions" data-opening><a href="#story" className="button button-primary">Start the story <Icon name="down" width="18" height="18"/></a><a href="#connect" className="button button-outline">Say hello <Icon name="diagonal" width="17" height="17"/></a></div>
          </div>
          <div className="hero-visual"><div className="hero-visual-top mono"><span>FIG. 001 / HUMAN SIGNAL</span><span>+ + +</span></div><HeroPortrait photo={p.photos.hero}/><div className="hero-visual-bottom mono"><span>MOVE YOUR CURSOR CLOSER</span><span>01 / 05</span></div></div>
        </div>
        <div className="hero-bottom mono" data-opening><span>NOT A STRAIGHT LINE. A HUMAN STORY.</span><a href="#approach" className="scroll-cue"><span className="scroll-line"/>SCROLL TO BEGIN</a><span>EST. 2020 / STILL LEARNING</span></div>
      </section>
      <section className="manifesto section-shell" id="approach" aria-labelledby="manifesto-title">
        <SectionLabel number="00" label="THE OPENING FRAME" aside="A STORY OF CURIOSITY, PIVOTS & PEOPLE"/>
        <div className="manifesto-grid"><span className="mono scene-side"><span className="status-dot"/> DIRECTOR&apos;S NOTE</span><div><h2 id="manifesto-title" data-manifesto aria-label={p.manifesto}>{p.manifesto.trim().split(/\s+/).map((word,i)=><Fragment key={i}>{i > 0 ? " " : null}<span className="word" aria-hidden="true">{word}</span></Fragment>)}</h2><p className="manifesto-note" data-reveal>Some careers follow a straight line. Mine started with a safe choice, took a turn I wasn&apos;t expecting, and led me to the space between <em>people and technology.</em></p></div></div>
        <div className="film-perf" aria-hidden="true"/>
      </section>
      <section id="story" className="story section-shell" aria-labelledby="story-title">
        <SectionLabel number="01" label="THE FILM" aside="5 CHAPTERS / THE STORY SO FAR"/>
        <div className="section-heading story-heading"><div><p className="eyebrow mono">THE LONG WAY ROUND</p><h2 id="story-title" data-split>How I got here.</h2></div><p data-reveal>Not every career begins with a plan. Sometimes the interesting part is finding the thing you didn&apos;t know you were looking for.</p></div>
        <div className="chapters">
          {p.chapters.map((chapter,i)=><article key={chapter.number} className={`chapter chapter-${i+1}`} id={`chapter-${chapter.number}`}>
            <div className="chapter-marker"><span className="mono">CHAPTER</span><span className="chapter-number">{chapter.number}<span>.</span></span><span className="marker-line"/><span className="mono">{chapter.era}</span></div>
            {chapter.number === "04" ? <CurrentWork chapter={chapter} /> : <>
              <div className="chapter-content"><p className="chapter-subtitle mono">{chapter.subtitle}</p><h3 data-split>{chapter.title}</h3><div className="chapter-paragraphs" data-reveal>{chapter.paragraphs.map(text=><p key={text}>{text}</p>)}</div><blockquote data-reveal>{chapter.quote}</blockquote></div>
              <div className="chapter-art"><ChapterVisual visual={chapter.visual}/></div>
            </>}
          </article>)}
        </div>
      </section>
      <section id="work" className="work-section section-shell" aria-labelledby="work-title">
        <SectionLabel number="02" label="THE WORK" aside="BUSINESS → CLARITY → TECHNOLOGY"/>
        <div className="section-heading work-heading"><h2 id="work-title" data-reveal>I translate <em>people</em><br/> into <em>products.</em></h2><p data-reveal>My work begins before a line of code is written. It ends with checking whether the thing we built actually does what we agreed it should.</p></div>
        <Translator/>
        <div className="process-strip" data-reveal>{p.process.map((step,i)=><article key={step.title}><span className="mono process-number">0{i+1}<span/></span><h3>{step.title}</h3><p>{step.detail}</p></article>)}</div>
      </section>
      <section id="skills" className="skills-section section-shell" aria-labelledby="skills-title">
        <SectionLabel number="03" label="THE TOOLKIT" aside="INTERACTIVE / CIRCULAR SKILL ORBIT"/>
        <div className="section-heading"><div><p className="eyebrow mono">A FEW THINGS I BRING TO THE TABLE</p><h2 id="skills-title" data-split>Built by curiosity.</h2></div><p data-reveal>Some skills come from studying. Others come from real conversations, awkward questions, and learning on the job. Here&apos;s what I keep coming back to.</p></div>
        <SkillsOrbit skills={p.skills}/>
      </section>
      <section id="connect" className="connect-section section-shell" aria-labelledby="connect-title">
        <SectionLabel number="04" label="THE FINAL FRAME" aside="END CREDITS / BEGIN A CONVERSATION"/>
        <div className="connect-grid"><div><p className="eyebrow mono"><span className="status-dot"/> OPEN TO GOOD CONVERSATIONS</p><h2 id="connect-title" data-reveal>Everyone has a CV.<br/>Not everyone has a <em>story.</em></h2><p className="connect-copy" data-reveal>{p.connectCopy}</p><ContactActions email={p.email} linkedin={p.linkedin}/></div><PhotoFrame photo={p.photos.connect} className="connect-photo"/></div>
        <div className="last-line"><span className="mono">THANKS FOR MAKING IT THIS FAR.</span><span className="last-serif">The next chapter? <em>Maybe it&apos;s you.</em></span></div>
      </section>
    </main>
    <footer className="footer section-shell"><div className="footer-large" aria-hidden="true">kriish mehta<span>.</span></div><div className="footer-bottom mono"><span>© {new Date().getUTCFullYear()} / KRIISH MEHTA</span><span>MADE WITH CURIOSITY & TOO MUCH CHAI.</span><a href="#top">BACK TO TOP ↑</a></div></footer>
  </FilmMotion>;
}
