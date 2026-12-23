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

function Title({ text }) {
  const words = text.split(" ");
  const cut = Math.max(1, words.length - 3);
  return <>{words.slice(0, cut).join(" ")} <span>{words.slice(cut).join(" ")}</span></>;
}
function Actions() {
  return <><a className="button call" href="tel:18002995865">Call Us: (800) 299-5865</a><a className="button quote" href="#get-a-quote">Get a Free Quote</a></>;
}
function Copy({ block }) {
  return block.segments.map((segment, i) => {
    if (segment.type === "list") {
      const List = segment.ordered ? "ol" : "ul";
      return <List key={i}>{segment.items.map((item, j) => <li key={j}>{item}</li>)}</List>;
    }
    if (segment.type === "subheading") return <h3 key={i}>{segment.text}</h3>;
    return <p key={i}>{segment.text}</p>;
  });
}
function HeroTitle({ content }) {
  const index = content.heroHeading.toLowerCase().lastIndexOf(content.name.toLowerCase());
  return index < 0 ? <>{content.heroHeading}<span>{content.name}</span></> : <>{content.heroHeading.slice(0, index)}<span>{content.heroHeading.slice(index)}</span></>;
}
function SectionImage({ block, index }) {
  const process = /process|how (it|does|we)|works|proceed/i.test(block.title);
  const src = process ? "/assets/electronics-pickup-crew.webp" : /office/i.test(block.title) ? "/assets/office-cleanouts-detail-original.jpg" : index % 2 ? "/assets/construction-cleanup-detail-original.jpg" : "/assets/estate-cleanout-original.jpg";
  return <img className={`brooklyn-editorial-photo${process ? " regional-area-process-image" : ""}`} src={src} width="1536" height="1024" alt={process ? "Flat Rate Junk Removal crew collecting unwanted items" : "Junk removal and property cleanout service"} loading="lazy" />;
}
export default function RegionalAreaPage({ content }) {
  const isFlorida = content.region === "Florida";
  const intro = content.blocks[0];
  const call = content.blocks.at(-1);
  const sections = content.blocks.slice(1, -1);
  const cinematic = sections.find(block => /flat (fee|rate)s? (means|price|pricing|without)|flat fees|worth.*money|affordable|budget/i.test(block.title)) || sections.at(-1);
  const main = <>
    <section className="brooklyn-hero" aria-labelledby="regional-area-title">
      <img className="brooklyn-hero-backdrop" src="/assets/home-skyline-brooklyn-bridge.webp" width="1920" height="700" alt="" fetchPriority="high" />
      <div className="brooklyn-shell brooklyn-hero-grid">
        <div className="brooklyn-hero-copy">
          <p className="brooklyn-eyebrow">Flat Rate Junk Removal</p>
          <h1 id="regional-area-title"><HeroTitle content={content} /></h1>
          {content.heroDetails.map(text => <p key={text}>{text}</p>)}
          <p>{content.hero}</p>
          <div className="brooklyn-actions"><Actions /></div>
        </div>
        <div className="brooklyn-hero-truck"><img src="/assets/hero-truck-original.webp" width="1752" height="897" alt="Flat Rate Junk Removal orange service truck" fetchPriority="high" /></div>
      </div>
    </section>
    <section className="company-intro service-introduction service-editorial" aria-labelledby="regional-area-intro-title" data-space-top="100" data-space-bottom="100">
      <ServiceIntroduction locationLabel={content.name} photo={<img className="service-intro-photo" src="/assets/home-introduction-truck.webp" width="1678" height="937" alt="Flat Rate Junk Removal truck ready for collection" loading="lazy" />}>
        <div className="intro-copy"><h2 id="regional-area-intro-title"><Title text={intro.title} /></h2><Copy block={intro} /><div className="brooklyn-actions"><Actions /></div></div>
      </ServiceIntroduction>
    </section>
    <BrooklynLoadPricing loads={content.loads} heading={<Title text={content.pricingTitle} />} description={content.pricingDescription} />
    {sections.map((block, i) => isAreaBenefits(block) ?
      <AreaBenefits key={i} block={block} region="regional-area" title={<Title text={block.title} />} actions={<Actions />} /> :
      isAreaProcess(block) ?
      <AreaProcess key={i} block={block} region="regional-area" title={<Title text={block.title} />} actions={<Actions />} /> :
      block === cinematic ?
      <ServiceCinematicSection key={i} sectionId="regional-area-feature" titleId="regional-area-feature-title" title={<h2 id="regional-area-feature-title"><Title text={block.title} /></h2>} actions={<Actions />}><Copy block={block} /></ServiceCinematicSection> :
      <section className={`brooklyn-editorial regional-area-editorial${i % 2 ? " brooklyn-editorial-reverse" : ""}`} key={i} aria-labelledby={`regional-area-section-${i}`} data-space-top={i === 0 || sections[i - 1] === cinematic ? "100" : "50"} data-space-bottom={i === sections.length - 1 ? "100" : "50"}>
        <div className="brooklyn-shell brooklyn-editorial-grid"><SectionImage block={block} index={i} /><div><h2 id={`regional-area-section-${i}`}><Title text={block.title} /></h2><Copy block={block} /><div className="brooklyn-actions"><Actions /></div></div></div>
      </section>)}
    <section className="brooklyn-call" aria-labelledby="regional-area-call-title">
      <div className="brooklyn-shell"><div className="brooklyn-call-heading"><div><h2 id="regional-area-call-title"><Title text={call.title} /></h2><Copy block={call} /></div><div className="brooklyn-actions"><Actions /></div></div><div className="brooklyn-service-links"><ServiceLinks mobile={false} /></div></div>
    </section>
    <ServiceClosingSections initialBorough={isFlorida ? "brooklyn" : "bronx"} region={isFlorida ? { name: content.name, coverageLabel: "Florida", hours: content.hours, quoteCopy: call.segments.find(segment => segment.type === "paragraph")?.text } : null} beforeBanner={<HomeTestimonials />} />
  </>;
  return <BrooklynAreaPage content={content} mainContent={main} regional={isFlorida ? { coverageLabel: "Florida", hours: content.hours, directoryHref: "/areas-we-serve/#region-florida" } : false} />;
}
