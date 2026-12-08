import { portfolio } from "@/data/portfolio";
import { Icon } from "@/components/Icons";

type Chapter = (typeof portfolio.chapters)[number];

/** Chapter 04 only: uses the existing film design tokens and reveal system. */
export default function CurrentWork({ chapter }: { chapter: Chapter }) {
  const work = portfolio.currentWork;
  return (
    <div className="chapter-content current-work">
      <p className="chapter-subtitle mono">{chapter.subtitle}</p>
      <h3 data-split>{chapter.title}</h3>
      <div className="current-work-identity" data-reveal>
        <span className="current-role"><span className="status-dot" aria-hidden="true" />{work.role}</span>
        <span className="mono current-domain">{work.domain}</span>
      </div>
      <div className="current-work-intro">
        <div className="chapter-paragraphs" data-reveal>{chapter.paragraphs.map(text => <p key={text}>{text}</p>)}</div>
        <div className="current-scope" data-reveal>
          <div className="graphic-meta mono"><span>FIG 04 / THE CONNECTED ECOSYSTEM</span><Icon name="flow" width="20" height="20" /></div>
          <div className="scope-root"><Icon name="book" width="20" height="20"/><div><strong>Australian RTOs</strong><span>Operations &amp; regulatory requirements</span></div></div>
          <div className="scope-connector" aria-hidden="true" />
          <div className="scope-systems">
            <div><Icon name="people" width="20" height="20"/><strong>SMS</strong><span>Student Management System</span></div>
            <div><Icon name="layers" width="20" height="20"/><strong>LMS</strong><span>Learning Management System</span></div>
          </div>
          <div className="scope-integration"><Icon name="network" width="16" height="16"/><span>Connected workflows &amp; API integrations</span></div>
          <p className="mono scope-note">CONCEPTUAL MAP / NO INTERNAL SYSTEM DATA</p>
        </div>
      </div>
      <div className="current-work-subhead" data-reveal><h4>Four dimensions of my work.</h4><span className="mono">SCOPE / RESPONSIBILITIES</span></div>
      <div className="current-pillars">
        {work.pillars.map(pillar => (
          <div className="current-pillar" key={pillar.number} data-reveal>
            <div className="pillar-top"><span className="pillar-icon"><Icon name={pillar.icon} width="24" height="24"/></span><span className="pillar-number mono">{pillar.number} / {pillar.label}</span></div>
            <h5>{pillar.title}</h5>
            <p>{pillar.description}</p>
            <div className="pillar-tags" aria-label="Focus areas">{pillar.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
          </div>
        ))}
      </div>
      <div className="current-delivery" data-reveal>
        <div className="current-delivery-label"><span className="mono">THE DELIVERY LIFECYCLE</span><span>From business intent to software delivery.</span></div>
        <ol className="delivery-steps">{work.lifecycle.map((step, index) => <li key={step}><span className="mono">0{index+1}</span><strong>{step}</strong>{index < work.lifecycle.length - 1 && <Icon name="arrow" width="15" height="15"/>}</li>)}</ol>
      </div>
      <blockquote data-reveal>{chapter.quote}</blockquote>
    </div>
  );
}
