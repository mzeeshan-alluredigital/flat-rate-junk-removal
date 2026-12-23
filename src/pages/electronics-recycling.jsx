import ServiceCinematicSection from "../ServiceCinematicSection.jsx";
import ServiceWordMarquee from "../ServiceWordMarquee.jsx";
import ServiceClosingSections from "../ServiceClosingSections.jsx";
import ElectronicsGallery from "../ElectronicsGallery.jsx";
import ServiceIntroduction from "../ServiceIntroduction.jsx";
import ApplianceForeground from "../ApplianceForeground.jsx";
// Migrated original page content. Interactive sections use shared React components.
import React from "react";
import {
  Header,
  Gallery,
  ServicesSlider,
  ServiceTabs,
  Testimonials,
  Pricing,
  QuoteForm,
  BoroughMap,
  IntroDialog,
  OfficeDialog,
  BackToTop,
  ServiceLinks,
  ServiceFeature,
  ServiceMarquee,
  VideoTrigger,
} from "../components.jsx";
export default function Page() {
  return (
    <BoroughMap>
      <a className={"skip"} href={"#main"}>
        {"Skip to content"}
      </a>
      {"\n"}
      <Header>
        <header className={"site-header"}>
          <div className={"utility"}>
            <div className={"header-inner"}>
              <span>{"We make junk removal simple, fast and affordable"}</span>
              <div>
                <a href={"tel:18002995865"}>{"(800) 299-5865"}</a>
                <a href={"mailto:info@flatrate-junkremoval.com"}>
                  {"info@flatrate-junkremoval.com"}
                </a>
              </div>
            </div>
          </div>
          <div className={"nav-row header-inner"}>
            <a
              className={"logo"}
              href={"/"}
              aria-label={"Flat Rate Junk Removal home"}
            >
              <img
                src={
                  "https://flatrate-junkremoval.com/wp-content/uploads/2017/07/logo-1.png"
                }
                width={"243"}
                height={"97"}
                alt={"Flat Rate Junk Removal"}
              />
            </a>
            <nav className={"desktop-nav"} aria-label={"Main navigation"}>
              <a href={"/"}>{"Home"}</a>
              <a href={"/pricing/"}>
                {"Pricing"}
              </a>
              <div className={"services-nav"}>
                <button
                  className={"services-toggle"}
                  aria-expanded={"false"}
                  aria-controls={"services-menu"}
                >
                  {"Services "}
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"m6 9 6 6 6-6"}></path>
                  </svg>
                </button>
                <div id={"services-menu"} className={"mega-menu"}>
                  <div className="menu-columns" id="desktop-services">
                    <ServiceLinks mobile={false} />
                  </div>
                  <ServiceFeature />
                </div>
              </div>
              <a href={"/blog/"}>{"Blog"}</a>
              <a href={"https://flatrate-junkremoval.com/areas-we-serve/"}>
                {"Areas We Serve"}
              </a>
              <a href={"#get-a-quote"}>{"Contact Us"}</a>
            </nav>
            <a className={"header-call"} href={"#get-a-quote"}>
              {"Get a Free Quote "}
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
              </svg>
            </a>
            <button
              className={"menu-toggle"}
              aria-label={"Open navigation"}
              aria-expanded={"false"}
              aria-controls={"mobile-menu"}
            >
              <svg viewBox={"0 0 24 24"}>
                <path d={"M3 6h18M3 12h18M3 18h18"}></path>
              </svg>
            </button>
          </div>
        </header>
        {"\n"}
        <div className={"menu-backdrop"} hidden={true}></div>
        <aside
          id={"mobile-menu"}
          className={"mobile-menu"}
          aria-label={"Mobile navigation"}
          inert={true}
        >
          <div className={"mobile-top"}>
            <img
              src={
                "https://flatrate-junkremoval.com/wp-content/uploads/2017/07/logo-1.png"
              }
              width={"155"}
              alt={"Flat Rate Junk Removal"}
            />
            <button className={"menu-close"} aria-label={"Close navigation"}>
              {"×"}
            </button>
          </div>
          <nav aria-label={"Mobile main navigation"}>
            <a href={"/"}>{"Home"}</a>
            <a href={"/pricing/"}>
              {"Pricing"}
            </a>
            <details>
              <summary>{"Services"}</summary>
              <div id="mobile-services">
                <ServiceLinks mobile={true} />
              </div>
            </details>
            <a href={"/blog/"}>{"Blog"}</a>
            <a href={"https://flatrate-junkremoval.com/areas-we-serve/"}>
              {"Areas We Serve"}
            </a>
            <a href={"#get-a-quote"}>{"Contact Us"}</a>
          </nav>
          <a className={"button call"} href={"tel:18002995865"}>
            {"Call Us: (800) 299-5865"}
          </a>
          <a
            className={"mobile-email"}
            href={"mailto:info@flatrate-junkremoval.com"}
          >
            {"info@flatrate-junkremoval.com"}
          </a>
        </aside>
      </Header>
      {"\n"}
      <main id={"main"}>
        <section
          className={"appliance-hero"}
          aria-labelledby={"appliance-title"}
         data-space-top="100" data-space-bottom="100">
          <div className={"appliance-copy"}>
            <p className={"appliance-eyebrow"}>{"FLAT RATE JUNK REMOVAL"}</p>
            <h1 id={"appliance-title"}>
              {"ELECTRONICS"}
              <br /> <span>{"RECYCLING"}</span>
            </h1>
            <p className={"appliance-summary"}>
              {
                "The average American home and business is chock full of electronics, including computers, phones and office equipment."
              }
            </p>
            <div className={"appliance-actions"}>
              <a className={"button call"} href={"#get-a-quote"}>
                {"Get a Free Quote "}
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                </svg>
              </a>
              <a className={"button quote"} href={"tel:18002995865"}>
                {"Call Us: (800) 299-5865"}
              </a>
            </div>
          </div>
          <div className={"appliance-scene"}>
            <div className={"appliance-artwork"}>
              <img
                className={"appliance-backdrop"}
                src={
                  "/assets/electronics-recycling-hero-scene-white-uniform.png"
                }
                width={"2172"}
                height={"724"}
                alt={
                  "Computer, monitor, printer and laptop beside the Flat Rate Junk Removal crew"
                }
                fetchPriority={"high"}
              />
            </div>
            <img
              className={"appliance-truck"}
              src={"/assets/hero-truck-original.webp"}
              width={"1752"}
              height={"897"}
              alt={"Flat Rate Junk Removal orange Hino truck"}
              fetchPriority={"high"}
            />
            <ApplianceForeground
              inset={6}
              src="/assets/electronics-recycling-hero-scene-white-uniform.png"
              offsetX={-6}
              offsetY={0}
            />
          </div>
          <ul className={"appliance-trust"}>
            <li>
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <circle cx={"8"} cy={"7"} r={"3"}></circle>
                <circle cx={"17"} cy={"8"} r={"3"}></circle>
                <path
                  d={"M2 21v-4a6 6 0 0 1 12 0v4Zm12-10a6 6 0 0 1 8 6v4h-5"}
                ></path>
              </svg>
              <span>{"Two man crew"}</span>
            </li>
            <li>
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path d={"m3 3 3 1 4 15h11M8 6l9-2 3 10-9 2Z"}></path>
                <circle cx={"11"} cy={"21"} r={"1"}></circle>
                <circle cx={"20"} cy={"21"} r={"1"}></circle>
              </svg>
              <span>{"All the needed equipment"}</span>
            </li>
            <li>
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path
                  d={
                    "m2 11 5-6 5 1 5-1 5 6-7 8-3-1-3 1-6-7m4-7 3 3-3 3 3 3 4-4 6 6M2 11l3 3m12-9-5 1"
                  }
                ></path>
              </svg>
              <span>{"Friendly and professional"}</span>
            </li>
          </ul>
        </section>
        <section
          className={"company-intro service-introduction service-editorial"}
          id={"service-introduction"}
          aria-labelledby={"appliance-intro-title"}
         data-space-top="100" data-space-bottom="100">
          <ServiceIntroduction
            photo={
              <img
                className={"service-intro-photo"}
                src={"/assets/electronics-office-collection.png"}
                alt={
                  "Used laptops, flat-screen monitors, keyboards and a printer grouped for electronics recycling"
                }
                width={"1448"}
                height={"1086"}
                loading={"lazy"}
              />
            }
          >
            <div className={"intro-copy"}>
              <h2 id={"appliance-intro-title"}>
                {"Electronic Waste "}
                <span>{"Disposal"}</span>
              </h2>
              <p>
                {
                  "The average American home and business is chock full of electronics, including computers, phones and office equipment. It seems like every day, software and hardware components are being upgraded, making the equipment we use virtually obsolete. All that innovation can be great for electronics companies and the consumers and businesses that benefit from state-of-the-art electronics – but getting rid of the old, outdated stuff can be a real headache."
                }
              </p>
              <div className={"intro-actions"}>
                <a className={"button call"} href={"tel:18002995865"}>
                  {"Call Us: (800) 299-5865"}
                </a>
                <a className={"button quote"} href={"#get-a-quote"}>
                  {"Get a Free Quote "}
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                  </svg>
                </a>
              </div>
            </div>
          </ServiceIntroduction>
        </section>
        <section
          className={"service-highlight"}
          id={"service-detail"}
          aria-labelledby={"service-section-1"}
         data-space-top="100" data-space-bottom="100">
          <div className={"service-highlight-inner service-process-layout"}>
<div className="service-process-intro"><div className="service-highlight-heading"><h2 id={"service-section-1"}>
                {"Affordable, No-Hassle Electronics Waste "}
                <span>{"Disposal"}</span>
              </h2></div><div className={"service-highlight-actions"}>
                  <a
                    className={"button service-call-button"}
                    href={"tel:18002995865"}
                  >
                    {"Call Us: (800) 299-5865"}
                  </a>
                  <a
                    className={"button service-quote-button"}
                    href={"#get-a-quote"}
                  >
                    {"Get a Free Quote "}
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                    </svg>
                  </a>
                </div></div>
<figure className="service-highlight-photo"><img
                  src={"/assets/electronics-recycling-action-white-uniform.png"}
                  alt={"Electronics Recycling"}
                  loading={"lazy"}
                /></figure>
<div className="service-process-cards" style={{"--process-columns": 3}}><ol className={"service-highlight-points"}>
                  <li><svg className="service-process-icon" viewBox="0 0 40 40" aria-hidden="true"><circle cx="14" cy="12" r="5"/><path d="M4 33v-5a10 10 0 0 1 20 0v5ZM25 7a5 5 0 0 1 0 10m2 4a10 10 0 0 1 9 7v5h-7"/></svg>
                    <span
                      className={"service-highlight-index"}
                      aria-hidden={"true"}
                    >
                      {"01"}
                    </span>
                    <p>
                      {
                        "That’s because even though you may not realize it, you can’t just heave an old computer or fax machine into your garbage can and forget about it. Electronic devices contain materials considered environmentally hazardous, and tossing them into landfills poses a significant threat to drinking water, the soil and even the air we breathe."
                      }
                    </p>
                  </li>
                  <li><svg className="service-process-icon" viewBox="0 0 40 40" aria-hidden="true"><path d="M5 9h21v21H5Zm21 8h7l5 8v5H26M2 16h9M1 21h8M3 26h6"/><circle cx="12" cy="31" r="4"/><circle cx="31" cy="31" r="4"/></svg>
                    <span
                      className={"service-highlight-index"}
                      aria-hidden={"true"}
                    >
                      {"02"}
                    </span>
                    <p>
                      {
                        "As a result, most electronics have very specific rules and regulations regarding their disposal, and if you run afoul of those rules, you can be fined – heavily. Knowing where and how to dispose of electronics properly can be a hassle too, especially since the regulations regarding their proper and safe disposal seem to change about as often as the electronics themselves."
                      }
                    </p>
                  </li>
                  <li><svg className="service-process-icon" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="16"/><path d="m11 20 6 6 12-13"/></svg>
                    <span
                      className={"service-highlight-index"}
                      aria-hidden={"true"}
                    >
                      {"03"}
                    </span>
                    <p>
                      {
                        "In short, getting rid of e-waste can be a real hassle for the average DIYer. The solution: Hire an established junk disposal company with experience in handling electronics."
                      }
                    </p>
                  </li>
                </ol></div>
</div>
</section>
        <section
          className={"service-design service-devices premium-item-gallery"}
          aria-labelledby={"service-section-2"}
         data-space-top="100" data-space-bottom="100">
          <div className={"service-design-inner"}>
            <h2 id={"service-section-2"}>
              {"Flat Rate Junk Removal: NYC Electronics "}
              <span>{"Disposal Experts"}</span>
            </h2>
            <p className={"service-devices-lead"}>
              {
                "Whether you have a whole office full of old electronics or just a few items you need to get rid of, Flat Rate Junk Removal can help. Our experienced waste disposal team knows the disposal rules and regulations inside-out, and we can ensure your electronic items will disposed of properly in accordance with current regulations for the least possible impact on the environment. We take all sorts of electronic devices, including: "
              }
            </p>
            <ElectronicsGallery>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <rect
                    x={"2"}
                    y={"3"}
                    width={"13"}
                    height={"11"}
                    rx={"1.5"}
                  ></rect>
                  <path d={"M8 14v4m-4 0h8"}></path>
                  <rect
                    x={"18"}
                    y={"3"}
                    width={"4"}
                    height={"17"}
                    rx={"1"}
                  ></rect>
                  <path d={"M20 6v2m0 9v.1"}></path>
                </svg></span>
                <span>{"Desktop Computers"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <path d={"M5 16V4h14v12M2 16h20l-2 4H4Z"}></path>
                </svg></span>
                <span>{"Laptops"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <rect
                    x={"3"}
                    y={"5"}
                    width={"18"}
                    height={"14"}
                    rx={"2"}
                  ></rect>
                  <path
                    d={
                      "M7 2v3m5-3v3m5-3v3M7 19v3m5-3v3m5-3v3M3 9H1m2 5H1m22-5h-2m2 5h-2"
                    }
                  ></path>
                  <rect
                    x={"8"}
                    y={"9"}
                    width={"8"}
                    height={"6"}
                    rx={"1"}
                  ></rect>
                </svg></span>
                <span>{"Other Computer Devices"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <rect
                    x={"13"}
                    y={"2"}
                    width={"8"}
                    height={"20"}
                    rx={"2"}
                  ></rect>
                  <path
                    d={
                      "M16 5h2m-1 14v.1M9 5 6 3 3 6c-1 5 2 11 7 14l2-3-3-3-2 1c-2-2-3-4-3-6l2-1Z"
                    }
                  ></path>
                </svg></span>
                <span>{"Telephones and Cell Phones"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <rect
                    x={"2"}
                    y={"5"}
                    width={"20"}
                    height={"14"}
                    rx={"2"}
                  ></rect>
                  <path d={"m8 2 4 3 4-3m-9 20h10"}></path>
                </svg></span>
                <span>{"Televisions"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <path d={"M7 9V2h12v7M7 20H3V9h18v11h-4M7 16h10v6H7Z"}></path>
                  <path d={"M5 12h2m4 0h1m3 0h1m-5-7h5"}></path>
                </svg></span>
                <span>{"Fax Machines"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <path
                    d={
                      "M6 8V2h12v6M4 8h16v14H4Zm3 9h10v5H7Zm0-6h4m5 0h1m-9 3h9"
                    }
                  ></path>
                </svg></span>
                <span>{"Copiers"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <rect
                    x={"2"}
                    y={"3"}
                    width={"20"}
                    height={"14"}
                    rx={"2"}
                  ></rect>
                  <path d={"M12 17v4m-5 0h10"}></path>
                </svg></span>
                <span>{"Computer Monitors"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <rect
                    x={"2"}
                    y={"8"}
                    width={"20"}
                    height={"10"}
                    rx={"2"}
                  ></rect>
                  <path d={"M5 12h7m-7 3h7m6-3v.1m-3 3h4"}></path>
                  <circle cx={"12"} cy={"4"} r={"2"}></circle>
                </svg></span>
                <span>{"DVD Players"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <rect
                    x={"2"}
                    y={"5"}
                    width={"20"}
                    height={"14"}
                    rx={"2"}
                  ></rect>
                  <circle cx={"8"} cy={"12"} r={"4"}></circle>
                  <path d={"m7 10 3 2-3 2Zm8-1h4m-4 4h4m-4 3h2"}></path>
                </svg></span>
                <span>{"CD Players and VCRs"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <path d={"M6 8V2h12v6M6 18H3V8h18v10h-3M6 14h12v8H6Z"}></path>
                  <path d={"M17 11h1M9 17h6m-6 3h6"}></path>
                </svg></span>
                <span>{"Printers"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <rect
                    x={"2"}
                    y={"3"}
                    width={"7"}
                    height={"18"}
                    rx={"1"}
                  ></rect>
                  <rect
                    x={"15"}
                    y={"3"}
                    width={"7"}
                    height={"18"}
                    rx={"1"}
                  ></rect>
                  <circle cx={"5.5"} cy={"15"} r={"2"}></circle>
                  <circle cx={"18.5"} cy={"15"} r={"2"}></circle>
                  <path d={"M5.5 7v.1m13-.1v.1M9 9h6m-6 5h6"}></path>
                </svg></span>
                <span>{"Stereos"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <path d={"M3 7h4l2-3h6l2 3h4v14H3Z"}></path>
                  <circle cx={"12"} cy={"13"} r={"4"}></circle>
                  <path d={"M18 10h.1"}></path>
                </svg></span>
                <span>{"Cameras and Video Equipment"}</span>
              </li>
              <li>
                <span className={"gallery-icon"}><svg
                  viewBox={"0 0 24 24"}
                  aria-hidden={"true"}
                  focusable={"false"}
                  style={{
                    width: "32px",
                    height: "32px",
                    flex: "0 0 32px",
                    strokeWidth: "1.6",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                  }}
                >
                  <rect
                    x={"4"}
                    y={"2"}
                    width={"16"}
                    height={"20"}
                    rx={"2"}
                  ></rect>
                  <rect
                    x={"7"}
                    y={"5"}
                    width={"7"}
                    height={"10"}
                    rx={"1"}
                  ></rect>
                  <path
                    d={"M17 6v3m-1 3h2m-11 6h10m-9-10h1m2 0h1m-4 4h1m2 0h1"}
                  ></path>
                </svg></span>
                <span>
                  {"Vending and Cash-Handling Electronics… and More"}
                </span>
              </li>
            </ElectronicsGallery>
          </div>
          <div className={"service-section-actions"}>
            <a
              className={"button service-call-button"}
              href={"tel:18002995865"}
            >
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}><path d={"M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3l1.5 5-2 2a16 16 0 0 0 6.4 6.4l2-2Z"}/></svg>{"Call Us: (800) 299-5865"}
            </a>
            <a className={"button service-quote-button"} href={"#get-a-quote"}>
              {"Get a Free Quote "}
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
              </svg>
            </a>
          </div>
        </section>
        <section
          className={"service-design service-assurance"}
          aria-labelledby={"service-section-3"}
         data-space-top="100" data-space-bottom="50">
          <div className="service-design-inner electronics-assurance-layout"><div className="electronics-assurance-copy"><h2 id={"service-section-3"}>
              {"We Remove Most Electronics, "}
              <span>{"Including"}</span>
            </h2><div className="electronics-assurance-text"><p>{"We remove all types of different appliances including"}</p><p>
                  {
                    "Plus, we offer complete cleanouts and handle mixed loads, so you don’t have to worry about separating your items prior to hauling and disposal"
                  }
                </p></div><div className={"service-section-actions"}>
            <a
              className={"button service-call-button"}
              href={"tel:18002995865"}
            >
              {"Call Us: (800) 299-5865"}
            </a>
            <a className={"button service-quote-button"} href={"#get-a-quote"}>
              {"Get a Free Quote "}
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
              </svg>
            </a>
          </div></div><figure className="electronics-assurance-photo"><img src="/assets/electronics-pickup-crew.webp" width="1448" height="1086" loading="lazy" alt="Two removal crew members collecting a monitor, laptops, cables, printer and desktop computers"/><span className="electronics-assurance-recycle" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/></svg></span></figure></div></section>
        <ServiceCinematicSection sectionId="service-final-content" titleId="service-section-4" title={<h2 id={"service-section-4"}>
                {"Get Rid Of Your Electronics Responsibly "}
                <span>{"- And Affordably."}</span>
              </h2>} actions={<><a className="button quote" href={"#get-a-quote"}>
                  {"Get a Free Quote "}
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                  </svg>
                </a><a
                  className="button call"
                  href={"tel:18002995865"}
                >
                  {"Call Us: (800) 299-5865"}
                </a></>}>
<p>
                  {
                    "As a top-ranked electronics waste removal company in New York City, we provide dependable, affordable junk disposal services for homes and businesses in Brooklyn, Manhattan, the Bronx, Queens and Staten Island. To learn more and to schedule a free evaluation and estimate."
                  }
                </p>
</ServiceCinematicSection>
<ServiceWordMarquee />
<section
          className={"home-testimonials"}
          id={"testimonials"}
          aria-labelledby={"testimonials-title"}
         data-space-top="100" data-space-bottom="100">
          <div className={"testimonials-grid"}>
            <div className={"testimonials-photo"}>
              <img
                src={
                  "https://flatrate-junkremoval.com/wp-content/uploads/2021/04/7-1-scaled.jpg.webp"
                }
                alt={"Flat Rate Junk Removal service truck"}
                width={"1920"}
                height={"1071"}
                loading={"lazy"}
              />
              <div className={"photo-rating"}>
                <strong>{"5 STAR"}</strong>
                <div>
                  <span
                    className={"review-stars"}
                    aria-label={"5 out of 5 stars"}
                  >
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path
                        d={
                          "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                        }
                      ></path>
                    </svg>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path
                        d={
                          "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                        }
                      ></path>
                    </svg>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path
                        d={
                          "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                        }
                      ></path>
                    </svg>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path
                        d={
                          "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                        }
                      ></path>
                    </svg>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path
                        d={
                          "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                        }
                      ></path>
                    </svg>
                  </span>
                  <p>{"Client testimonials"}</p>
                </div>
              </div>
            </div>
            <div className={"testimonials-content"}>
              <p className={"testimonials-eyebrow"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path
                    d={
                      "M8 4H4v12h7V9H7c0-2 1-3 3-3M19 4h-4v12h7V9h-4c0-2 1-3 3-3"
                    }
                  ></path>
                </svg>
                {"Client testimonials"}
              </p>
              <h2 id={"testimonials-title"}>
                {"Client "}
                <span>{"testimonials"}</span>
              </h2>
              <Testimonials>
                <div
                  className={"reviews-carousel"}
                  role={"region"}
                  aria-roledescription={"carousel"}
                  aria-label={"Customer testimonials"}
                >
                  <div className={"review-card"}>
                    <div className={"review-card-top"}>
                      <svg
                        className={"review-quote"}
                        viewBox={"0 0 32 32"}
                        aria-hidden={"true"}
                      >
                        <path
                          d={
                            "M5 5h8v12c0 7-3 10-8 10v-5c3 0 3-2 3-5H5ZM20 5h8v12c0 7-3 10-8 10v-5c3 0 3-2 3-5h-3Z"
                          }
                        ></path>
                      </svg>
                      <span className={"review-label"}>
                        {"Customer review"}
                      </span>
                    </div>
                    <span
                      className={"review-stars"}
                      aria-label={"5 out of 5 stars"}
                    >
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path
                          d={
                            "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                          }
                        ></path>
                      </svg>
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path
                          d={
                            "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                          }
                        ></path>
                      </svg>
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path
                          d={
                            "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                          }
                        ></path>
                      </svg>
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path
                          d={
                            "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                          }
                        ></path>
                      </svg>
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path
                          d={
                            "m12 2 3 6.2 6.8 1-4.9 4.8 1.2 6.8L12 17.6l-6.1 3.2 1.2-6.8-4.9-4.8 6.8-1Z"
                          }
                        ></path>
                      </svg>
                    </span>
                    <article className={"review-slide"}>
                      <h3>{"100% Satisfaction"}</h3>
                      <blockquote>
                        {
                          "“I highly recommend this company. I booked their service in the morning for my hot tub removal and they came out the same day in the given time window. Professionally removed the hot tub without damaging any other part of my property. Hassle-free service.”"
                        }
                      </blockquote>
                      <div className={"review-person"}>
                        <span className={"review-avatar"} aria-hidden={"true"}>
                          {"J"}
                        </span>
                        <div>
                          <strong>{"jack Smith"}</strong>
                        </div>
                      </div>
                    </article>
                    <article className={"review-slide"} hidden={true}>
                      <h3>{"Highly Recommended"}</h3>
                      <blockquote>
                        {
                          "“Harry was great to work with, the price was reasonable and scheduling was pretty easy. I contacted them via website and set an appointment for the same day service. The company responded quickly and quote a fair amount. I will definitely call them again for any junk removal job and recommend them to all.”"
                        }
                      </blockquote>
                      <div className={"review-person"}>
                        <span className={"review-avatar"} aria-hidden={"true"}>
                          {"D"}
                        </span>
                        <div>
                          <strong>{"Dave Newton"}</strong>
                        </div>
                      </div>
                    </article>
                    <article className={"review-slide"} hidden={true}>
                      <h3>{"Professionals"}</h3>
                      <blockquote>
                        {
                          "“We were shifting our house and we had lots of useless things which needs to be removed. My wife and I decided to remove the pile of junk. My friend recommended me Flatrate Junk Removal they were reliable and professional throughout the job. I highly recommend to all.”"
                        }
                      </blockquote>
                      <div className={"review-person"}>
                        <span className={"review-avatar"} aria-hidden={"true"}>
                          {"G"}
                        </span>
                        <div>
                          <strong>{"Grant Thompson"}</strong>
                        </div>
                      </div>
                    </article>
                  </div>
                  <div className={"review-navigation"}>
                    <div
                      className={"review-dots"}
                      aria-label={"Choose customer testimonial"}
                    >
                      <button
                        type={"button"}
                        aria-label={"Show testimonial from jack Smith"}
                        aria-current={"true"}
                      ></button>
                      <button
                        type={"button"}
                        aria-label={"Show testimonial from Dave Newton"}
                        aria-current={"false"}
                      ></button>
                      <button
                        type={"button"}
                        aria-label={"Show testimonial from Grant Thompson"}
                        aria-current={"false"}
                      ></button>
                    </div>
                    <span className={"review-count"} aria-hidden={"true"}>
                      {"01 / 03"}
                    </span>
                    <button
                      className={"review-prev"}
                      type={"button"}
                      aria-label={"Previous testimonial"}
                    >
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M20 12H4m6-6-6 6 6 6"}></path>
                      </svg>
                    </button>
                    <button
                      className={"review-next"}
                      type={"button"}
                      aria-label={"Next testimonial"}
                    >
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                      </svg>
                    </button>
                  </div>
                  <p
                    className={"review-announcement sr-only"}
                    aria-live={"polite"}
                  ></p>
                </div>
              </Testimonials>
            </div>
          </div>
        </section>
        <ServiceClosingSections />
</main>
      <footer className={"site-footer"} id={"footer"}>
        <div className={"site-footer-inner"}>
          <div className={"site-footer-main"}>
            <div className={"site-footer-brand"}>
              <a href={"/"} aria-label={"Flat Rate Junk Removal home"}>
                <img
                  src={
                    "https://flatrate-junkremoval.com/wp-content/uploads/2017/07/logo-1.png"
                  }
                  width={"243"}
                  height={"97"}
                  alt={"Flat Rate Junk Removal"}
                  loading={"lazy"}
                />
              </a>
              <p>
                {
                  "Flat Rate Junk Removal is a Brooklyn-based junk removal service that proudly serves all of New York City."
                }
              </p>
              <a className={"site-footer-area"} href={"/#borough-map"}>
                {"We Proudly Serve All of New York City"}
              </a>
              <a className={"footer-trust-badge"} href="https://www.shopperapproved.com/reviews/flatrate-junkremoval.com/" target="_blank" rel="noopener noreferrer" aria-label="Read Flat Rate Junk Removal reviews on Shopper Approved (opens in a new tab)">
                <img
                  src={"/assets/shopper-approved-logo.svg"}
                  width={"261"}
                  height={"42"}
                  alt={"Shopper Approved"}
                  loading={"lazy"}
                />
              </a>
            </div>
            <nav className={"site-footer-nav"} aria-label={"Footer Explore"}>
              <h3>{"Explore"}</h3>
              <a href={"/"}>{"Home"}</a>
              <a href={"/#junk-removal-services"}>{"Our services"}</a>
              <a href={"/pricing/"}>{"Pricing"}</a>
              <a href={"/#testimonials"}>{"Customer reviews"}</a>
              <a href={"#get-a-quote"}>{"Get a quote"}</a>
              <a href={"/blog/"}>{"Blog"}</a>
            </nav>
            <nav
              className={"site-footer-nav"}
              aria-label={"Footer Our services"}
            >
              <h3>{"Our services"}</h3>
              <a href={"/#junk-removal-services"}>{"Residential removal"}</a>
              <a href={"/#office-clean-outs"}>{"Office junk removal"}</a>
              <a href={"/furniture-removal/"}>{"Furniture removal"}</a>
              <a href={"/appliance-removal/"}>{"Appliance removal"}</a>
              <a href={"/#junk-removal-services"}>{"Estate cleanouts"}</a>
              <a href={"/#junk-removal-services"}>{"Construction cleanup"}</a>
            </nav>
            <div className={"site-footer-contact"}>
              <h3>{"Contact Us"}</h3>
              <a href={"tel:18002995865"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path
                    d={
                      "m7 3 3 5-3 3c2 3 3 4 6 6l3-3 5 3c-1 4-3 5-6 4C8 19 5 16 3 9 2 6 3 4 7 3Z"
                    }
                  ></path>
                </svg>
                <span>{"(800) 299-5865"}</span>
              </a>
              <a href={"mailto:info@flatrate-junkremoval.com"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect
                    x={"2"}
                    y={"4"}
                    width={"20"}
                    height={"16"}
                    rx={"2"}
                  ></rect>
                  <path d={"m2 6 10 7L22 6"}></path>
                </svg>
                <span>{"info@flatrate-junkremoval.com"}</span>
              </a>
              <div>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <circle cx={"12"} cy={"12"} r={"9"}></circle>
                  <path d={"M12 6v6l4 2"}></path>
                </svg>
                <p>
                  {"7 days a week"}
                  <br />
                  {"8 a.m. to 8 p.m."}
                </p>
              </div>
              <a href={"/#borough-map"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path
                    d={"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"}
                  ></path>
                  <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
                </svg>
                <span>{"Serving all five NYC boroughs"}</span>
              </a>
            </div>
          </div>
          <div className={"site-footer-community"}>
            <div>
              <h3>{"Follow Us"}</h3>
            </div>
            <div className={"site-footer-socials"}>
              <a
                href={
                  "https://www.google.com/search?q=Flat+Rate+Junk+Removal+Brooklyn"
                }
                target={"_blank"}
                rel={"noreferrer"}
                aria-label={"Google Reviews"}
                title={"Google Reviews"}
              >
                <svg viewBox={"0 0 24 24"} role={"img"} aria-label={"Google"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                    }
                  ></path>
                </svg>
                <span>{"Google Reviews"}</span>
              </a>
              <a
                href={
                  "https://www.yelp.com/search?find_desc=Flat+Rate+Junk+Removal&find_loc=Brooklyn%2C+NY"
                }
                target={"_blank"}
                rel={"noreferrer"}
                aria-label={"Yelp"}
                title={"Yelp"}
              >
                <svg viewBox={"0 0 24 24"} role={"img"} aria-label={"Yelp"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "m7.6885 15.1415-3.6715.8483c-.3769.0871-.755.183-1.1452.155-.2611-.0188-.5122-.0414-.7606-.213a1.179 1.179 0 0 1-.331-.3594c-.3486-.5519-.3656-1.3661-.3697-2.0004a6.2874 6.2874 0 0 1 .3314-2.0642 1.857 1.857 0 0 1 .1073-.2474 2.3426 2.3426 0 0 1 .1255-.2165 2.4572 2.4572 0 0 1 .1563-.1975 1.1736 1.1736 0 0 1 .399-.2831 1.082 1.082 0 0 1 .4592-.0837c.2355.0016.5139.052.91.1734.0555.0191.1237.0382.1856.0572.3277.1013.7048.2404 1.1499.3987.6863.2404 1.3663.487 2.0463.7397l1.2117.4423c.2217.0807.4363.18.6412.297.174.0984.3273.2298.4512.387a1.217 1.217 0 0 1 .192.4309 1.2205 1.2205 0 0 1-.872 1.4522c-.0468.0151-.0852.0239-.1085.0293l-1.105.2553-.0031-.001zM18.8208 7.565a1.8506 1.8506 0 0 0-.2042-.1754 2.4082 2.4082 0 0 0-.2077-.1394 2.3607 2.3607 0 0 0-.2269-.109 1.1705 1.1705 0 0 0-.482-.0796 1.0862 1.0862 0 0 0-.4498.1263c-.2107.1048-.4388.2732-.742.5551-.042.0417-.0947.0886-.142.133-.2502.2351-.5286.5252-.8599.863a114.6363 114.6363 0 0 0-1.5166 1.5629l-.8962.9293a4.1897 4.1897 0 0 0-.4466.5483 1.541 1.541 0 0 0-.2364.5459 1.2199 1.2199 0 0 0 .0107.4518l.0046.02a1.218 1.218 0 0 0 1.4184.923 1.162 1.162 0 0 0 .1105-.0213l4.7781-1.104c.3766-.087.7587-.1667 1.097-.3631.2269-.1316.4428-.262.5909-.5252a1.1793 1.1793 0 0 0 .1405-.4683c.0733-.6512-.2668-1.3908-.5403-1.963a6.2792 6.2792 0 0 0-1.2001-1.7103zM8.9703.0754a8.6724 8.6724 0 0 0-.83.1564c-.2754.066-.548.1383-.8146.2236-.868.2844-2.0884.8063-2.295 1.8065-.1165.5655.1595 1.1439.3737 1.66.2595.6254.614 1.1889.9373 1.7777.8543 1.5545 1.7245 3.0993 2.5922 4.6457.259.4617.5416 1.0464 1.043 1.2856a1.058 1.058 0 0 0 .1013.0383c.2248.0851.4699.1016.7041.0471a4.3015 4.3015 0 0 0 .0418-.0097 1.2136 1.2136 0 0 0 .5658-.3397 1.1033 1.1033 0 0 0 .079-.0822c.3463-.435.3454-1.0833.3764-1.6134.1042-1.771.2139-3.5423.3009-5.3142.0332-.6712.1055-1.3333.0655-2.0096-.0328-.5579-.0368-1.1984-.3891-1.6563-.6218-.8073-1.9476-.741-2.8523-.6158zm2.084 15.9505a1.1053 1.1053 0 0 0-1.2306-.4145 1.1398 1.1398 0 0 0-.1526.0633 1.4806 1.4806 0 0 0-.2171.1354c-.1992.1475-.3668.3392-.5196.5315-.0386.049-.074.1143-.12.1562l-.7686 1.0573a113.9168 113.9168 0 0 0-1.2913 1.789c-.278.3895-.5184.7184-.7083 1.0094-.036.0547-.0734.116-.1075.1647-.2277.3522-.3566.6092-.4228.8381a1.0945 1.0945 0 0 0-.046.4721c.0211.1655.0768.3246.1635.467.046.0715.0957.1406.1487.207a2.334 2.334 0 0 0 .1754.1825 1.843 1.843 0 0 0 .2108.1732c.5304.369 1.1112.6342 1.722.8391a6.0958 6.0958 0 0 0 1.5716.3004c.091.0046.1821.0025.2728-.006a2.3878 2.3878 0 0 0 .2506-.0351 2.3862 2.3862 0 0 0 .2447-.071 1.1927 1.1927 0 0 0 .4175-.2658c.1127-.113.1994-.249.2541-.3989.0889-.2214.1473-.5026.1857-.92.0034-.0593.0118-.1305.0177-.1958.0304-.3463.0443-.7531.0666-1.2315.0375-.7357.067-1.4681.0903-2.2026 0 0 .0495-1.3053.0494-1.306.0113-.3008.002-.6342-.0814-.9336a1.396 1.396 0 0 0-.1756-.4054zm8.6754 2.0439c-.1605-.176-.3878-.3514-.7462-.5682-.0518-.0288-.1124-.0674-.1684-.1009-.2985-.1795-.658-.3684-1.078-.5965a120.7615 120.7615 0 0 0-1.9427-1.042l-1.1515-.6107c-.0597-.0175-.1203-.0607-.1766-.0878-.2212-.1058-.4558-.2045-.6992-.2498a1.4915 1.4915 0 0 0-.2545-.0265 1.1527 1.1527 0 0 0-.1648.01 1.1077 1.1077 0 0 0-.9227.9133 1.4186 1.4186 0 0 0 .0159.439c.0563.3065.1932.6096.3346.875l.615 1.1526c.3422.65.6884 1.2963 1.0435 1.9406.229.4202.4196.7799.5982 1.078.0338.056.0721.1163.1011.1682.2173.3584.392.584.569.7458.1146.1107.252.195.4026.247.1583.0525.326.071.4919.0546a2.368 2.368 0 0 0 .251-.0435c.0817-.022.1622-.048.241-.0784a1.863 1.863 0 0 0 .2475-.1143 6.1018 6.1018 0 0 0 1.2818-.9597c.4596-.4522.8659-.9454 1.182-1.51.044-.08.0819-.163.1138-.2483a2.49 2.49 0 0 0 .0773-.2411c.0186-.083.033-.1669.0429-.2513a1.188 1.188 0 0 0-.0565-.491 1.0933 1.0933 0 0 0-.248-.4041zm2.86 3.742a.8523.8523 0 0 1-.111.4236c-.074.132-.178.2377-.3115.3172a.8428.8428 0 0 1-.4385.119.847.847 0 0 1-.4373-.1179.8526.8526 0 0 1-.3125-.3171.8548.8548 0 0 1-.111-.4248c0-.1526.038-.2958.1143-.4294a.8405.8405 0 0 1 .315-.3159.849.849 0 0 1 .4315-.1156.8514.8514 0 0 1 .4294.1144.84.84 0 0 1 .316.3148.8494.8494 0 0 1 .1156.4317zm-.1202 0c0-.1328-.0332-.256-.0996-.3698s-.1564-.2038-.2702-.2702a.7125.7125 0 0 0-.371-.1007.7204.7204 0 0 0-.3698.0996.7487.7487 0 0 0-.2713.2702.7181.7181 0 0 0-.0996.3709c0 .132.0332.2557.0996.371a.7355.7355 0 0 0 .2713.2713.7354.7354 0 0 0 .3698.0985.7205.7205 0 0 0 .3698-.0996.7423.7423 0 0 0 .2702-.2691.7186.7186 0 0 0 .1008-.3721zm-.577.0584.2724.4522h-.1922l-.237-.4052h-.1546v.4052h-.1695v-1.02h.2988c.1268 0 .2195.0247.2783.0744.0595.0496.0892.1252.0892.2267a.2785.2785 0 0 1-.0492.1625c-.032.0466-.0775.0813-.1362.1042zm-.0412-.1408a.1532.1532 0 0 0 .056-.1214c0-.0573-.0164-.0981-.0491-.1225-.0329-.0251-.0847-.0377-.1557-.0377h-.1214v.3285h.1237c.061 0 .1098-.0157.1465-.047z"
                    }
                  ></path>
                </svg>
                <span>{"Yelp"}</span>
              </a>
              <a
                href={
                  "https://www.houzz.com/professionals/query/flat-rate-junk-removal"
                }
                target={"_blank"}
                rel={"noreferrer"}
                aria-label={"Houzz"}
                title={"Houzz"}
              >
                <svg viewBox={"0 0 24 24"} role={"img"} aria-label={"Houzz"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M1.27 0V24H9.32V16.44H14.68V24H22.73V10.37L6.61 5.75V0H1.27Z"
                    }
                  ></path>
                </svg>
                <span>{"Houzz"}</span>
              </a>
              <a
                href={"https://www.facebook.com/flatratejunkremoval/"}
                target={"_blank"}
                rel={"noreferrer"}
                aria-label={"Facebook"}
                title={"Facebook"}
              >
                <svg viewBox={"0 0 24 24"} role={"img"} aria-label={"Facebook"}>
                  <path
                    fill={"currentColor"}
                    d={
                      "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"
                    }
                  ></path>
                </svg>
                <span>{"Facebook"}</span>
              </a>
              <a
                href={"https://www.instagram.com/flatratejunkremoval/?hl=en"}
                target={"_blank"}
                rel={"noreferrer"}
                aria-label={"Instagram"}
                title={"Instagram"}
              >
                <svg
                  viewBox={"0 0 24 24"}
                  role={"img"}
                  aria-label={"Instagram"}
                >
                  <path
                    fill={"currentColor"}
                    d={
                      "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"
                    }
                  ></path>
                </svg>
                <span>{"Instagram"}</span>
              </a>
            </div>
          </div>
          <div className={"site-footer-signature"} aria-hidden={"true"}>
            <svg
              className={"footer-wordmark"}
              viewBox={"0 0 1000 170"}
              aria-hidden={"true"}
              focusable={"false"}
            >
              <text
                x={"0"}
                y={"155"}
                textLength={"1000"}
                lengthAdjust={"spacingAndGlyphs"}
              >
                {"FLAT RATE"}
                <tspan className={"signature-dot"}>{"."}</tspan>
              </text>
            </svg>
            <div>
              <span>{"JUNK REMOVAL"}</span>
              <span>{"We Proudly Serve All of New York City"}</span>
            </div>
          </div>
          <div className={"site-footer-bottom"}>
            <p>
              {"© "}
              <span className={"footer-year"}>{"2026"}</span>
              {" Flat Rate Junk Removal."}
              <br />
              {"All rights reserved."}
            </p>
            <a
              className={"site-footer-credit"}
              href={"https://alluredigital.net/"}
            >
              <span>{"Designed & managed by"}</span>
              <img
                src={"/assets/allure-digital-logo.png"}
                width={"625"}
                height={"137"}
                alt={"Allure Digital"}
                loading={"lazy"}
              />
            </a>
            <a href={"/privacy-policy/"}>
              {"Privacy Policy"}
            </a>
          </div>
        </div>
      </footer>
      <svg
        className={"brand-color-filters"}
        width={"0"}
        height={"0"}
        aria-hidden={"true"}
        focusable={"false"}
      >
        <defs>
          <filter
            id={"allure-footer-colors"}
            colorInterpolationFilters={"sRGB"}
          >
            <feColorMatrix
              type={"matrix"}
              values={"0 0 0 0 1 -1.25 0 0 0 1.25 -1.25 0 0 0 1.25 0 0 0 1 0"}
            ></feColorMatrix>
          </filter>
        </defs>
      </svg>
      {"\n"}
      <BackToTop>
        <button className={"back-top"} aria-label={"Back to top"} hidden={true}>
          <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
            <path d={"m5 14 7-7 7 7"}></path>
          </svg>
        </button>
      </BackToTop>
    </BoroughMap>
  );
}
