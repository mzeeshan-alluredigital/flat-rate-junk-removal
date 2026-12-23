import AreaProcess, { isAreaProcess } from "./AreaProcess.jsx";
import React from "react";
import BrooklynAreaPage from "./BrooklynAreaPage.jsx";
import BrooklynLoadPricing from "./BrooklynLoadPricing.jsx";
import ServiceIntroduction from "./ServiceIntroduction.jsx";
import ServiceCinematicSection from "./ServiceCinematicSection.jsx";
import ServiceClosingSections from "./ServiceClosingSections.jsx";
import HomeTestimonials from "./HomeTestimonials.jsx";
import { ServiceLinks } from "./components.jsx";
const headingText = text => text.toLowerCase().replace(/\b\w/g, c => c.toUpperCase());
function Title({text}) {
 const words=headingText(text).split(" "), cut=Math.max(1,words.length-3);
 return <>{words.slice(0,cut).join(" ")} <span>{words.slice(cut).join(" ")}</span></>;
}
function Actions(){return <><a className="button call" href="tel:18002995865">Call Us: (800) 299-5865</a><a className="button quote" href="#get-a-quote">Get a Free Quote</a></>}
function Copy({block}){return <>{block.paragraphs.map((p,i)=><p key={i}>{p}</p>)}{block.list?.length>0&&<ul>{block.list.map((item,i)=><li key={i}>{item}</li>)}</ul>}</>}
const serviceIcons = {
  "Furniture Removal": "M5 10V6q0-2 2-2h10q2 0 2 2v4M6 15h12v-3a2 2 0 0 1 4 0v6H2v-6a2 2 0 0 1 4 0ZM5 18v2m14-2v2",
  "Estate Cleanouts": "M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4",
  "Yard Waste Removal": "M6 18C0 9 10 5 21 3c0 11-3 19-15 15ZM3 22l12-12",
  "Appliance Removal": "M4 2h16v20H4ZM4 7h16M7 4.5h1m3 0h1M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM7 14q2-2 5 0t5 0",
  "Mattress Disposal": "M2 19V5m20 14v-7H2v5h20M5 12V9h5v3m0-4h9q3 0 3 4",
  "Carpet Removal": "M4 5h16v14H4ZM7 8h10v8H7ZM6 2v3m4-3v3m4-3v3m4-3v3M6 19v3m4-3v3m4-3v3m4-3v3",
};

export default function CaliforniaAreaPage({content}){
 const intro=content.blocks[0], call=content.blocks.at(-1), sections=content.blocks.slice(1,-1);
 const cinematic=sections.find(b=>/Flat Fee/i.test(b.title)) || sections.find(b=>/BAY AREA/i.test(b.title));
 const main=<>
  <section className="brooklyn-hero" aria-labelledby="california-title">
   <img className="brooklyn-hero-backdrop" src="/assets/home-skyline-brooklyn-bridge.webp" width="1920" height="700" alt="" fetchPriority="high" />
   <div className="brooklyn-shell brooklyn-hero-grid"><div className="brooklyn-hero-copy"><p className="brooklyn-eyebrow">Flat Rate Junk Removal</p><h1 id="california-title">Flat Rate Junk Removal <span>{content.name}</span></h1><p>{content.hero.replaceAll("`", "’")}</p><div className="brooklyn-actions"><Actions/></div></div><div className="brooklyn-hero-truck"><img src="/assets/hero-truck-original.webp" width="1752" height="897" alt="Flat Rate Junk Removal orange service truck" fetchPriority="high"/></div></div>
  </section>
  <section className="company-intro service-introduction service-editorial" aria-labelledby="california-intro-title" data-space-top="100" data-space-bottom={content.cards.length ? "50" : "100"}><ServiceIntroduction locationLabel="Bay Area" photo={<img className="service-intro-photo" src="/assets/home-introduction-truck.webp" width="1678" height="937" alt="Flat Rate Junk Removal truck ready for collection" loading="lazy"/>}><div className="intro-copy"><h2 id="california-intro-title"><Title text={intro.title}/></h2><Copy block={intro}/><div className="brooklyn-actions"><Actions/></div></div></ServiceIntroduction></section>
  {content.cards.length > 0 && (
    <section className="california-service-cards" aria-label="Junk removal services">
      <div className="brooklyn-shell california-service-grid">
        {content.cards.map((card) => (
          <article key={card.title}>
            <h3>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <path d={serviceIcons[card.title]} />
              </svg>
              {card.title}
            </h3>
            <p>{card.description}</p>
          </article>
        ))}
      </div>
    </section>
  )}
  <BrooklynLoadPricing loads={content.loads} heading={<Title text={content.pricingTitle}/>} description={content.pricingDescription}/>
  {sections.map((block,i)=>isAreaProcess(block) ?
      <AreaProcess key={i} block={block} region="california" title={<Title text={block.title} />} actions={<Actions />} /> :
      block===cinematic?<ServiceCinematicSection key={i} sectionId="california-feature" titleId="california-feature-title" title={<h2 id="california-feature-title"><Title text={block.title}/></h2>} actions={<Actions/>}><Copy block={block}/></ServiceCinematicSection>:<section className={`brooklyn-editorial california-editorial ${i%2?'brooklyn-editorial-reverse':''}`} key={i} aria-labelledby={`california-section-${i}`}><div className="brooklyn-shell brooklyn-editorial-grid"><img className="brooklyn-editorial-photo" src={i%2?'/assets/construction-cleanup-detail-original.jpg':'/assets/electronics-pickup-crew.webp'} width="1536" height="1024" alt="Junk removal and cleanout service" loading="lazy"/><div><h2 id={`california-section-${i}`}><Title text={block.title}/></h2><Copy block={block}/><div className="brooklyn-actions"><Actions/></div></div></div></section>)}
  <section className="brooklyn-call" aria-labelledby="california-call-title"><div className="brooklyn-shell"><div className="brooklyn-call-heading"><div><h2 id="california-call-title"><Title text={call.title}/></h2><Copy block={call}/></div><div className="brooklyn-actions"><Actions/></div></div><div className="brooklyn-service-links"><ServiceLinks mobile={false}/></div></div></section>
  <ServiceClosingSections region={{name:content.name,quoteCopy:call.paragraphs[0]}} beforeBanner={<HomeTestimonials/>}/>
 </>;
 return <BrooklynAreaPage content={content} mainContent={main} regional/>;
}
