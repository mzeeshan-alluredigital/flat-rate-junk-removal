import React from "react";
import BrooklynAreaPage from "./BrooklynAreaPage.jsx";
import ServiceWordMarquee from "./ServiceWordMarquee.jsx";
import HomeTestimonials from "./HomeTestimonials.jsx";
import ServiceClosingSections from "./ServiceClosingSections.jsx";


function Actions() {
  return <div className="price-actions"><a className="button call" href="tel:18002995865">Call Us: (800) 299-5865</a><a className="button quote" href="#get-a-quote">Get a Free Quote</a></div>;
}
function PriceTables({ rows, title }) {
  const midpoint = Math.ceil(rows.length / 2);
  return <div className="price-table-grid">{[rows.slice(0, midpoint), rows.slice(midpoint)].map((half, i) => <table key={i} aria-label={title}><tbody>{half.map(([item, price]) => <tr key={item}><th scope="row">{item}</th><td>{price}</td></tr>)}</tbody></table>)}</div>;
}
export default function PricingPage({content}) {
  const region=content.region;
  return <BrooklynAreaPage currentPage="pricing" regional={region || false} content={region ? {hero:content.intro[0]} : undefined} mainContent={<>
    <section className="price-hero" aria-labelledby="price-title">
      <div className="price-shell price-hero-grid">
        <div className="price-hero-copy"><h1 id="price-title">{content.title}</h1><span className="price-accent" aria-hidden="true" />{content.intro.map(text => <p key={text}>{text}</p>)}<Actions /></div>
        <figure className="price-hero-image"><img src="/assets/pricing-original.jpg" width="537" height="402" alt={region ? "Flat Rate Junk Removal orange service truck" : "Junk removal services in New York"} fetchPriority="high" /></figure>
      </div>
    </section>
    <section className="price-items" aria-labelledby="price-items-title">
      <div className="price-shell"><h2 id="price-items-title">Standard Item <span>Price List</span></h2><PriceTables rows={content.items} title={content.itemsTitle} /></div>
    </section>
    <section className="price-bags" aria-labelledby="price-bags-title">
      <div className="price-shell"><h2 id="price-bags-title">By the <span>Garbage Bag</span></h2><PriceTables rows={content.bags} title={content.bagsTitle} />
        {content.cta && <div className="price-estimate"><p>{content.cta}</p><Actions /></div>}
      </div>
    </section>
    {content.cubic && <section className="price-cubic" aria-labelledby="price-cubic-title"><div className="price-shell"><h2 id="price-cubic-title">By the <span>Cubic Yard</span></h2><PriceTables rows={content.cubic} title={content.cubicTitle}/></div></section>}
    <ServiceWordMarquee />
    <HomeTestimonials />
    <ServiceClosingSections region={region} beforeBanner={content.areas && <section className="price-regional-areas" aria-labelledby="price-coverage-title"><div className="price-shell"><h2 id="price-coverage-title">Phoenix</h2><ul>{content.areas.map(name=><li key={name}>{name}</li>)}</ul></div></section>} />
  </>} />;
}
