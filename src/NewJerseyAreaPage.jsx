import AreaBenefits, { isAreaBenefits, benefitIcons } from "./AreaBenefits.jsx";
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
const serviceDetails = {
  "Appliances Removal": ["appliance-removal", "M4 2h16v20H4ZM4 7h16M7 4.5h1m3 0h1M17 14a5 5 0 1 1-10 0 5 5 0 1 1 10 0ZM7 14q2-2 5 0t5 0"],
  "Mattress Removal": ["mattress-disposal", "M2 19V5m20 14v-7H2v5h20M5 12V9h5v3m0-4h9q3 0 3 4"],
  "Refrigerator Removal": ["refrigerator-removal", "M5 2h14v19H5ZM5 10h14M8 5v2m0 6v3"],
  "Furniture Removal": ["furniture-removal", "M5 10V6q0-2 2-2h10q2 0 2 2v4M6 15h12v-3a2 2 0 0 1 4 0v6H2v-6a2 2 0 0 1 4 0ZM5 18v2m14-2v2"],
  "Electronics Removal": ["electronics-recycling", "M8 3v5m8-5v5M6 8h12v3a6 6 0 0 1-12 0ZM12 17v5"],
  "Computer Recycling": ["computer-recycling", "M2 4h20v13H2ZM12 17v4m-5 0h10M2 14h20"],
  "Printer Recycling": ["printer-recycling", "M6 8V3h12v5M6 17H2V8h20v9h-4M6 14h12v7H6ZM17 11h1"],
  "Office Cleanouts": ["office-cleanouts", "M4 21V3h12v18M16 9h5v12H2M8 7h1m3 0h1m-5 4h1m3 0h1m-5 4h1m3 0h1"],
  "Yard Waste Removal": ["yard-waste-removal", "M6 18C0 9 10 5 21 3c0 11-3 19-15 15ZM3 22l12-12"],
  "Construction Cleanup": ["construction-clean-up", "M4 16a8 8 0 0 1 6-8M14 8a8 8 0 0 1 6 8M10 12V5h4v7M2 16h20v4H2Z"],
  "ATM Removal Clark": ["atm-removal", "M3 9V4h18v5M6 8v13h12V8M4 8h16M9 17h6M14 13a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z"],
};

const coloniaServices = {
  "Appliance removal": serviceDetails["Appliances Removal"],
  "Refrigerator removal": serviceDetails["Refrigerator Removal"],
  "Estate cleanouts": ["estate-cleanout", "M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4"],
  "Construction debris removal": serviceDetails["Construction Cleanup"],
  "Computer recycling": serviceDetails["Computer Recycling"],
  "Yard waste removal": serviceDetails["Yard Waste Removal"],
  "Scrap metal recycling": ["scrap-metal-recycling", "M4 3v9a8 8 0 0 0 16 0V3h-5v9a3 3 0 0 1-6 0V3ZM4 8h5m6 0h5"],
};

const serviceCardIcons = {
  "Residential Junk Removal": "M3 10 12 3l9 7v11H3ZM9 21v-8h6v8",
  "Office Junk Removal": serviceDetails["Office Cleanouts"][1],
  "Furniture Removal": serviceDetails["Furniture Removal"][1],
  "Appliance Removal": serviceDetails["Appliances Removal"][1],
  "Estate Removal": "M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4",
  "Construction Clean-up": serviceDetails["Construction Cleanup"][1],
};

function AreaServiceCards({ descriptions }) {
  return (
    <div className="nj-service-cards">
      {descriptions.map((heading, i) => i % 2 === 0 && (
        <article key={heading}>
          <h3>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={serviceCardIcons[heading]} />
            </svg>
            {heading}
          </h3>
          <p>{descriptions[i + 1]}</p>
        </article>
      ))}
    </div>
  );
}

function AreaServiceGrid({ block, services = serviceDetails, photo }) {
  const [intro, ...rest] = block.segments;
  const label = rest[0].type === "list" ? null : rest.shift();
  const [list, closing] = rest;
  return (
    <section className="brooklyn-editorial new-jersey-editorial nj-services" aria-labelledby="nj-services-title">
      <div className="brooklyn-shell">
        {photo ? (
          <div className="nj-services-intro">
            {photo}
            <div>
              <h2 id="nj-services-title"><Title text={block.title} /></h2>
              <p>{intro.text}</p>
            </div>
          </div>
        ) : <>
          <h2 id="nj-services-title"><Title text={block.title} /></h2>
          <p>{intro.text}</p>
        </>}
        {label && <p id="nj-list-label">{label.text}</p>}
        <ul className={list.items.length === 7 ? "nj-seven-services" : undefined}
            aria-labelledby={label ? "nj-list-label" : "nj-services-title"}>
          {list.items.map(item => {
            const [slug, path] = services[item];
            return <li key={item}>
              <a href={`/${slug}/`}>
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round"><path d={path} /></svg>
                {item}
                <span aria-hidden="true">↗</span>
              </a>
            </li>;
          })}
        </ul>
        {closing && <p className="nj-service-closing">{closing.text}</p>}
        <div className="brooklyn-actions"><Actions /></div>
      </div>
    </section>
  );
}

function AreaReasons({ block, title }) {
  return (
    <section className="brooklyn-editorial new-jersey-editorial nj-reasons" aria-labelledby="nj-reasons-title">
      <div className="brooklyn-shell">
        <div className="nj-feature">
          <h2 id="nj-reasons-title">{title ?? <Title text={block.title} />}</h2>
          <img src="/assets/electronics-pickup-crew.webp" alt="Crew collecting electronics for removal" width="1536" height="1024" loading="lazy" />
        </div>
        <div className="nj-copy">
          {block.segments.map((segment, i) => segment.type === "subheading" && (
            <div key={segment.text}>
              <h3>{segment.text}</h3>
              <p>{block.segments[i + 1].text}</p>
            </div>
          ))}
        </div>
        <div className="brooklyn-actions"><Actions /></div>
      </div>
    </section>
  );
}

function ShrewsburySituations({ block }) {
  const [intro, list] = block.segments;
  const icons = [
    "M3 10 12 3l9 7v11H3ZM8 21v-8h8v8M8 16h8",
    "M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",
    "M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5V13",
    "M2 17V5h12v12H8m6-9h5l3 5v4h-2m-6 0h2M2 17h2m4 1a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM14 13h8",
    "M5 10V7q0-3 3-3h8q3 0 3 3v3M6 15h12v-3a2 2 0 0 1 4 0v5q0 2-2 2H4q-2 0-2-2v-5a2 2 0 0 1 4 0ZM5 19v2m14-2v2",
    "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l4 2",
  ];
  return (
    <section className="brooklyn-editorial new-jersey-editorial shrewsbury-situations" aria-labelledby="shrewsbury-hire-title">
      <div className="brooklyn-shell">
        <h2 id="shrewsbury-hire-title"><Title text={block.title} /></h2>
        <p>{intro.text.replace("inShrewsbury", "in Shrewsbury")}</p>
        <ul>
          {list.items.map((item, i) => (
            <li key={item}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round">
                <path d={icons[i]} />
              </svg>
              {item}
            </li>
          ))}
        </ul>
        <div className="brooklyn-actions"><Actions /></div>
      </div>
    </section>
  );
}

function StanhopeProcess({ block }) {
  const [intro, ...details] = block.segments;
  const icons = [
    "M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM7 3v4m10-4v4M3 10h18M9 15l2 2 4-4",
    "M3 17H1V5h13v12H8m6-9h5l4 5v4h-2m-7 0h2M8 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Zm13 0a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0ZM14 13h9",
    "M6 18C0 9 10 5 21 3c0 11-3 19-15 15ZM3 22l12-12m-5 5v-4m0 4h5",
  ];
  return (
    <section className="brooklyn-editorial new-jersey-editorial stanhope-process" aria-labelledby="stanhope-process-title">
      <div className="brooklyn-shell">
        <h2 id="stanhope-process-title"><Title text={block.title} /></h2>
        <p>{intro.text}</p>
        <ol>
          {details.filter(item => item.type === "subheading").map((heading, i) => (
            <li key={heading.text}>
              <div className="stanhope-icon" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icons[i]} />
                </svg>
                <span>{i + 1}</span>
              </div>
              <h3>{heading.text}</h3>
              <p>{details[i * 2 + 1].text}</p>
            </li>
          ))}
        </ol>
        <div className="brooklyn-actions"><Actions /></div>
      </div>
    </section>
  );
}

const spartaIcons = [
  serviceCardIcons["Residential Junk Removal"],
  "M2 10l2-7h16l2 7a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-5 0ZM4 13v8h16v-8M10 21v-6h4v6",
  serviceDetails["Construction Cleanup"][1],
  serviceCardIcons["Estate Removal"],
  serviceCardIcons["Office Junk Removal"],
];

const sameDayIcons = [
  benefitIcons[0],
  benefitIcons[3],
  "M2 17V5h12v12H8m6-9h5l3 5v4h-2m-6 0h2M2 17h2m4 1a2 2 0 1 1-4 0 2 2 0 1 1 4 0Zm12 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0ZM14 13h8",
  "M3 3h9l10 10-9 9L3 12ZM9 8a1 1 0 1 1-2 0 1 1 0 1 1 2 0Z",
  "M5 3h14v18l-3-2-4 2-4-2-3 2ZM9 8h6m-6 4h6m-6 4h3",
];

const cleanoutIcons = [
  "M2 21V7l10-5 10 5v14M6 21V10h12v11M6 14h12M6 18h12",
  "M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4",
  serviceDetails["Office Cleanouts"][1],
  "M3 10 12 3l9 7v11H3ZM9 21v-8h6v8",
  serviceDetails["Yard Waste Removal"][1],
  "M2 14 12 3l10 11M5 11v10h14V11M10 11h4v4h-4Z",
];

const rahwayCleanoutIcons = [
  serviceCardIcons["Estate Removal"],
  cleanoutIcons[0], // Garage
  cleanoutIcons[5], // Attic
  serviceCardIcons["Residential Junk Removal"],
  spartaIcons[1], // Commercial
  serviceDetails["Yard Waste Removal"][1],
];

function RedBankCleanouts({ block }) {
  const [intro, services] = block.segments;
  return (
    <section className="brooklyn-editorial new-jersey-editorial red-bank-cleanouts" aria-labelledby="red-bank-title">
      <div className="brooklyn-shell">
        <div>
          <h2 id="red-bank-title">Get Cleanout Service At <span>Flat Rate Junk Removal</span></h2>
          <p>{intro.text}</p>
        </div>
        <ul>
          {services.items.map((item, i) => (
            <li key={item}>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d={cleanoutIcons[i]} />
              </svg>
              {item.replace(/[.,]$/, "")}
            </li>
          ))}
        </ul>
        <div className="brooklyn-actions"><Actions /></div>
      </div>
    </section>
  );
}

const oakRidgeServices = [
  { icon: "M3 10 12 3l9 7v11H3ZM9 21v-8h6v8", links: {
    "old appliances": "appliance-removal", mattresses: "mattress-disposal", furniture: "furniture-removal",
  } },
  { icon: serviceDetails["Office Cleanouts"][1], links: {
    computers: "computer-recycling", office: "office-cleanouts",
  } },
  { icon: "M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4", links: {
    "estate cleanouts": "estate-cleanout",
  } },
  { icon: serviceDetails["Construction Cleanup"][1], links: {
    "construction junk": "construction-clean-up",
  } },
];

function OakRidgeServices({ block }) {
  const [intro, ...details] = block.segments;
  return (
    <section className="brooklyn-editorial new-jersey-editorial oak-services" aria-labelledby="oak-services-title">
      <div className="brooklyn-shell">
        <h2 id="oak-services-title"><Title text={block.title} /></h2>
        <p>{intro.text}</p>
        <div className="oak-service-grid">
          {oakRidgeServices.map(({ icon, links }, i) => {
            const heading = details[2 * i].text.replace(/:$/, "");
            const parts = details[2 * i + 1].text.split(new RegExp(`(\\b(?:${Object.keys(links).join("|")})\\b)`, "g"));
            return (
              <article key={heading}>
                <h3>
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icon} />
                  </svg>
                  {heading}
                </h3>
                <p>{parts.map((part, j) => links[part] ? <a key={j} href={`/${links[part]}/`}>{part}</a> : part)}</p>
              </article>
            );
          })}
        </div>
        <div className="brooklyn-actions"><Actions /></div>
      </div>
    </section>
  );
}

function MartinsvillePolicy({ block }) {
  const [brand, heading] = block.title.split(" | ");
  const [policy, intro, details, closing] = block.segments;
  const [reuse, reduce, recycle] = details.text.split(/ (?=The (?:second|last) step is)/);
  const steps = [
    ["Reuse", reuse, "M3 7l9-5 9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5v4"],
    ["Reduce", reduce, "M4 4v6h6M4 10l7-7M20 20v-6h-6m6 0-7 7"],
    ["Recycle", recycle, "M8 8l3-5a1.2 1.2 0 0 1 2 0l4 7m-5-1 5 1 1-5M19 13l3 5a1 1 0 0 1-1 1h-9m3-3-3 3 3 3M8 19H3a1 1 0 0 1-1-1l5-8m-5 1 5-1 1 5"],
  ];
  return (
    <section className="brooklyn-editorial new-jersey-editorial martinsville-policy" aria-labelledby="martinsville-policy-title">
      <div className="brooklyn-shell">
        <div className="martinsville-intro">
          <div>
            <p className="martinsville-brand">{brand}</p>
            <h2 id="martinsville-policy-title"><Title text={heading} /></h2>
            <h3>{policy.text}</h3>
            <p>{intro.text}</p>
          </div>
          <img src="/assets/electronics-recycling-action-white-uniform.png" width="1448" height="1086" alt="Crew member sorting computers for recycling" loading="lazy" />
        </div>
        <div className="martinsville-steps">
          {steps.map(([label, text, path], i) => (
            <div key={label}>
              <h4>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={path} /></svg>
                {label}
              </h4>
              <p>{text}{i === 2 && " " + closing.text}</p>
            </div>
          ))}
        </div>
        <div className="brooklyn-actions"><Actions /></div>
      </div>
    </section>
  );
}

function LindenResponsibility({ block }) {
  const [intro, service, recycling, booking] = block.segments;
  return (
    <section className="brooklyn-editorial new-jersey-editorial linden-responsibility" aria-labelledby="linden-responsibility-title">
      <div className="brooklyn-shell">
        <div className="linden-story">
          <img src="/assets/electronics-recycling-action-white-uniform.png" width="1448" height="1086" loading="lazy" alt="Flat Rate crew member sorting computers for recycling" />
          <div>
            <h2 id="linden-responsibility-title"><Title text={block.title} /></h2>
            <p>{intro.text}</p>
            <p>{service.text}</p>
            <div className="linden-recycling">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={benefitIcons[3]} />
              </svg>
              <p>{recycling.text}</p>
            </div>
          </div>
        </div>
        <div className="linden-booking">
          <p>{booking.text}</p>
          <div className="brooklyn-actions"><Actions /></div>
        </div>
      </div>
    </section>
  );
}

function AreaChecklist({ block, icons, photo }) {
  const listIndex = block.segments.findIndex(segment => segment.type === "list");
  const overview = block.segments.slice(0, listIndex - 1);
  const [description, list, ...closing] = block.segments.slice(listIndex - 1);
  return (
    <section className="brooklyn-editorial new-jersey-editorial nj-items" aria-labelledby="nj-items-title">
      <div className="brooklyn-shell nj-split-grid">
        <div className="nj-overview">
          <h2 id="nj-items-title"><Title text={block.title} /></h2>
          {overview.map(segment => <p key={segment.text}>{segment.text}</p>)}
          {photo ?? <img src="/assets/electronics-pickup-crew.webp" width="1536" height="1024" loading="lazy" alt="Crew collecting electronics for removal" />}
        </div>
        <div className="nj-checklist">
          <p>{description.text}</p>
          <ul className={icons ? "nj-benefit-list" : undefined}>
            {list.items.map((item, i) => (
              <li key={item}>
                {icons ? (
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={icons[i]} />
                  </svg>
                ) : <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
                  <circle cx="12" cy="12" r="12" fill="#e4f6e9" />
                  <path d="m7 12 3.5 3.5L17 9" fill="none" stroke="#117b40" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>}
                {item}
              </li>
            ))}
          </ul>
          {closing.map(segment => <p key={segment.text} className="nj-checklist-closing">{segment.text}</p>)}
          <div className="brooklyn-actions"><Actions /></div>
        </div>
      </div>
    </section>
  );
}

function HeroTitle({ content }) {
  const index = content.heroHeading.toLowerCase().lastIndexOf(content.name.toLowerCase());
  return index < 0 ? <>{content.heroHeading}<span>{content.name}</span></> : <>{content.heroHeading.slice(0, index)}<span>{content.heroHeading.slice(index)}</span></>;
}
function SectionImage({ block, index }) {
  const src = index % 2 ? "/assets/construction-cleanup-detail-original.jpg" : "/assets/estate-cleanout-original.jpg";
  return <img className="brooklyn-editorial-photo" src={src} width="1536" height="1024" alt="Junk removal and property cleanout service" loading="lazy" />;
}
export default function NewJerseyAreaPage({ content }) {
  const intro = content.blocks[0];
  const call = content.blocks.at(-1);
  const sections = content.blocks.slice(1, -1);
  const isBelleMead = content.route === "/junk-removal-service-belle-mead-nj/";
  const isVauxhall = content.route === "/junk-removal-service-vauxhall-nj/";
  const isShrewsbury = content.route === "/junk-removal-service-shrewsbury-nj/";
  const hasChecklistIntro = isShrewsbury || [
    "/junk-removal-service-secaucus-nj/",
    "/junk-removal-service-union-nj/",
  ].includes(content.route);
  const isMontclair = content.route === "/junk-removal-service-montclair-nj/";
  const isMorristown = content.route === "/junk-removal-service-morristown-nj/";
  const cinematic = sections.find(block => /Flat (Fee|Rate) Means|Worth.*Money|Affordable|Budget/i.test(block.title)) || sections.at(-1);
  const main = <>
    <section className="brooklyn-hero" aria-labelledby="new-jersey-title">
      <img className="brooklyn-hero-backdrop" src="/assets/home-skyline-brooklyn-bridge.webp" width="1920" height="700" alt="" fetchPriority="high" />
      <div className="brooklyn-shell brooklyn-hero-grid">
        <div className="brooklyn-hero-copy">
          <p className="brooklyn-eyebrow">Flat Rate Junk Removal</p>
          <h1 id="new-jersey-title"><HeroTitle content={content} /></h1>
          {content.heroDetails.map(text => <p key={text}>{text}</p>)}
          <p>{content.hero}</p>
          <div className="brooklyn-actions"><Actions /></div>
        </div>
        <div className="brooklyn-hero-truck"><img src="/assets/hero-truck-original.webp" width="1752" height="897" alt="Flat Rate Junk Removal orange service truck" fetchPriority="high" /></div>
      </div>
    </section>
    <section className={`company-intro service-introduction service-editorial${hasChecklistIntro ? " nj-checklist-intro" : ""}`} aria-labelledby="new-jersey-intro-title" data-space-top="100" data-space-bottom="100">
      <ServiceIntroduction locationLabel={content.name} photo={<img className="service-intro-photo" src="/assets/home-introduction-truck.webp" width="1678" height="937" alt="Flat Rate Junk Removal truck ready for collection" loading="lazy" />}>
        <div className="intro-copy"><h2 id="new-jersey-intro-title"><Title text={intro.title} /></h2><Copy block={intro} /><div className="brooklyn-actions"><Actions /></div></div>
      </ServiceIntroduction>
    </section>
    <BrooklynLoadPricing loads={content.loads} heading={<Title text={content.pricingTitle} />} description={content.pricingDescription}>
      {[
        "/junk-removal-service-somerset-nj/",
        "/junk-removal-service-fort-lee-nj/",
        "/junk-removal-service-secaucus-nj/",
      ].includes(content.route)
        ? <AreaServiceCards descriptions={content.pricingDescription} />
        : null}
    </BrooklynLoadPricing>
    {sections.map((block, i) => content.route === "/junk-removal-service-colonia-nj/" && block.title === "Our Professional Junk Removal Services in Colonia, NJ" ?
      <AreaServiceGrid key={i} block={block} services={coloniaServices} /> :
      content.route === "/junk-removal-service-warren-nj/" && block.title.startsWith("Our Professional Junk Removal Service") ?
      <section key={i} className="brooklyn-editorial new-jersey-editorial warren-services" aria-labelledby="warren-services-title">
        <div className="brooklyn-shell">
          <h2 id="warren-services-title"><Title text={block.title} /></h2>
          <AreaServiceCards descriptions={block.segments.map(segment => segment.text)} />
          <div className="brooklyn-actions"><Actions /></div>
        </div>
      </section> :
      content.route === "/junk-removal-service-red-bank-nj/" && block.title === "Get Cleanout Service At Flat Rate Junk Removal" ?
      <RedBankCleanouts key={i} block={block} /> :
      content.route === "/junk-removal-service-oak-ridge-nj/" && block.title === "Our Services" ?
      <OakRidgeServices key={i} block={block} /> :
      content.route === "/junk-removal-service-martinsville-nj/" && block.title.includes("Eco-Friendly Junk Removal Company") ?
      <MartinsvillePolicy key={i} block={block} /> :
      content.route === "/junk-removal-service-linden-nj/" && block.title === "We Are A Responsible Junk Removal Company" ?
      <LindenResponsibility key={i} block={block} /> :
      isMontclair && block.title.endsWith("Your First Priority") ?
      <AreaReasons key={i} block={block} /> :
      (content.route === "/junk-removal-service-hawthorne-nj/" && block.title.startsWith("A Wide Range")) ||
      (["/junk-removal-service-montville-nj/", "/junk-removal-service-monroe-township-nj/"].includes(content.route) &&
        block.title.includes("Offers Multiple Junk Removal Services")) ?
      <AreaServiceGrid key={i} block={block} photo={<SectionImage block={block} index={i} />} /> :
      (content.route === "/junk-removal-service-montgomery-nj/" && block.title.includes("Offers Multiple Junk Removal Service")) ||
      (isMontclair && block.title.includes("Offers Multiple Junk Removal Services")) ||
      (isMorristown && block.title.startsWith("Get a Wide Range")) ?
      <AreaServiceGrid key={i} block={block} /> :
      isMorristown && block.title === "Reason To Hire Flat Rate Junk Removal" ?
      <AreaReasons key={i} block={block} title={<>Reason To Hire <span>Flat Rate Junk Removal</span></>} /> :
      isShrewsbury && block.title === "When To Hire A Junk Removal Service?" ?
      <ShrewsburySituations key={i} block={block} /> :
      content.route === "/junk-removal-service-stanhope-nj/" && block.title === "How Flat Rate Junk Removal Works?" ?
      <StanhopeProcess key={i} block={block} /> :
      content.route === "/junk-removal-service-rahway-nj/" && block.title === "Get Cleanout Services At A Flat Rate" ?
      <AreaChecklist key={i} block={block} icons={rahwayCleanoutIcons} photo={<SectionImage block={block} index={i} />} /> :
      content.route === "/junk-removal-service-sparta-nj/" && block.title.startsWith("Get A Same Day") ?
      <AreaChecklist key={i} block={block} icons={spartaIcons} photo={<SectionImage block={block} index={i} />} /> :
      content.route === "/junk-removal-service-madison-nj/" && block.title.startsWith("Get Same Day Junk Removal Service") ?
      <AreaChecklist key={i} block={block} icons={sameDayIcons} /> :
      (isBelleMead && block.title === "Hire The Best Junk Removal Company At a Flat Rate") ||
      (isVauxhall && block.title === "We Make All Unwanted Junk Disappear") ?
      <AreaChecklist key={i} block={block} /> :
      isAreaBenefits(block) ?
      <AreaBenefits key={i} block={block} region="new-jersey" title={<Title text={block.title} />} actions={<Actions />} /> :
      isAreaProcess(block) ?
      <AreaProcess key={i} block={block} region="new-jersey" title={<Title text={block.title} />} actions={<Actions />} /> :
      block === cinematic ?
      <ServiceCinematicSection key={i} sectionId="new-jersey-feature" titleId="new-jersey-feature-title" title={<h2 id="new-jersey-feature-title"><Title text={block.title} /></h2>} actions={<Actions />}><Copy block={block} /></ServiceCinematicSection> :
      <section className={`brooklyn-editorial new-jersey-editorial${i % 2 ? " brooklyn-editorial-reverse" : ""}`} key={i} aria-labelledby={`new-jersey-section-${i}`}>
        <div className="brooklyn-shell brooklyn-editorial-grid"><SectionImage block={block} index={i} /><div><h2 id={`new-jersey-section-${i}`}><Title text={block.title} /></h2><Copy block={block} /><div className="brooklyn-actions"><Actions /></div></div></div>
      </section>)}
    <section className="brooklyn-call" aria-labelledby="new-jersey-call-title">
      <div className="brooklyn-shell"><div className="brooklyn-call-heading"><div><h2 id="new-jersey-call-title"><Title text={call.title} /></h2><Copy block={call} /></div><div className="brooklyn-actions"><Actions /></div></div><div className="brooklyn-service-links"><ServiceLinks mobile={false} /></div></div>
    </section>
    <ServiceClosingSections region={{ name: content.name, coverageLabel: "New Jersey", hours: content.hours, quoteCopy: call.segments.find(segment => segment.type === "paragraph")?.text }} beforeBanner={<HomeTestimonials />} />
  </>;
  return <BrooklynAreaPage content={content} mainContent={main} regional={{ coverageLabel: "New Jersey", hours: content.hours, directoryHref: "/areas-we-serve/#region-new-jersey" }} />;
}
