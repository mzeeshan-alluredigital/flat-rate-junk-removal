import React from "react";
import BrooklynAreaPage from "../BrooklynAreaPage.jsx";
import ServiceWordMarquee from "../ServiceWordMarquee.jsx";
import HomeTestimonials from "../HomeTestimonials.jsx";
import ServiceClosingSections from "../ServiceClosingSections.jsx";
import policy from "../privacy-policy.json";

function SectionLinks() {
  return <nav className="privacy-section-links" aria-label="Privacy Policy sections"><ul>{policy.sections.map(section => <li key={section.id}><a href={`#${section.id}`}>{section.title}</a></li>)}</ul></nav>;
}
function Paragraph({ text }) {
  const right = text.startsWith("The right to ") || text.startsWith("Request that ");
  return <p className={right ? "privacy-right" : undefined}>{text}</p>;
}
export default function Page() {
  const main = <>
    <section className="privacy-hero" aria-labelledby="privacy-title">
      <div className="privacy-shell privacy-hero-layout">
        <div><h1 id="privacy-title">Privacy <span>Policy</span></h1><span className="privacy-hero-accent" aria-hidden="true" /></div>
      </div>
    </section>
    <div className="privacy-reading">
      <div className="privacy-shell privacy-layout">
        <aside className="privacy-sidebar" aria-label="Policy navigation"><div className="privacy-navigation-card"><span className="privacy-navigation-title">{policy.title}</span><SectionLinks /></div></aside>
        <div className="privacy-reading-column">
          <details className="privacy-mobile-nav"><summary aria-label="Privacy Policy sections">{policy.title}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg></summary><SectionLinks /></details>
          <article className="privacy-copy" aria-labelledby="privacy-intro-title">
            <div className="privacy-introduction"><h2 id="privacy-intro-title">{policy.introTitle}</h2>{policy.intro.map((text, i) => <Paragraph key={i} text={text} />)}</div>
            {policy.sections.map(section => <section className="privacy-section" key={section.id} id={section.id} aria-labelledby={`${section.id}-title`}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              {section.blocks.map((block, i) => block.type === "list" ? <ul key={i}>{block.items.map((item, j) => <li key={j}>{item}</li>)}</ul> : <Paragraph key={i} text={block.text} />)}
            </section>)}
          </article>
        </div>
      </div>
    </div>
    <ServiceWordMarquee />
    <HomeTestimonials />
    <ServiceClosingSections />
  </>;
  return <BrooklynAreaPage mainContent={main} currentPage="privacy" />;
}
