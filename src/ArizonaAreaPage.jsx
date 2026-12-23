import AreaBenefits, { isAreaBenefits } from "./AreaBenefits.jsx";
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
function Copy({block}){return <>{block.paragraphs.map((p,i)=><p key={i}>{p}</p>)}{block.list?.length>0&&<ul>{block.list.map((item,i)=><li key={i}>{item}</li>)}</ul>}{block.steps?.length>0&&<ul className="arizona-process-steps">{block.steps.map((step,i)=><li key={i}>{step}</li>)}</ul>}</>}
export default function ArizonaAreaPage({content}){
 const intro=content.blocks[0], call=content.blocks.at(-1), sections=content.blocks.slice(1,-1);
 const cinematic=sections.find(b=>/Flat (Fee|Rate) Means|Affordable/i.test(b.title));
 const main=<>
  <section className="brooklyn-hero" aria-labelledby="arizona-title">
   <img className="brooklyn-hero-backdrop" src="/assets/home-skyline-brooklyn-bridge.webp" width="1920" height="700" alt="" fetchPriority="high" />
   <div className="brooklyn-shell brooklyn-hero-grid"><div className="brooklyn-hero-copy"><p className="brooklyn-eyebrow">Flat Rate Junk Removal</p><h1 id="arizona-title">Flat Rate Junk Removal <span>{content.name}</span></h1><p>{content.hero.replaceAll("`", "’")}</p><div className="brooklyn-actions"><Actions/></div></div><div className="brooklyn-hero-truck"><img src="/assets/hero-truck-original.webp" width="1752" height="897" alt="Flat Rate Junk Removal orange service truck" fetchPriority="high"/></div></div>
  </section>
  <section className="company-intro service-introduction service-editorial" aria-labelledby="arizona-intro-title" data-space-top="100" data-space-bottom="100"><ServiceIntroduction locationLabel={content.name} photo={<img className="service-intro-photo" src="/assets/home-introduction-truck.webp" width="1678" height="937" alt="Flat Rate Junk Removal truck ready for collection" loading="lazy"/>}><div className="intro-copy"><h2 id="arizona-intro-title"><Title text={intro.title}/></h2><Copy block={intro}/><div className="brooklyn-actions"><Actions/></div></div></ServiceIntroduction></section>

  <BrooklynLoadPricing loads={content.loads} heading={<Title text={content.pricingTitle}/>} description={content.pricingDescription}/>
  {sections.map((block,i)=>isAreaBenefits(block) ?
      <AreaBenefits key={i} block={block} region="arizona" title={<Title text={block.title} />} actions={<Actions />} /> :
      isAreaProcess(block) ?
      <AreaProcess key={i} block={block} region="arizona" title={<Title text={block.title} />} actions={<Actions />} /> :
      block===cinematic?<ServiceCinematicSection key={i} sectionId="arizona-feature" titleId="arizona-feature-title" title={<h2 id="arizona-feature-title"><Title text={block.title}/></h2>} actions={<Actions/>}><Copy block={block}/></ServiceCinematicSection>:<section className={`brooklyn-editorial arizona-editorial ${i%2?'brooklyn-editorial-reverse':''}`} key={i} aria-labelledby={`arizona-section-${i}`}><div className="brooklyn-shell brooklyn-editorial-grid"><img className="brooklyn-editorial-photo" src={i%2?'/assets/construction-cleanup-detail-original.jpg':'/assets/electronics-pickup-crew.webp'} width="1536" height="1024" alt="Junk removal and cleanout service" loading="lazy"/><div><h2 id={`arizona-section-${i}`}><Title text={block.title}/></h2><Copy block={block}/><div className="brooklyn-actions"><Actions/></div></div></div></section>)}
  <section className="brooklyn-call" aria-labelledby="arizona-call-title"><div className="brooklyn-shell"><div className="brooklyn-call-heading"><div><h2 id="arizona-call-title"><Title text={call.title}/></h2><Copy block={call}/></div><div className="brooklyn-actions"><Actions/></div></div><div className="brooklyn-service-links"><ServiceLinks mobile={false}/></div></div></section>
  <ServiceClosingSections region={{name:content.name,coverageLabel:content.name,hours:content.hours,quoteCopy:call.paragraphs[0]}} beforeBanner={<HomeTestimonials/>}/>
 </>;
 return <BrooklynAreaPage content={content} mainContent={main} regional={{coverageLabel:content.name,hours:content.hours,directoryHref:"/areas-we-serve/#region-arizona",pricingHref:content.name==="Phoenix"?"/pricing-phoenix-az/":"/pricing/"}}/>;
}
