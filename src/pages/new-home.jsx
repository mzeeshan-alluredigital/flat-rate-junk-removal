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
              <a href={"/"} aria-current={"page"}>
                {"Home"}
              </a>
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
            <a href={"/"} aria-current={"page"}>
              {"Home"}
            </a>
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
        <section className={"cinema-hero"} aria-labelledby={"hero-title"}>
          <img
            className={"cinema-photo"}
            alt={""}
            fetchPriority={"high"}
            src={"/new-home/manhattan-1672.webp"}
            srcSet={
              "/new-home/manhattan-900.webp 900w, /new-home/manhattan-1672.webp 1672w"
            }
            sizes={"100vw"}
          />
          <svg
            className={"cinema-title"}
            viewBox={"0 0 2000 310"}
            preserveAspectRatio={"none"}
            aria-hidden={"true"}
            focusable={"false"}
          >
            <g className={"hero-title-letter"} data-letter={"F"}>
              <g
                fill={"#ed8e00"}
                transform={
                  "translate(4 306) scale(0.16969077434193713 -0.20227729403884795) translate(-188 0)"
                }
              >
                <path
                  transform={"translate(0 0)"}
                  d={"M188 1493H1227V1202H573V924H1188V633H573V0H188Z"}
                ></path>
              </g>
            </g>
            <g className={"hero-title-letter"} data-letter={"L"}>
              <g
                fill={"#ed8e00"}
                transform={
                  "translate(4 306) scale(0.16969077434193713 -0.20227729403884795) translate(-188 0)"
                }
              >
                <path
                  transform={"translate(1364 0)"}
                  d={"M188 1493H573V291H1249V0H188Z"}
                ></path>
              </g>
            </g>
            <g className={"hero-title-letter"} data-letter={"A"}>
              <g
                fill={"#ed8e00"}
                transform={
                  "translate(4 306) scale(0.16969077434193713 -0.20227729403884795) translate(-188 0)"
                }
              >
                <path
                  transform={"translate(2634 0)"}
                  d={
                    "M1094 272H492L397 0H10L563 1493H1022L1575 0H1188ZM588 549H997L793 1143Z"
                  }
                ></path>
              </g>
            </g>
            <g className={"hero-title-letter"} data-letter={"T"}>
              <g
                fill={"#ed8e00"}
                transform={
                  "translate(4 306) scale(0.16969077434193713 -0.20227729403884795) translate(-188 0)"
                }
              >
                <path
                  transform={"translate(4184 0)"}
                  d={"M10 1493H1386V1202H891V0H506V1202H10Z"}
                ></path>
              </g>
            </g>
            <g className={"hero-title-letter"} data-letter={"R"}>
              <g
                fill={"#ed8e00"}
                transform={
                  "translate(4 306) scale(0.16969077434193713 -0.20227729403884795) translate(-188 0)"
                }
              >
                <path
                  transform={"translate(6224 0)"}
                  d={
                    "M735 831Q856 831 908.5 876.0Q961 921 961 1024Q961 1126 908.5 1170.0Q856 1214 735 1214H573V831ZM573 565V0H188V1493H776Q1071 1493 1208.5 1394.0Q1346 1295 1346 1081Q1346 933 1274.5 838.0Q1203 743 1059 698Q1138 680 1200.5 616.5Q1263 553 1327 424L1536 0H1126L944 371Q889 483 832.5 524.0Q776 565 682 565Z"
                  }
                ></path>
              </g>
            </g>
            <g className={"hero-title-letter"} data-letter={"A"}>
              <g
                fill={"#ed8e00"}
                transform={
                  "translate(4 306) scale(0.16969077434193713 -0.20227729403884795) translate(-188 0)"
                }
              >
                <path
                  transform={"translate(7766 0)"}
                  d={
                    "M1094 272H492L397 0H10L563 1493H1022L1575 0H1188ZM588 549H997L793 1143Z"
                  }
                ></path>
              </g>
            </g>
            <g className={"hero-title-letter"} data-letter={"T"}>
              <g
                fill={"#ed8e00"}
                transform={
                  "translate(4 306) scale(0.16969077434193713 -0.20227729403884795) translate(-188 0)"
                }
              >
                <path
                  transform={"translate(9316 0)"}
                  d={"M10 1493H1386V1202H891V0H506V1202H10Z"}
                ></path>
              </g>
            </g>
            <g className={"hero-title-letter"} data-letter={"E"}>
              <g
                fill={"#ed8e00"}
                transform={
                  "translate(4 306) scale(0.16969077434193713 -0.20227729403884795) translate(-188 0)"
                }
              >
                <path
                  transform={"translate(10678 0)"}
                  d={"M188 1493H1227V1202H573V924H1188V633H573V291H1249V0H188Z"}
                ></path>
              </g>
            </g>
          </svg>
          <div className={"cinema-inner"}>
            <div className={"hero-copy"}>
              <div className={"hero-heading"}>
                <h1 id={"hero-title"}>
                  {"Welcome to Flat Rate "}
                  <span>{"Junk Removal"}</span>
                </h1>
              </div>
              <div className={"hero-message"}>
                <p>
                  {
                    "We make junk removal NYC easy by doing away with the complex pricing schemes of our competitors. You always pay our simple flat rate."
                  }
                </p>
                <div className={"hero-actions"}>
                  <a className={"button call"} href={"tel:18002995865"}>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path
                        d={
                          "M5 3h4l2 5-3 2a14 14 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z"
                        }
                      ></path>
                    </svg>
                    {"Call Us: (800) 299-5865"}
                  </a>
                  <a className={"button quote"} href={"#get-a-quote"}>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path
                        d={"M9 5H5v16h14V5h-4M9 3h6v5H9zM8 12h8m-8 4h8"}
                      ></path>
                    </svg>
                    {"Get a Free Quote "}
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section
          className={"company-intro"}
          id={"company-introduction"}
          aria-labelledby={"intro-title"}
        >
          <div className={"intro-grid intro-version-c"}>
            <div className={"intro-copy"}>
              <h2 id={"intro-title"}>
                {"You Can Count On Our Superior "}
                <span>{"Junk Removal Service"}</span>
              </h2>
              <p className={"intro-lead"}>
                {
                  "Flat Rate Junk Removal is a Brooklyn-based junk removal service that proudly serves all of New York City."
                }
              </p>
              <p>
                {
                  "Our junk removal Brooklyn experts strive to provide top-quality service during clear outs and clean ups. Plus, "
                }
                <strong>{"professionalism is a priority"}</strong>
                {
                  "—you’ll be impressed by our clean, friendly employees. Finally, "
                }
                <strong>{"our simple, flat rate fee"}</strong>
                {
                  " makes it easy to understand exactly what you will pay so there will never be any surprises."
                }
              </p>
              <p className={"intro-closing"}>
                {
                  "Call us at (800) 299-5865 to talk to one of our customer service representatives today. Our rubbish removal Brooklyn experts look forward to helping you get rid of some of the clutter in your life!"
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
            <div className={"intro-video intro-cinema"}>
              <div className={"intro-video-screen"}>
                <VideoTrigger>
                  <button
                    className={"intro-video-play"}
                    type={"button"}
                    aria-label={
                      "Play Flat Rate Junk Removal company introduction"
                    }
                  >
                    <img
                      src={
                        "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal-furniture-removal-11-1024x768.webp"
                      }
                      alt={""}
                      width={"1280"}
                      height={"720"}
                      loading={"lazy"}
                    />
                    <span className={"intro-play-disc"}>
                      <svg viewBox={"0 0 32 32"} aria-hidden={"true"}>
                        <path d={"m12 6 16 10-16 10Z"}></path>
                      </svg>
                    </span>
                  </button>
                </VideoTrigger>
              </div>
              <div className={"intro-cinema-footer"}>
                <img
                  className={"intro-route-art intro-route-reference"}
                  src={"/assets/truck-route-reference.png"}
                  alt={""}
                  width={"2172"}
                  height={"724"}
                  loading={"lazy"}
                  aria-hidden={"true"}
                />
                <a
                  className={"video-fallback"}
                  href={"https://www.youtube.com/watch?v=-G0r7MHgkuk"}
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Watch on YouTube "}
                  <span aria-hidden={"true"}>{"↗"}</span>
                </a>
              </div>
            </div>
          </div>
          <Gallery>
            <div
              className={"truck-carousel"}
              role={"region"}
              aria-roledescription={"carousel"}
              aria-label={"Flat Rate Junk Removal truck photos"}
            >
              <div className={"carousel-controls"}>
                <button
                  className={"carousel-prev"}
                  aria-label={"Previous truck photo"}
                >
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M18 3 4 12l14 9Z"}></path>
                  </svg>
                </button>
                <button
                  className={"carousel-next"}
                  aria-label={"Next truck photo"}
                >
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"m6 3 14 9-14 9Z"}></path>
                  </svg>
                </button>
              </div>
              <div
                className={"carousel-viewport"}
                tabIndex={"0"}
                aria-label={
                  "Truck photos. Use left and right arrow keys to browse."
                }
              >
                <div className={"truck-photo-track"}>
                  <div
                    className={"truck-photo"}
                    role={"group"}
                    aria-roledescription={"slide"}
                    aria-label={"1 of 5"}
                  >
                    <img
                      src={
                        "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal-06.webp"
                      }
                      alt={
                        "Flat Rate Junk Removal orange service truck, view 1"
                      }
                      width={"900"}
                      height={"600"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                  </div>
                  <div
                    className={"truck-photo"}
                    role={"group"}
                    aria-roledescription={"slide"}
                    aria-label={"2 of 5"}
                  >
                    <img
                      src={
                        "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal-03.webp"
                      }
                      alt={
                        "Flat Rate Junk Removal orange service truck, view 2"
                      }
                      width={"900"}
                      height={"600"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                  </div>
                  <div
                    className={"truck-photo"}
                    role={"group"}
                    aria-roledescription={"slide"}
                    aria-label={"3 of 5"}
                  >
                    <img
                      src={
                        "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal-04.webp"
                      }
                      alt={
                        "Flat Rate Junk Removal orange service truck, view 3"
                      }
                      width={"900"}
                      height={"600"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                  </div>
                  <div
                    className={"truck-photo"}
                    role={"group"}
                    aria-roledescription={"slide"}
                    aria-label={"4 of 5"}
                  >
                    <img
                      src={
                        "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal-05.webp"
                      }
                      alt={
                        "Flat Rate Junk Removal orange service truck, view 4"
                      }
                      width={"900"}
                      height={"600"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                  </div>
                  <div
                    className={"truck-photo"}
                    role={"group"}
                    aria-roledescription={"slide"}
                    aria-label={"5 of 5"}
                  >
                    <img
                      src={
                        "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal-01-1.webp"
                      }
                      alt={
                        "Flat Rate Junk Removal orange service truck, view 5"
                      }
                      width={"900"}
                      height={"600"}
                      loading={"lazy"}
                      decoding={"async"}
                    />
                  </div>
                </div>
              </div>
              <p
                className={"carousel-status sr-only"}
                aria-live={"polite"}
                aria-atomic={"true"}
              ></p>
            </div>
          </Gallery>
        </section>
        <ServiceTabs>
          <section
            className={"home-services services-selector"}
            id={"junk-removal-services"}
            aria-labelledby={"services-title"}
          >
            <div className={"services-selector-heading"}>
              <h2 id={"services-title"}>
                {"Our "}
                <span>{"Junk Removal"}</span>
                {" Services"}
              </h2>
              <p>{"We make junk removal simple, fast and affordable"}</p>
            </div>
            <div className={"services-selector-layout"}>
              <div
                className={"services-choices"}
                role={"tablist"}
                aria-label={"Junk removal services"}
                aria-orientation={"vertical"}
              >
                <button
                  className={"service-choice"}
                  id={"service-tab-0"}
                  role={"tab"}
                  aria-controls={"service-panel-0"}
                  aria-selected={"true"}
                  tabIndex={"0"}
                  type={"button"}
                >
                  <span className={"service-icon"} aria-hidden={"true"}>
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      viewBox={"0 0 24 24"}
                      width={"32"}
                      height={"32"}
                      fill={"none"}
                      stroke={"#2aa14a"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path d={"m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8"}></path>
                    </svg>
                  </span>
                  <span>{"Residential Junk Removal"}</span>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                  </svg>
                </button>
                <button
                  className={"service-choice"}
                  id={"service-tab-1"}
                  role={"tab"}
                  aria-controls={"service-panel-1"}
                  aria-selected={"false"}
                  tabIndex={"-1"}
                  type={"button"}
                >
                  <span className={"service-icon"} aria-hidden={"true"}>
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      viewBox={"0 0 24 24"}
                      width={"32"}
                      height={"32"}
                      fill={"none"}
                      stroke={"#2aa14a"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <rect
                        x={"5"}
                        y={"2"}
                        width={"14"}
                        height={"20"}
                        rx={"1"}
                      ></rect>
                      <path
                        d={
                          "M9 6h1m4 0h1M9 10h1m4 0h1M9 14h1m4 0h1M10 22v-4h4v4"
                        }
                      ></path>
                    </svg>
                  </span>
                  <span>{"Office Junk Removal"}</span>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                  </svg>
                </button>
                <button
                  className={"service-choice"}
                  id={"service-tab-2"}
                  role={"tab"}
                  aria-controls={"service-panel-2"}
                  aria-selected={"false"}
                  tabIndex={"-1"}
                  type={"button"}
                >
                  <span className={"service-icon"} aria-hidden={"true"}>
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      viewBox={"0 0 24 24"}
                      width={"32"}
                      height={"32"}
                      fill={"none"}
                      stroke={"#2aa14a"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path
                        d={
                          "M5 12V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5M3 17v3m18-3v3"
                        }
                      ></path>
                      <path
                        d={"M5 13a2 2 0 0 0-4 0v4h22v-4a2 2 0 0 0-4 0v1H5Z"}
                      ></path>
                    </svg>
                  </span>
                  <span>{"Furniture Removal"}</span>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                  </svg>
                </button>
                <button
                  className={"service-choice"}
                  id={"service-tab-3"}
                  role={"tab"}
                  aria-controls={"service-panel-3"}
                  aria-selected={"false"}
                  tabIndex={"-1"}
                  type={"button"}
                >
                  <span className={"service-icon"} aria-hidden={"true"}>
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      viewBox={"0 0 24 24"}
                      width={"32"}
                      height={"32"}
                      fill={"none"}
                      stroke={"#2aa14a"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <rect
                        x={"4"}
                        y={"2"}
                        width={"16"}
                        height={"20"}
                        rx={"2"}
                      ></rect>
                      <path d={"M4 7h16M8 4h.01M11 4h.01"}></path>
                      <circle cx={"12"} cy={"14"} r={"4"}></circle>
                    </svg>
                  </span>
                  <span>{"Appliance Removal"}</span>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                  </svg>
                </button>
                <button
                  className={"service-choice"}
                  id={"service-tab-4"}
                  role={"tab"}
                  aria-controls={"service-panel-4"}
                  aria-selected={"false"}
                  tabIndex={"-1"}
                  type={"button"}
                >
                  <span className={"service-icon"} aria-hidden={"true"}>
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      viewBox={"0 0 24 24"}
                      width={"32"}
                      height={"32"}
                      fill={"none"}
                      stroke={"#2aa14a"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path
                        d={
                          "m2 8 5-3 5 3v6l-5 3-5-3Z M2 8l5 3 5-3m-5 3v6M12 14l5-3 5 3v6l-5 3-5-3Z m0 0 5 3 5-3m-5 3v6M12 4l5-3 5 3v6l-5 3-5-3Z m0 0 5 3 5-3m-5 3v6"
                        }
                      ></path>
                    </svg>
                  </span>
                  <span>{"Estate Cleanouts"}</span>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                  </svg>
                </button>
                <button
                  className={"service-choice"}
                  id={"service-tab-5"}
                  role={"tab"}
                  aria-controls={"service-panel-5"}
                  aria-selected={"false"}
                  tabIndex={"-1"}
                  type={"button"}
                >
                  <span className={"service-icon"} aria-hidden={"true"}>
                    <svg
                      xmlns={"http://www.w3.org/2000/svg"}
                      viewBox={"0 0 24 24"}
                      width={"32"}
                      height={"32"}
                      fill={"none"}
                      stroke={"#2aa14a"}
                      strokeWidth={"1.8"}
                      strokeLinecap={"round"}
                      strokeLinejoin={"round"}
                    >
                      <path
                        d={
                          "M3 16v-2a9 9 0 0 1 6-8m6 0a9 9 0 0 1 6 8v2M9 11V3h6v8"
                        }
                      ></path>
                      <rect
                        x={"1"}
                        y={"16"}
                        width={"22"}
                        height={"4"}
                        rx={"1"}
                      ></rect>
                    </svg>
                  </span>
                  <span>{"Construction Cleanup"}</span>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                  </svg>
                </button>
              </div>
              <div className={"services-features"}>
                <article
                  className={"service-feature"}
                  id={"service-panel-0"}
                  role={"tabpanel"}
                  aria-labelledby={"service-tab-0"}
                  tabIndex={"0"}
                >
                  <div className={"service-feature-photo"}>
                    <img
                      className={"service-photo"}
                      src={"/assets/furniture-removal-action-white-uniform.png"}
                      alt={"Residential Junk Removal"}
                      width={"900"}
                      height={"650"}
                      loading={"lazy"}
                    />
                  </div>
                  <div className={"service-feature-copy"}>
                    <h3>{"Residential Junk Removal"}</h3>
                    <p>
                      {
                        "Searching for the right junk removal company to take away your unwanted appliances such as refrigeration units, non-working washing units, old television sets, furniture, old mattress, carpet, or other household items? Call our residential junk removal company in the NYC"
                      }
                    </p>
                    <a className={"service-feature-link"} href={"#get-a-quote"}>
                      {"Get a Free Quote "}
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                      </svg>
                    </a>
                  </div>
                </article>
                <article
                  className={"service-feature"}
                  id={"service-panel-1"}
                  role={"tabpanel"}
                  aria-labelledby={"service-tab-1"}
                  tabIndex={"0"}
                  hidden={true}
                >
                  <div className={"service-feature-photo"}>
                    <img
                      className={"service-photo"}
                      src={
                        "/assets/electronics-recycling-action-white-uniform.png"
                      }
                      alt={"Office Junk Removal"}
                      width={"900"}
                      height={"650"}
                      loading={"lazy"}
                    />
                  </div>
                  <div className={"service-feature-copy"}>
                    <h3>{"Office Junk Removal"}</h3>
                    <p>
                      {
                        "Is there old office furniture occupying space unnecessarily at your premises? Then how about you call our flat rate junk removal company in the NYC . We provide computer recycling, printer recycling, old monitor recycling, filing cabinet removal & complete office cleanouts."
                      }
                    </p>
                    <a className={"service-feature-link"} href={"#get-a-quote"}>
                      {"Get a Free Quote "}
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                      </svg>
                    </a>
                  </div>
                </article>
                <article
                  className={"service-feature"}
                  id={"service-panel-2"}
                  role={"tabpanel"}
                  aria-labelledby={"service-tab-2"}
                  tabIndex={"0"}
                  hidden={true}
                >
                  <div className={"service-feature-photo"}>
                    <img
                      className={"service-photo"}
                      src={"/assets/furniture-removal-action-white-uniform.png"}
                      alt={"Furniture Removal"}
                      width={"900"}
                      height={"650"}
                      loading={"lazy"}
                    />
                  </div>
                  <div className={"service-feature-copy"}>
                    <h3>{"Furniture Removal"}</h3>
                    <p>
                      {
                        "Got a bedroom set or old antique furniture lying in your attic or basement? If you want to get rid of them then best you call flat rate junk removal. From couches and sofas, beds to tables, cabinets to bookcases, desks to dressers & wardrobes, we can remove it all for you."
                      }
                    </p>
                    <a className={"service-feature-link"} href={"#get-a-quote"}>
                      {"Get a Free Quote "}
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                      </svg>
                    </a>
                  </div>
                </article>
                <article
                  className={"service-feature"}
                  id={"service-panel-3"}
                  role={"tabpanel"}
                  aria-labelledby={"service-tab-3"}
                  tabIndex={"0"}
                  hidden={true}
                >
                  <div className={"service-feature-photo"}>
                    <img
                      className={"service-photo"}
                      src={"/assets/appliance-removal-action-white-uniform.png"}
                      alt={"Appliance Removal"}
                      width={"900"}
                      height={"650"}
                      loading={"lazy"}
                    />
                  </div>
                  <div className={"service-feature-copy"}>
                    <h3>{"Appliance Removal"}</h3>
                    <p>
                      {
                        "Do you have any broken down or useless old appliances sitting around the house? If it’s sitting and collecting dust, best you call our appliance removal. From lawnmowers to dishwashers, from dryers to beverage chillers, air conditioners, microwaves/minifridges, let’s remove them all."
                      }
                    </p>
                    <a className={"service-feature-link"} href={"#get-a-quote"}>
                      {"Get a Free Quote "}
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                      </svg>
                    </a>
                  </div>
                </article>
                <article
                  className={"service-feature"}
                  id={"service-panel-4"}
                  role={"tabpanel"}
                  aria-labelledby={"service-tab-4"}
                  tabIndex={"0"}
                  hidden={true}
                >
                  <div className={"service-feature-photo"}>
                    <img
                      className={"service-photo"}
                      src={"/assets/mattress-disposal-action-white-uniform.png"}
                      alt={"Estate Cleanouts"}
                      width={"900"}
                      height={"650"}
                      loading={"lazy"}
                    />
                  </div>
                  <div className={"service-feature-copy"}>
                    <h3>{"Estate Cleanouts"}</h3>
                    <p>
                      {
                        "Whether you’re shifting homes in NYC or you are planning to renovate your existing home, our NYC-based junk removal service provides complete estate cleanouts. Got a house or apartment filled with old furniture or large bulky items? We can perform complete estate cleanouts for you."
                      }
                    </p>
                    <a className={"service-feature-link"} href={"#get-a-quote"}>
                      {"Get a Free Quote "}
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                      </svg>
                    </a>
                  </div>
                </article>
                <article
                  className={"service-feature"}
                  id={"service-panel-5"}
                  role={"tabpanel"}
                  aria-labelledby={"service-tab-5"}
                  tabIndex={"0"}
                  hidden={true}
                >
                  <div className={"service-feature-photo"}>
                    <img
                      className={"service-photo"}
                      src={"/assets/carpet-removal-action-white-uniform.png"}
                      alt={"Construction Cleanup"}
                      width={"900"}
                      height={"650"}
                      loading={"lazy"}
                    />
                  </div>
                  <div className={"service-feature-copy"}>
                    <h3>{"Construction Cleanup"}</h3>
                    <p>
                      {
                        "New construction or home remodeling leaves a mountain of unwanted construction waste. Flat Rate Junk Removal in NYC can provide you with a quick & reliable junk removal service to clear up all the construction debris. We can perform complete construction cleanouts for you."
                      }
                    </p>
                    <a className={"service-feature-link"} href={"#get-a-quote"}>
                      {"Get a Free Quote "}
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                      </svg>
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </section>
        </ServiceTabs>
        <Pricing>
          <section
            className={"home-pricing"}
            id={"pricing"}
            aria-labelledby={"pricing-title"}
          >
            <div className={"pricing-inner"}>
              <div className={"pricing-heading"}>
                <div>
                  <h2 id={"pricing-title"}>{"Pricing"}</h2>
                </div>
                <p>
                  {
                    "We make junk removal NYC easy by doing away with the complex pricing schemes of our competitors. You always pay our simple flat rate."
                  }
                </p>
              </div>
              <div className={"pricing-shell"}>
                <div className={"pricing-main"}>
                  <div
                    className={"pricing-tabs"}
                    role={"tablist"}
                    aria-label={"Pricing category"}
                  >
                    <button
                      id={"items-tab"}
                      role={"tab"}
                      aria-selected={"true"}
                      aria-controls={"items-panel"}
                      type={"button"}
                    >
                      {"Individual Items"}
                    </button>
                    <button
                      id={"bags-tab"}
                      role={"tab"}
                      aria-selected={"false"}
                      aria-controls={"bags-panel"}
                      tabIndex={"-1"}
                      type={"button"}
                    >
                      {"Bagged Debris"}
                    </button>
                  </div>
                  <div
                    id={"items-panel"}
                    role={"tabpanel"}
                    aria-labelledby={"items-tab"}
                  >
                    <div className={"pricing-list-top"}>
                      <h3>{"Standard item prices"}</h3>
                      <label className={"price-search"}>
                        {"Find an item"}
                        <input
                          type={"search"}
                          placeholder={"Try sofa, mattress or fridge"}
                          aria-label={"Search item prices"}
                        />
                      </label>
                    </div>
                    <div
                      className={"price-scroll-region"}
                      tabIndex={"0"}
                      role={"region"}
                      aria-label={"Item prices, scroll to view all items"}
                      data-lenis-prevent={""}
                    >
                      <div
                        className={"price-column-headings"}
                        aria-hidden={"true"}
                      >
                        <div>
                          <span>{"Item"}</span>
                          <span>{"Price"}</span>
                        </div>
                        <div>
                          <span>{"Item"}</span>
                          <span>{"Price"}</span>
                        </div>
                      </div>
                      <dl className={"price-list"}>
                        <div
                          className={"price-row"}
                          data-item={"bed / box spring"}
                        >
                          <dt>{"Bed / Box Spring"}</dt>
                          <dd>{"$118.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"bed mattress"}>
                          <dt>{"Bed Mattress"}</dt>
                          <dd>{"$118.00"}</dd>
                        </div>
                        <div
                          className={"price-row"}
                          data-item={"exercise bike"}
                        >
                          <dt>{"Exercise Bike"}</dt>
                          <dd>{"$178.00"}</dd>
                        </div>
                        <div
                          className={"price-row"}
                          data-item={"cabinet / armoire / china / hutch"}
                        >
                          <dt>{"Cabinet / Armoire / China / Hutch"}</dt>
                          <dd>{"$188.00"}</dd>
                        </div>
                        <div
                          className={"price-row"}
                          data-item={"chair / recliner"}
                        >
                          <dt>{"Chair / Recliner"}</dt>
                          <dd>{"$148.00"}</dd>
                        </div>
                        <div
                          className={"price-row"}
                          data-item={"copier / printer – commercial"}
                        >
                          <dt>{"Copier / Printer – Commercial"}</dt>
                          <dd>{"$198.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"desk – large"}>
                          <dt>{"Desk – Large"}</dt>
                          <dd>{"$158.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"dishwasher"}>
                          <dt>{"Dishwasher"}</dt>
                          <dd>{"$138.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"dresser"}>
                          <dt>{"Dresser"}</dt>
                          <dd>{"$148.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"freezer"}>
                          <dt>{"Freezer"}</dt>
                          <dd>{"$268.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"futon"}>
                          <dt>{"Futon"}</dt>
                          <dd>{"$138.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"hot tub"}>
                          <dt>{"Hot Tub"}</dt>
                          <dd>{"$400.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"microwave"}>
                          <dt>{"Microwave"}</dt>
                          <dd>{"$98.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"piano"}>
                          <dt>{"Piano"}</dt>
                          <dd>
                            <small>{"Starting at"}</small>
                            <span>{"$300.00"}</span>
                          </dd>
                        </div>
                        <div className={"price-row"} data-item={"refrigerator"}>
                          <dt>{"Refrigerator"}</dt>
                          <dd>{"$158.00"}</dd>
                        </div>
                        <div
                          className={"price-row"}
                          data-item={"sofa bed / pull out couch"}
                        >
                          <dt>{"Sofa Bed / Pull Out Couch"}</dt>
                          <dd>{"$218.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"sofa"}>
                          <dt>{"Sofa"}</dt>
                          <dd>{"$188.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"stove"}>
                          <dt>{"Stove"}</dt>
                          <dd>{"$148.00"}</dd>
                        </div>
                        <div
                          className={"price-row"}
                          data-item={"table / dining table"}
                        >
                          <dt>{"Table / Dining Table"}</dt>
                          <dd>{"$148.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"treadmill"}>
                          <dt>{"Treadmill"}</dt>
                          <dd>{"$178.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"tv"}>
                          <dt>{"TV"}</dt>
                          <dd>{"$248.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"pool table"}>
                          <dt>{"Pool Table"}</dt>
                          <dd>{"$400.00"}</dd>
                        </div>
                        <div className={"price-row"} data-item={"safe"}>
                          <dt>{"Safe"}</dt>
                          <dd>
                            <small>{"Starting at"}</small>
                            <span>{"$200.00"}</span>
                          </dd>
                        </div>
                        <div
                          className={"price-row"}
                          data-item={"washer / dryer"}
                        >
                          <dt>{"Washer / Dryer"}</dt>
                          <dd>{"$158.00"}</dd>
                        </div>
                      </dl>
                    </div>
                    <p className={"price-empty"} hidden={true}>
                      {"No matching items. Call us for a free estimate."}
                    </p>
                    <p className={"pricing-footnote"}>
                      {
                        "Piano and safe prices are starting prices. For multiple items or a full cleanout, call to discuss your load."
                      }
                    </p>
                  </div>
                  <div
                    id={"bags-panel"}
                    role={"tabpanel"}
                    aria-labelledby={"bags-tab"}
                    hidden={true}
                  >
                    <div className={"bag-intro"}>
                      <h3>{"By the garbage bag"}</h3>
                      <p>
                        {"Choose the number of debris bags you need removed."}
                      </p>
                    </div>
                    <div className={"bag-selector"}>
                      <div>
                        <label htmlFor={"bag-quantity"}>
                          {"Number of bags"}
                        </label>
                        <select id={"bag-quantity"}>
                          <option value={"180"}>{"10 bags"}</option>
                          <option value={"280"}>{"15 bags"}</option>
                          <option value={"380"}>{"20 bags"}</option>
                          <option value={"480"}>{"25 bags"}</option>
                          <option value={"580"}>{"30 bags"}</option>
                          <option value={"680"}>{"40 bags"}</option>
                          <option value={"780"}>{"45 bags"}</option>
                          <option value={"880"}>{"50 bags"}</option>
                          <option value={"930"}>{"55 bags"}</option>
                          <option value={"980"}>{"60 bags"}</option>
                          <option value={"1030"}>{"65 bags"}</option>
                          <option value={"1080"}>{"70 bags"}</option>
                          <option value={"1130"}>{"75 bags"}</option>
                          <option value={"1180"}>{"80 bags"}</option>
                          <option value={"1230"}>{"85 bags"}</option>
                          <option value={"1280"}>{"90 bags"}</option>
                        </select>
                        <p>{"25–30 lbs per bag"}</p>
                      </div>
                      <div className={"bag-price"}>
                        <span>{"Published price"}</span>
                        <output
                          id={"bag-price"}
                          htmlFor={"bag-quantity"}
                          aria-live={"polite"}
                        >
                          {"$180.00"}
                        </output>
                        <p>
                          {"For "}
                          <span className={"bag-count"}>{"10 bags"}</span>
                          {" of debris"}
                        </p>
                      </div>
                    </div>
                    <p className={"pricing-footnote"}>
                      {
                        "Bag packing is an additional service charged at $30 per hour per worker."
                      }
                    </p>
                  </div>
                </div>
                <aside
                  className={"pricing-aside"}
                  aria-label={"What to know before booking"}
                >
                  <h3>{"Price Estimator"}</h3>
                  <p>
                    {
                      "All our trucks come with a 2 person crew to remove your unwanted items from the property. The crew will do all the lifting of your unwanted rubbish / debris / junk and load it into the truck."
                    }
                  </p>
                  <div className={"pricing-extra"}>
                    <strong>{"Call Us"}</strong>
                    <p>
                      {
                        "$30 per hour, per worker, in addition to removal pricing."
                      }
                    </p>
                  </div>
                  <p className={"pricing-capacity"}>
                    {"24 Cubic yards is considered to be one and half loads."}
                  </p>
                  <a className={"button call"} href={"tel:18002995865"}>
                    {"Call Us: (800) 299-5865"}
                  </a>
                  <a
                    className={"pricing-full"}
                    href={"/pricing/"}
                  >
                    {"View full pricing guide "}
                    <span aria-hidden={"true"}>{"→"}</span>
                  </a>
                </aside>
              </div>
            </div>
          </section>
        </Pricing>
        <section
          className={"nyc-coverage"}
          id={"service-areas"}
          aria-labelledby={"coverage-title"}
        >
          <div className={"coverage-grid"}>
            <div className={"coverage-photo"}>
              <img
                src={
                  "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal-furniture-removal-11-1024x768.webp"
                }
                width={"1024"}
                height={"768"}
                alt={
                  "Flat Rate Junk Removal truck outside a Brooklyn apartment building"
                }
                loading={"lazy"}
              />
              <svg
                className={"coverage-arrows"}
                viewBox={"0 0 59 31"}
                aria-hidden={"true"}
              >
                <path d={"M0 0 24 15.5 0 31Z"} fill={"#2aa14a"}></path>
                <path d={"M35 0 59 15.5 35 31Z"} fill={"#fd9a01"}></path>
              </svg>
            </div>
            <div className={"coverage-copy"}>
              <h2 id={"coverage-title"}>
                {"We Proudly Serve All of "}
                <span>{"New York City"}</span>
              </h2>
              <p>
                {
                  "Based in Brooklyn, we are locally owned and operated. When you call, you’ll speak with one of our local customer service representatives who will be happy to help you decide on the flat rate service you need."
                }
              </p>
              <p>
                {
                  "Our flat-rate pricing is designed with simplicity in mind. Whether you need us to haul clothing, furniture, appliances or yard waste, the charge is always the same. Our junk removal NYC team offer residential clean outs, estate clean outs, appliance removal and commercial services. Additionally, our rate doesn’t change whether you are in Manhattan or the Bronx. That’s just good business."
                }
              </p>
              <img
                className={"coverage-truck"}
                src={
                  "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal-01.webp"
                }
                width={"1752"}
                height={"897"}
                alt={
                  "Orange Flat Rate Junk Removal truck serving New York City"
                }
                loading={"lazy"}
              />
            </div>
            <div
              className={"coverage-stats"}
              aria-label={"Experience and client satisfaction"}
            >
              <div>
                <strong>
                  {"7"}
                  <span>{"+"}</span>
                </strong>
                <p>{"Years of Experience"}</p>
              </div>
              <div>
                <strong>
                  {"98"}
                  <span>{"%"}</span>
                </strong>
                <p>{"Happy Clients"}</p>
              </div>
            </div>
          </div>
          <div className={"coverage-callout"}>
            <p>
              {
                "If you would like more information about our junk removal Queens services or you have any questions, feel free to call us at (800) 299-5865. We are always here for you!"
              }
            </p>
            <a className={"button coverage-call"} href={"tel:18002995865"}>
              {"Call Us: (800) 299-5865"}
            </a>
          </div>
        </section>
        <section
          className={"office-cleanout"}
          id={"office-clean-outs"}
          aria-labelledby={"office-title"}
        >
          <div className={"office-grid"}>
            <div className={"office-copy"}>
              <h2 id={"office-title"}>
                {"Make Your Office Clean Out Quick and Easy with "}
                <span>{"Flat Rate Office Clean Outs"}</span>
              </h2>
              <p>
                {
                  "At Flat Rate Junk Removal we have the experience to take on every aspect of your office clean out. Once your moving company has removed all of the equipment and supplies you are taking with you, then we come in, ready to finish the job."
                }
              </p>
              <div className={"office-actions"}>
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
            <div className={"office-media"}>
              <video
                controls={true}
                playsInline={true}
                preload={"metadata"}
                aria-label={"Flat Rate Junk Removal office clean out video"}
              >
                <source
                  src={
                    "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal.mp4"
                  }
                  type={"video/mp4"}
                />
                {"Your browser does not support the video tag. "}
                <a
                  href={
                    "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal.mp4"
                  }
                >
                  {"Watch the video"}
                </a>
                {"."}
              </video>
            </div>
          </div>
        </section>
        <section
          className={"home-testimonials"}
          id={"testimonials"}
          aria-labelledby={"testimonials-title"}
        >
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
        <section
          className={"closing-cta unified-quote"}
          id={"get-a-quote"}
          aria-labelledby={"closing-cta-title"}
        >
          <div className={"closing-cta-inner"}>
            <div className={"closing-cta-copy"}>
              <h2 id={"closing-cta-title"}>
                {"Get a "}
                <span>{"Free Quote"}</span>
              </h2>
              <p className={"closing-cta-description"}>
                {
                  "We make junk removal NYC easy by doing away with the complex pricing schemes of our competitors. You always pay our simple flat rate."
                }
              </p>
              <div className={"closing-cta-actions"}>
                <a className={"closing-cta-call"} href={"tel:18002995865"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path
                      d={
                        "m7 3 3 5-3 3c2 3 3 4 6 6l3-3 5 3c-1 4-3 5-6 4C8 19 5 16 3 9 2 6 3 4 7 3Z"
                      }
                    ></path>
                  </svg>
                  {"Call (800) 299-5865"}
                </a>
              </div>
              <p className={"closing-cta-hours"} hidden={true}>
                {"7 days a week "}
                <span aria-hidden={"true"}>{"/"}</span>
                {" 8 a.m. to 8 p.m."}
              </p>
              <div className={"quote-contact"}>
                <p>{"7 days a week · 8 a.m. to 8 p.m."}</p>
                <a
                  className={"quote-email"}
                  href={"mailto:info@flatrate-junkremoval.com"}
                >
                  {"info@flatrate-junkremoval.com"}
                </a>
              </div>
              <div className={"quote-location"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <path
                    d={"M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"}
                  ></path>
                  <circle cx={"12"} cy={"10"} r={"3"}></circle>
                </svg>
                <p>
                  {"We Proudly Serve All of New York City"}
                  <span>
                    {"Brooklyn, Queens, Manhattan, the Bronx & Staten Island."}
                  </span>
                </p>
              </div>
              <div className={"closing-cta-scene"}>
                <img
                  src={"/assets/hero-truck-original.webp"}
                  alt={"Flat Rate Junk Removal orange truck"}
                  width={"1752"}
                  height={"897"}
                  loading={"lazy"}
                />
                <div className={"closing-cta-service"}>
                  <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                    <path d={"m3 12 6 6L21 6"}></path>
                  </svg>
                  <span>{"Flat Rate Junk Removal"}</span>
                </div>
              </div>
            </div>
            <div className={"quote-form-wrap"}>
              <div className={"quote-form-heading"}>
                <h3>{"Get a free quote"}</h3>
                <p>
                  {"Fields marked "}
                  <span aria-hidden={"true"}>{"*"}</span>
                  {" are required."}
                </p>
              </div>
              <QuoteForm>
                <form id={"quote-form"} noValidate={true}>
                  <div
                    className={"quote-step-progress"}
                    aria-label={"Quote request progress"}
                  >
                    <p>
                      <span className={"quote-step-caption"}>{"Services"}</span>
                      <span className={"quote-step-counter"}>
                        {"Step 1 of 3"}
                      </span>
                    </p>
                    <div className={"quote-step-bars"} aria-hidden={"true"}>
                      <span className={"is-current"}></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                  <div className={"quote-step"} data-step={"0"}>
                    <h4 tabIndex={"-1"}>{"What needs to go?"}</h4>
                    <fieldset className={"quote-services"}>
                      <legend>
                        {"What can we help you remove? "}
                        <span>{"(required, select at least one)"}</span>
                      </legend>
                      <div className={"quote-service-grid"}>
                        <label className={"quote-service"}>
                          <input
                            type={"checkbox"}
                            name={"service"}
                            value={"Residential Junk Removal"}
                          />
                          <span>
                            <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                              <path
                                d={"m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8"}
                              ></path>
                            </svg>
                            {"Residential Junk Removal"}
                          </span>
                        </label>
                        <label className={"quote-service"}>
                          <input
                            type={"checkbox"}
                            name={"service"}
                            value={"Office Junk Removal"}
                          />
                          <span>
                            <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                              <rect
                                x={"4"}
                                y={"3"}
                                width={"16"}
                                height={"18"}
                                rx={"1"}
                              ></rect>
                              <path
                                d={
                                  "M8 7h2m4 0h2M8 11h2m4 0h2M8 15h2m4 0h2M10 21v-3h4v3"
                                }
                              ></path>
                            </svg>
                            {"Office Junk Removal"}
                          </span>
                        </label>
                        <label className={"quote-service"}>
                          <input
                            type={"checkbox"}
                            name={"service"}
                            value={"Furniture Removal"}
                          />
                          <span>
                            <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                              <path
                                d={
                                  "M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4M4 10a2 2 0 0 1 2 2v3h12v-3a2 2 0 0 1 4 0v7H2v-7a2 2 0 0 1 2-2ZM5 19v2m14-2v2"
                                }
                              ></path>
                            </svg>
                            {"Furniture Removal"}
                          </span>
                        </label>
                        <label className={"quote-service"}>
                          <input
                            type={"checkbox"}
                            name={"service"}
                            value={"Appliance Removal"}
                          />
                          <span>
                            <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                              <rect
                                x={"5"}
                                y={"2"}
                                width={"14"}
                                height={"20"}
                                rx={"2"}
                              ></rect>
                              <path d={"M5 9h14M8 5v2m0 5v4"}></path>
                            </svg>
                            {"Appliance Removal"}
                          </span>
                        </label>
                        <label className={"quote-service"}>
                          <input
                            type={"checkbox"}
                            name={"service"}
                            value={"Estate Cleanouts"}
                          />
                          <span>
                            <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                              <path
                                d={
                                  "m3 10 9-7 9 7M5 9v12h14V9M9 21v-6h6v6M9 10h6"
                                }
                              ></path>
                            </svg>
                            {"Estate Cleanouts"}
                          </span>
                        </label>
                        <label className={"quote-service"}>
                          <input
                            type={"checkbox"}
                            name={"service"}
                            value={"Construction Cleanup"}
                          />
                          <span>
                            <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                              <path
                                d={
                                  "M3 16v-2a9 9 0 0 1 6-8m6 0a9 9 0 0 1 6 8v2M9 11V3h6v8"
                                }
                              ></path>
                              <rect
                                x={"1"}
                                y={"16"}
                                width={"22"}
                                height={"4"}
                                rx={"1"}
                              ></rect>
                            </svg>
                            {"Construction Cleanup"}
                          </span>
                        </label>
                        <label className={"quote-service"}>
                          <input
                            type={"checkbox"}
                            name={"service"}
                            value={"Other / Not sure"}
                          />
                          <span>
                            <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                              <circle cx={"12"} cy={"12"} r={"9"}></circle>
                              <path
                                d={"M9 9a3 3 0 0 1 6 0c0 2-3 2-3 4m0 3v1"}
                              ></path>
                            </svg>
                            {"Other / Not sure"}
                          </span>
                        </label>
                      </div>
                    </fieldset>
                  </div>
                  <div className={"quote-step"} data-step={"1"} hidden={true}>
                    <h4 tabIndex={"-1"}>{"Where & when?"}</h4>
                    <p className={"quote-step-hint"}>
                      {"Tell us where to collect your items."}
                    </p>
                    <div className={"quote-fields"}>
                      <label className={"quote-wide"}>
                        {"Pickup address "}
                        <span>{"*"}</span>
                        <input
                          name={"address"}
                          autoComplete={"street-address"}
                          required={true}
                          maxLength={"250"}
                          placeholder={"Street address, borough and ZIP code"}
                        />
                      </label>
                      <label className={"quote-wide"}>
                        {"Preferred pickup date "}
                        <span className={"quote-optional"}>{"(optional)"}</span>
                        <input type={"date"} name={"date"} />
                      </label>
                      <label className={"quote-wide"}>
                        {"Tell us about your junk "}
                        <span className={"quote-optional"}>{"(optional)"}</span>
                        <textarea
                          name={"comments"}
                          rows={"4"}
                          maxLength={"1000"}
                          placeholder={
                            "Items, approximate quantity, stairs or elevator access, and anything else we should know."
                          }
                        ></textarea>
                      </label>
                    </div>
                  </div>
                  <div className={"quote-step"} data-step={"2"} hidden={true}>
                    <h4 tabIndex={"-1"}>{"How can we reach you?"}</h4>
                    <p className={"quote-step-hint"}>
                      {
                        "Add your contact details to prepare your quote request."
                      }
                    </p>
                    <div className={"quote-fields"}>
                      <label>
                        {"Full name "}
                        <span>{"*"}</span>
                        <input
                          name={"name"}
                          autoComplete={"name"}
                          required={true}
                          maxLength={"100"}
                          placeholder={"Your full name"}
                        />
                      </label>
                      <label>
                        {"Phone number "}
                        <span>{"*"}</span>
                        <input
                          type={"tel"}
                          name={"phone"}
                          autoComplete={"tel"}
                          required={true}
                          maxLength={"40"}
                          placeholder={"Your phone number"}
                        />
                      </label>
                      <label className={"quote-wide"}>
                        {"Email address "}
                        <span>{"*"}</span>
                        <input
                          type={"email"}
                          name={"email"}
                          autoComplete={"email"}
                          required={true}
                          maxLength={"200"}
                          placeholder={"you@example.com"}
                        />
                      </label>
                    </div>
                    <p className={"quote-email-note"} id={"quote-email-note"}>
                      {
                        "Continue to your email app to review and send your request. This form does not send it automatically."
                      }
                    </p>
                    <button
                      className={"button quote-submit"}
                      type={"submit"}
                      aria-describedby={"quote-email-note"}
                    >
                      {"Prepare Email Request "}
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                      </svg>
                    </button>
                    <div
                      className={"quote-result"}
                      hidden={true}
                      role={"status"}
                    >
                      <strong>{"Your request is ready."}</strong>
                      <p>
                        {
                          "Review the details and send it from your email app. Your request has not been sent yet."
                        }
                      </p>
                      <a
                        className={"quote-email-draft"}
                        href={"mailto:info@flatrate-junkremoval.com"}
                      >
                        {"Open email draft"}
                      </a>
                      <button className={"quote-copy"} type={"button"}>
                        {"Copy request details"}
                      </button>
                      <p
                        className={"quote-copy-status"}
                        aria-live={"polite"}
                      ></p>
                    </div>
                  </div>
                  <div className={"quote-step-actions"}>
                    <button
                      type={"button"}
                      className={"quote-step-back"}
                      hidden={true}
                    >
                      {"Back"}
                    </button>
                    <button
                      type={"button"}
                      className={"button quote-step-next"}
                    >
                      {"Continue "}
                      <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                        <path d={"M4 12h16m-6-6 6 6-6 6"}></path>
                      </svg>
                    </button>
                  </div>
                </form>
              </QuoteForm>
            </div>
          </div>
          <div
            className={"closing-cta-boroughs"}
            aria-label={"Explore our New York City service areas"}
          >
            <button
              type={"button"}
              className={"borough-name is-active"}
              data-borough={"brooklyn"}
              aria-pressed={"true"}
              aria-controls={"borough-map"}
            >
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path
                  d={"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"}
                ></path>
                <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
              </svg>
              {"Brooklyn"}
            </button>
            <button
              type={"button"}
              className={"borough-name"}
              data-borough={"queens"}
              aria-pressed={"false"}
              aria-controls={"borough-map"}
            >
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path
                  d={"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"}
                ></path>
                <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
              </svg>
              {"Queens"}
            </button>
            <button
              type={"button"}
              className={"borough-name"}
              data-borough={"manhattan"}
              aria-pressed={"false"}
              aria-controls={"borough-map"}
            >
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path
                  d={"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"}
                ></path>
                <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
              </svg>
              {"Manhattan"}
            </button>
            <button
              type={"button"}
              className={"borough-name"}
              data-borough={"bronx"}
              aria-pressed={"false"}
              aria-controls={"borough-map"}
            >
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path
                  d={"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"}
                ></path>
                <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
              </svg>
              {"The Bronx"}
            </button>
            <button
              type={"button"}
              className={"borough-name"}
              data-borough={"staten-island"}
              aria-pressed={"false"}
              aria-controls={"borough-map"}
            >
              <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                <path
                  d={"M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z"}
                ></path>
                <circle cx={"12"} cy={"10"} r={"2.5"}></circle>
              </svg>
              {"Staten Island"}
            </button>
          </div>
        </section>
        <section
          className={"borough-coverage"}
          aria-label={"New York City service coverage"}
        >
          <div className={"borough-coverage-inner"}>
            <div className={"borough-map-wrap"}>
              <svg
                id={"borough-map"}
                viewBox={"-10 -5 515 520"}
                aria-labelledby={"borough-map-title borough-map-desc"}
              >
                <title id={"borough-map-title"}>
                  {"Our New York City service areas"}
                </title>
                <desc id={"borough-map-desc"}>
                  {
                    "Choose a borough name or a map area to highlight where we work."
                  }
                </desc>
                <path
                  className={"borough-shape"}
                  data-borough={"staten-island"}
                  d={
                    "M173.9,399.9L174.9,401.1L173.4,399.6L173.9,399.9ZM171.7,387.5L170.9,388.2L170.2,387.4L170.3,385.1L171.2,384.4L171.7,387.5ZM83.5,317.4L82.1,317.0L81.8,314.3L85.1,315.4L83.5,317.4ZM147.6,309.9L150.2,310.0L154.0,313.4L154.9,312.6L155.5,314.1L156.3,313.5L155.8,314.3L156.9,315.3L155.9,316.3L157.4,316.2L155.1,317.0L157.5,316.8L155.1,317.2L155.3,318.0L157.7,317.8L155.1,318.4L155.7,321.0L154.8,322.0L157.3,322.1L154.9,322.4L156.0,322.7L154.9,322.8L155.2,329.7L159.3,331.3L155.3,330.0L155.8,335.9L157.9,339.7L160.6,342.2L161.1,341.7L160.9,342.4L161.5,341.9L160.5,343.1L162.5,343.0L161.8,343.7L162.8,343.9L165.7,349.9L166.0,348.9L165.8,350.0L168.9,355.0L171.1,356.5L171.5,362.4L172.4,363.2L164.2,371.8L161.8,375.1L162.4,375.9L156.9,381.5L156.5,382.6L157.2,383.2L156.2,382.9L153.6,385.8L154.9,386.9L153.5,385.9L153.3,387.3L152.7,386.9L150.0,389.8L150.5,390.4L150.0,389.8L149.0,390.5L144.5,395.7L143.7,397.1L144.2,397.6L143.4,397.0L141.7,399.3L140.3,399.6L137.7,404.0L136.6,403.5L135.6,404.7L134.6,408.0L133.8,407.6L132.1,408.8L131.7,411.9L130.2,411.5L128.8,414.7L126.7,413.4L122.2,420.3L119.1,420.3L116.4,423.0L114.2,423.8L107.3,435.0L102.2,440.8L100.5,440.0L99.3,434.3L104.6,433.9L106.9,431.3L106.4,430.9L104.7,432.7L107.9,429.0L106.4,430.8L106.9,431.3L110.0,426.9L109.9,425.2L108.3,422.9L105.5,421.5L102.0,422.5L102.8,423.5L101.9,422.6L102.2,423.8L101.3,422.4L100.5,423.4L101.6,424.3L100.6,423.6L101.2,424.7L100.4,423.8L100.0,424.3L101.0,425.1L100.0,424.3L100.5,425.6L99.3,424.6L100.2,425.5L99.4,425.0L99.7,426.4L98.5,425.6L99.3,426.5L98.4,425.7L99.4,426.8L98.5,426.2L98.8,427.4L97.7,426.5L97.7,431.0L98.5,432.1L97.8,431.3L98.3,432.2L96.5,432.1L95.7,433.6L91.9,435.3L86.2,441.5L85.5,441.1L83.2,443.0L81.1,443.1L74.7,447.6L73.0,447.3L68.4,451.8L65.5,450.2L62.4,451.7L53.8,462.0L50.1,460.4L50.3,458.7L43.5,460.0L41.6,461.3L35.2,469.3L29.0,471.1L23.9,471.0L19.3,473.0L16.7,475.7L13.0,475.7L11.0,477.3L9.0,476.8L5.5,472.5L3.9,468.4L3.7,464.4L5.2,462.6L4.5,462.0L5.5,462.2L5.4,460.2L6.5,457.9L8.3,456.4L7.8,455.3L9.0,456.4L8.3,455.2L9.5,455.2L8.8,454.3L9.5,453.8L10.4,455.7L11.3,455.4L10.8,454.1L11.2,454.6L12.3,454.0L11.9,453.1L14.7,452.8L16.7,450.9L14.2,449.7L14.3,446.6L13.3,445.6L15.3,438.9L14.9,435.2L13.2,432.4L12.2,432.4L12.9,431.1L12.0,428.0L9.9,425.6L13.8,420.3L14.8,421.4L16.3,420.6L19.6,417.4L19.6,415.4L20.8,414.7L22.1,415.2L24.3,411.9L25.5,412.0L26.3,411.0L31.1,412.1L32.5,411.5L33.4,412.9L33.8,411.6L34.4,412.9L34.2,411.4L35.1,412.5L36.5,411.9L37.4,410.5L38.8,410.7L39.8,408.8L40.4,403.2L43.1,395.4L44.8,384.5L46.1,380.9L45.9,374.8L48.1,373.0L47.3,372.7L48.1,372.9L51.9,366.5L50.8,361.1L48.0,356.4L47.5,353.9L47.8,348.4L49.5,344.9L49.4,340.5L48.4,337.6L49.1,329.6L53.7,324.2L54.3,321.9L61.0,315.3L62.4,314.5L63.4,316.5L63.4,313.9L66.4,314.3L66.4,313.2L66.6,314.2L67.2,313.9L66.7,316.9L67.1,315.7L67.8,316.7L68.7,315.6L69.4,316.4L69.2,315.3L70.0,315.4L70.0,313.8L71.1,313.4L72.4,315.8L73.6,315.9L73.4,317.9L72.2,318.5L73.4,317.9L73.8,316.1L73.7,317.1L75.5,316.7L77.6,317.4L77.9,316.4L78.2,317.7L78.9,316.6L78.7,318.3L79.3,317.5L79.5,319.0L79.7,317.8L79.8,319.1L80.3,317.9L81.6,318.3L81.1,320.4L81.8,319.6L82.0,320.5L82.2,319.7L82.7,320.7L83.1,319.1L82.8,320.8L83.6,321.4L83.8,320.3L84.7,321.2L84.9,320.2L85.3,321.3L85.5,319.8L85.4,321.3L86.6,321.7L86.6,320.7L87.3,321.5L87.4,319.9L87.5,321.9L89.0,322.2L89.4,320.9L90.3,321.5L90.1,319.7L91.7,321.8L92.2,320.4L92.5,321.8L92.3,320.2L96.4,320.2L97.7,318.7L104.3,316.9L106.9,317.2L107.7,318.2L108.3,317.5L108.5,318.6L108.8,317.7L108.9,318.8L110.4,319.7L110.9,317.5L111.5,317.4L111.2,318.7L112.8,318.9L114.1,318.3L113.9,317.4L116.3,317.7L116.2,316.6L116.9,317.4L116.7,316.4L117.3,317.3L117.2,316.2L117.5,317.3L117.8,316.6L118.5,317.2L118.5,315.7L119.0,316.7L119.0,315.5L119.4,316.6L119.3,315.4L120.1,316.3L121.2,314.4L122.1,314.0L121.7,314.9L124.7,313.0L133.8,313.4L138.6,312.4L144.7,309.2L147.6,309.9Z"
                  }
                  role={"button"}
                  tabIndex={"0"}
                  aria-label={"Highlight Staten Island"}
                  aria-pressed={"false"}
                ></path>
                <path
                  className={"borough-shape"}
                  data-borough={"queens"}
                  d={
                    "M351.4,368.6L354.8,371.7L353.4,371.9L353.5,372.6L354.8,372.5L354.8,373.8L352.8,374.3L354.1,374.2L353.9,374.7L350.9,374.3L349.0,371.5L348.6,371.9L348.7,370.9L347.5,371.7L345.4,370.2L345.9,369.1L349.4,367.1L351.4,368.6ZM370.7,358.2L373.6,360.9L373.3,364.1L372.2,365.0L369.3,360.7L369.9,358.1L370.7,358.2ZM359.2,354.3L360.3,355.9L358.0,356.6L358.4,354.3L359.2,354.3ZM360.2,353.7L358.8,353.8L358.5,351.9L360.2,353.7ZM354.9,356.5L352.0,356.8L353.2,355.1L353.3,352.9L354.8,351.6L356.6,353.7L356.5,355.7L354.9,356.5ZM386.6,354.5L387.2,356.0L385.9,355.0L386.6,356.5L384.3,358.5L378.2,358.0L377.5,355.6L378.3,353.4L380.5,351.7L382.8,351.6L386.6,354.5ZM409.4,347.3L410.7,347.9L410.8,349.8L413.1,350.5L413.6,350.0L414.8,351.1L413.7,353.1L415.0,351.0L415.2,351.8L418.6,351.9L425.0,349.5L425.9,350.3L426.8,349.8L429.0,355.0L433.1,360.0L433.2,365.5L431.7,366.2L431.5,367.2L431.1,366.3L430.1,366.6L431.7,367.3L431.8,366.4L433.2,365.9L433.6,369.1L429.8,368.6L426.1,369.3L420.4,373.0L413.9,372.1L401.9,373.6L391.1,376.8L370.6,381.2L353.7,387.6L329.8,399.8L329.0,399.3L326.5,400.3L326.8,400.9L326.3,400.3L325.2,401.4L324.3,401.1L323.2,401.7L323.5,402.4L322.9,401.8L321.7,403.1L321.0,402.5L303.0,410.2L296.5,410.6L293.1,411.8L265.2,425.9L265.0,427.0L265.7,413.0L269.2,410.1L272.3,409.4L277.1,405.3L284.1,403.9L288.9,401.5L288.9,400.5L289.0,401.5L290.7,401.2L290.7,402.3L292.2,402.4L293.1,403.9L296.4,403.2L297.5,403.7L301.9,401.2L302.4,399.2L304.9,397.6L307.8,398.3L311.8,397.4L311.7,398.3L312.2,397.2L312.6,397.8L317.4,397.3L339.9,382.7L349.2,383.0L349.8,381.9L358.1,379.7L358.5,378.3L361.2,377.1L362.8,376.8L364.0,377.6L370.7,373.0L370.5,372.1L370.8,372.8L372.1,372.2L372.3,370.8L372.4,372.1L372.6,370.7L372.8,371.7L373.6,371.5L373.8,370.1L376.8,371.8L377.0,373.2L377.0,371.9L378.2,372.6L378.3,372.0L375.3,370.3L375.2,369.4L376.8,367.9L378.4,369.2L378.6,370.8L379.8,371.1L379.7,369.3L379.1,369.3L379.9,369.1L378.9,369.1L377.4,366.4L379.3,364.3L388.2,363.1L391.9,359.6L393.0,359.4L389.8,363.9L389.2,367.9L389.8,368.8L389.6,367.3L390.0,368.8L390.0,367.3L390.3,368.8L390.9,365.2L395.5,360.2L395.4,357.1L399.6,352.4L402.3,352.3L403.2,353.2L402.9,354.8L401.7,352.9L402.9,355.0L402.8,358.2L399.9,362.6L398.3,362.2L396.8,364.0L397.3,365.5L398.4,366.5L402.6,361.1L403.7,365.1L408.3,365.4L405.7,363.6L407.5,352.7L404.8,350.3L403.9,350.8L404.2,351.8L403.2,350.0L403.9,348.0L409.4,347.3ZM409.4,346.6L403.4,345.4L407.8,340.0L408.8,340.4L409.4,346.6ZM383.6,332.9L385.4,334.3L382.5,336.5L386.7,334.8L387.1,335.3L383.4,337.6L381.9,342.6L380.4,341.0L380.7,345.5L379.6,348.1L377.6,348.2L377.8,345.6L375.5,339.7L376.0,336.7L381.7,333.4L381.0,332.7L383.6,332.9ZM370.9,330.8L370.6,333.0L371.4,331.8L372.4,335.8L371.8,339.8L373.3,344.9L372.8,345.2L369.8,338.4L370.0,336.9L367.9,334.0L370.3,334.3L368.3,333.1L367.4,329.3L369.3,328.7L370.9,330.8ZM362.4,320.1L364.3,330.3L368.4,335.9L367.9,336.7L366.9,336.5L366.1,338.1L367.0,339.2L368.8,339.4L369.0,340.9L367.5,341.8L367.0,343.7L368.2,347.3L370.1,347.0L368.9,347.6L369.3,348.7L368.4,348.8L369.0,351.6L369.8,350.8L369.5,353.7L368.9,356.2L367.4,357.3L366.5,363.7L364.2,368.7L354.9,368.9L352.9,367.9L354.9,365.4L358.5,365.6L360.2,363.6L361.3,365.0L362.1,363.0L364.0,363.0L361.5,362.1L362.8,360.2L362.8,356.6L364.2,355.3L365.5,351.5L364.5,349.5L364.8,351.8L363.9,353.7L360.6,347.5L359.2,348.3L359.0,347.4L356.1,346.5L353.6,347.2L354.1,333.5L356.0,327.0L354.1,320.6L355.1,320.2L358.5,323.5L360.3,323.7L361.5,323.2L361.7,319.1L362.4,320.1ZM332.8,305.1L334.5,307.4L332.8,305.1ZM332.8,305.1L332.2,303.5L332.8,305.1ZM332.2,303.5L331.2,302.3L332.2,303.5ZM356.6,302.4L357.0,301.9L356.6,302.4ZM321.3,158.4L321.3,158.4ZM364.8,141.9L370.4,146.2L371.6,145.1L372.2,145.9L377.3,147.2L381.7,146.7L384.2,148.2L384.8,147.7L384.5,148.3L386.4,148.7L386.0,152.0L387.8,155.3L389.9,153.7L393.7,153.6L396.3,152.6L394.8,152.1L396.9,152.8L397.8,150.7L397.0,150.2L397.8,150.3L397.7,149.6L395.7,148.6L398.9,146.6L401.0,146.9L403.1,149.1L406.2,155.7L403.2,157.6L401.4,155.7L408.2,165.6L409.4,165.2L408.2,165.7L410.8,171.8L416.1,178.9L419.2,180.3L422.4,185.1L426.2,187.7L426.4,189.4L427.7,190.8L424.6,185.3L422.8,184.9L419.1,178.7L419.7,177.4L418.7,174.3L420.5,172.5L418.7,167.5L419.5,167.4L420.8,163.6L422.6,161.8L462.5,194.4L463.7,197.1L464.8,209.8L458.4,222.4L449.6,224.4L439.6,228.6L442.5,242.0L443.5,275.5L441.9,281.4L441.3,293.7L443.3,299.5L443.9,305.8L435.6,308.3L430.4,311.4L430.4,318.4L429.7,318.9L432.0,323.7L431.6,324.3L429.6,324.4L430.8,322.0L430.0,321.1L428.3,321.3L428.5,320.1L427.6,322.2L426.0,322.5L427.2,320.8L425.8,322.4L426.5,318.6L425.5,315.5L424.3,313.3L419.4,310.4L424.4,315.3L425.4,317.4L424.5,324.0L410.8,330.6L409.2,332.7L407.8,338.1L406.1,341.0L405.3,339.9L406.0,337.4L405.3,337.1L402.4,341.8L405.3,337.0L401.6,332.8L399.0,333.0L394.1,340.9L394.7,344.3L397.7,347.0L397.6,348.0L391.2,351.9L388.9,354.6L389.1,353.7L387.1,353.1L386.1,351.6L381.1,349.9L382.4,348.3L382.6,345.9L384.1,344.7L386.3,338.1L390.4,338.1L395.5,332.1L396.2,329.7L390.5,325.3L383.4,328.9L389.4,325.3L388.3,323.5L366.7,312.0L364.2,308.9L362.3,302.1L363.3,297.7L366.3,295.8L371.3,296.8L372.4,296.3L366.3,294.7L362.3,296.9L361.1,302.0L362.6,310.2L360.1,307.9L359.9,309.8L358.1,309.0L356.1,306.2L355.6,303.9L357.7,301.3L355.5,303.7L355.1,303.1L357.8,300.1L356.8,297.2L356.7,298.8L357.7,299.9L355.4,302.6L354.5,299.8L355.3,301.2L354.7,299.4L356.1,298.9L354.1,299.1L356.0,309.6L353.3,310.1L352.2,309.5L349.6,294.3L348.6,294.9L348.8,296.5L352.0,313.0L340.7,314.5L338.3,310.9L340.8,306.4L338.2,307.4L335.4,306.6L330.9,300.9L332.1,300.3L332.3,298.7L331.2,298.8L331.5,297.7L331.0,298.4L331.2,299.1L332.2,298.9L331.3,300.4L329.4,298.9L334.0,296.9L333.3,293.2L335.6,292.7L334.0,284.2L331.7,284.6L330.1,275.9L329.3,276.0L328.6,272.4L327.0,272.9L324.6,258.3L320.4,259.4L315.8,262.7L311.6,267.6L307.4,270.3L307.0,269.5L305.0,271.2L303.6,269.2L301.7,272.4L297.8,266.3L298.4,266.0L297.3,263.2L297.8,262.4L294.0,259.5L295.3,257.7L289.0,253.1L289.9,251.8L288.1,250.4L289.0,249.2L280.6,242.7L281.6,241.4L278.8,236.3L281.7,235.4L280.3,235.0L277.9,228.4L278.5,227.1L281.9,227.0L278.1,226.0L274.5,221.9L267.2,219.4L264.3,213.6L260.7,211.7L264.4,209.8L266.8,205.8L265.6,205.5L264.6,208.7L263.4,210.0L259.7,211.3L254.1,209.2L251.1,209.5L248.4,211.1L246.8,210.3L248.0,208.6L247.4,208.0L248.0,206.1L249.2,205.2L248.5,204.5L250.0,204.0L249.3,203.3L250.3,203.5L249.6,202.9L250.3,202.7L249.8,202.3L251.7,199.3L254.7,200.5L252.0,199.1L252.2,198.3L253.1,198.4L262.7,182.1L265.7,178.2L269.8,176.0L270.2,174.4L267.7,173.2L267.4,172.1L268.6,168.4L270.7,167.1L272.4,167.3L274.0,169.2L275.1,168.7L284.5,160.4L288.3,154.7L290.6,153.0L298.5,155.1L302.2,158.8L299.8,161.9L297.8,162.0L296.7,164.7L297.7,163.0L299.9,162.8L303.5,160.3L302.1,161.5L303.1,162.5L302.7,163.2L303.3,162.5L302.7,163.3L303.6,162.3L304.6,163.0L304.8,161.7L305.7,162.6L304.6,163.0L305.7,164.1L305.0,165.5L306.1,166.6L305.0,167.9L305.9,169.0L305.6,170.6L307.0,167.4L307.5,169.9L306.9,172.0L307.6,172.1L312.1,171.5L311.4,170.6L311.3,165.0L316.5,164.4L315.6,161.8L316.4,162.3L316.8,161.7L319.4,163.3L322.7,158.4L323.9,159.1L325.5,156.9L323.8,159.4L324.2,161.0L324.9,161.0L321.6,164.1L336.1,173.6L334.9,175.6L333.5,175.6L335.1,177.2L334.5,176.9L332.5,179.2L329.7,179.6L333.0,184.7L333.9,183.6L333.4,183.1L334.0,183.6L334.5,182.5L334.0,183.6L334.8,184.0L334.0,183.6L333.5,184.4L334.8,185.2L333.5,184.4L333.2,184.9L339.7,187.6L340.9,186.7L340.4,185.8L338.6,186.6L340.5,185.6L341.5,186.8L346.1,183.0L346.3,181.9L349.0,181.2L349.3,180.4L348.9,179.2L348.3,180.1L344.9,181.0L342.1,179.5L341.5,176.2L340.5,176.1L341.4,175.2L340.3,173.9L339.2,174.0L340.3,173.8L341.1,172.1L341.2,167.2L340.6,165.6L339.1,166.1L340.5,165.4L338.3,165.9L340.7,165.1L338.9,165.1L340.7,164.9L340.4,163.8L339.5,163.8L340.4,163.8L340.9,162.5L335.9,162.8L335.8,161.5L333.6,160.9L333.7,159.9L332.4,158.9L333.6,157.2L334.6,157.7L335.4,156.6L337.9,156.0L336.3,155.5L336.6,153.7L338.1,152.8L337.2,149.6L338.1,148.6L341.1,150.3L341.4,148.0L343.4,147.2L345.7,148.6L345.9,147.2L346.7,147.9L346.2,146.4L347.3,148.1L348.3,145.6L350.3,144.6L348.4,145.7L349.9,146.6L351.0,149.8L350.9,155.1L352.2,154.5L354.5,155.6L355.7,154.9L355.1,154.0L355.8,152.5L358.3,151.4L357.5,150.7L358.6,150.8L358.5,148.6L357.3,146.5L359.0,146.5L359.6,145.4L361.0,145.9L364.8,141.9Z"
                  }
                  role={"button"}
                  tabIndex={"0"}
                  aria-label={"Highlight Queens"}
                  aria-pressed={"false"}
                ></path>
                <path
                  className={"borough-shape is-active"}
                  data-borough={"brooklyn"}
                  d={
                    "M326.1,382.7L324.6,383.1L323.7,382.1L322.7,377.4L323.9,374.6L326.7,371.9L329.3,373.0L331.0,376.2L329.3,380.7L326.1,382.7ZM324.1,364.4L324.0,366.6L324.1,364.4ZM282.3,363.4L285.3,365.0L287.9,369.4L288.0,371.8L286.1,372.3L284.0,368.8L280.7,365.9L280.4,364.5L282.3,363.4ZM323.5,364.1L322.8,364.2L323.3,360.1L323.5,364.1ZM338.3,365.9L334.7,367.3L331.6,366.9L329.2,362.6L331.1,360.2L336.3,360.9L339.7,364.3L338.3,365.9ZM326.2,358.9L325.1,359.5L325.4,358.6L326.2,358.9ZM326.2,354.1L324.7,355.3L324.8,353.9L326.2,354.1ZM353.2,355.1L352.0,356.8L351.8,354.9L353.3,352.9L353.2,355.1ZM324.0,355.8L322.8,357.8L321.2,351.4L322.8,352.3L324.0,355.8ZM336.0,345.3L335.9,348.5L338.3,348.5L337.2,347.5L338.1,346.4L340.5,346.3L340.2,351.8L336.0,356.3L334.4,355.9L334.5,353.9L332.8,352.6L332.6,350.6L334.9,348.5L333.2,344.4L336.0,345.3ZM346.1,343.5L346.2,344.7L345.3,344.3L344.8,346.6L347.8,348.7L350.0,347.8L347.9,356.8L342.7,359.0L338.8,355.4L342.1,352.8L341.8,349.2L343.5,343.5L346.1,343.5ZM354.1,333.5L353.3,347.2L350.4,345.9L352.8,343.4L352.1,341.4L352.9,341.2L352.6,335.0L354.1,333.5ZM323.0,344.3L316.9,346.0L319.7,337.1L326.3,332.4L327.9,334.8L326.8,342.7L323.0,344.3ZM354.1,333.5L353.0,332.8L354.4,331.9L354.1,333.5ZM342.5,331.0L340.4,334.2L342.6,333.7L344.4,335.0L345.6,337.5L334.8,341.0L331.1,343.5L329.0,343.3L328.6,341.9L330.7,342.0L331.1,336.4L329.1,337.3L329.2,334.5L330.9,334.4L331.7,335.3L333.2,332.2L334.9,331.0L337.0,332.6L336.7,331.3L339.7,332.2L341.6,330.4L342.5,331.0ZM351.7,328.8L347.7,336.0L344.9,330.2L346.6,328.3L350.5,326.9L351.7,328.8ZM342.6,327.8L341.5,329.9L333.2,329.5L335.2,324.4L343.1,320.4L345.7,322.8L344.4,326.5L342.6,327.8ZM253.7,210.0L260.2,212.4L259.7,215.2L261.0,212.7L261.3,214.0L261.9,213.1L263.6,214.0L267.2,220.3L274.5,222.9L278.4,231.9L278.1,232.8L274.8,233.5L274.3,235.7L272.1,236.5L272.9,237.9L271.7,238.6L272.2,240.3L271.2,240.9L272.3,240.5L273.6,243.4L272.6,240.0L273.3,239.6L272.4,239.2L273.5,238.5L273.2,236.6L275.2,235.9L275.4,234.2L278.3,233.3L279.2,233.9L279.7,235.0L278.1,236.2L281.6,241.4L280.6,242.7L289.0,249.2L288.1,250.4L289.9,251.8L289.0,253.1L295.3,257.7L294.0,259.5L297.8,262.4L297.3,263.2L298.4,266.0L297.8,266.3L301.7,272.4L303.6,269.2L305.0,271.2L307.0,269.5L307.4,270.3L311.6,267.6L315.8,262.7L320.4,259.4L325.0,258.8L327.0,272.9L328.6,272.4L329.3,276.0L330.1,275.9L331.7,284.6L334.0,284.2L335.6,292.7L333.3,293.2L334.0,296.9L329.4,298.9L329.3,300.4L334.5,307.4L333.3,311.3L334.3,315.0L329.6,316.2L326.4,319.0L327.3,320.3L324.8,318.0L323.2,313.7L321.6,312.9L316.0,302.9L323.8,320.2L325.4,321.1L324.0,322.2L324.1,321.3L321.3,323.0L320.0,322.7L316.6,320.1L313.6,314.9L312.6,314.0L310.8,314.6L309.2,312.5L309.0,310.3L306.3,308.7L308.1,312.3L307.6,311.4L308.6,311.1L308.7,313.4L312.3,316.3L315.8,321.0L316.5,320.9L317.8,323.4L312.4,329.0L312.0,330.5L313.2,331.9L312.3,332.7L311.1,331.3L309.2,331.8L305.1,336.9L302.3,338.2L300.2,337.7L297.8,334.7L295.4,334.1L285.2,327.8L284.3,328.4L296.4,336.5L296.9,336.1L296.4,337.0L298.2,339.2L301.7,339.4L302.4,341.2L301.6,343.9L302.2,347.0L306.3,348.9L303.8,350.7L306.2,349.5L307.4,350.4L305.2,352.9L304.3,355.6L298.9,356.9L298.1,355.3L298.7,351.9L297.7,350.1L296.7,350.0L297.7,351.5L292.3,343.9L291.5,343.8L291.9,344.8L291.2,344.8L292.2,345.7L291.4,344.3L290.8,345.0L296.9,351.5L297.4,356.7L294.4,357.6L293.8,356.0L291.6,355.7L292.1,357.1L291.4,355.8L290.6,356.4L291.9,358.5L289.7,359.1L287.5,358.6L284.9,355.5L285.0,352.6L284.6,353.3L286.8,350.2L287.0,346.6L285.2,348.1L285.6,348.8L285.0,348.2L285.7,350.0L283.8,351.8L283.9,354.0L283.0,353.9L283.7,354.6L282.7,354.2L283.7,355.0L282.6,354.5L286.8,359.8L289.9,360.8L291.3,360.1L289.9,360.8L291.4,361.2L299.8,359.0L305.3,359.3L309.1,357.2L312.1,356.9L313.2,358.4L312.7,359.8L316.3,373.0L316.4,376.2L318.1,379.6L315.6,384.9L313.7,386.0L302.5,388.6L301.2,385.1L301.7,381.7L300.2,377.5L299.7,376.7L299.0,377.1L299.6,376.6L297.8,376.9L298.8,376.2L298.2,376.1L295.3,377.4L293.4,376.2L293.5,377.3L289.3,378.3L288.8,369.0L286.2,364.3L280.9,360.9L278.2,363.2L274.3,360.0L274.7,358.9L273.8,358.6L272.2,359.8L273.0,361.1L276.2,363.1L287.0,374.9L282.9,378.4L278.3,378.8L276.2,376.5L275.8,376.9L276.1,376.2L275.5,376.5L278.9,372.7L275.0,375.6L273.4,374.1L273.9,369.5L273.8,370.0L273.5,369.2L271.7,368.6L273.1,371.9L272.9,374.5L274.1,375.5L274.1,376.7L272.9,377.5L275.1,377.2L275.4,378.5L276.0,378.0L277.8,379.9L282.0,379.9L285.8,378.2L287.6,378.3L288.4,378.9L288.5,381.3L286.7,382.0L284.4,381.5L286.0,382.4L288.9,381.7L289.2,383.0L286.3,383.3L278.5,381.1L273.1,382.0L264.3,381.0L254.4,381.7L254.6,382.8L257.6,382.4L263.3,383.9L271.8,383.6L273.0,389.2L269.8,390.3L268.5,389.6L262.0,389.6L255.2,391.4L250.3,391.5L249.8,392.2L249.1,391.7L243.0,392.3L241.2,392.9L241.3,393.5L239.6,393.1L239.7,393.9L239.4,393.1L238.3,393.3L238.0,394.2L237.8,393.5L236.2,394.4L234.6,394.0L234.3,394.7L233.7,393.9L232.9,394.7L230.1,394.3L229.4,394.5L229.6,396.5L229.3,394.5L223.4,395.7L214.9,395.6L214.1,396.5L213.3,393.6L205.8,390.6L205.0,387.3L206.3,384.9L210.8,382.8L217.3,383.4L217.6,384.3L225.4,386.3L226.8,385.2L227.4,383.1L225.8,385.4L222.7,383.8L223.9,379.9L219.6,382.6L215.7,381.6L215.5,380.4L217.4,379.1L216.0,378.7L216.2,378.1L220.7,375.4L217.5,377.0L220.1,375.4L219.7,374.7L215.5,377.9L217.6,375.8L216.2,374.8L218.1,372.2L215.6,372.4L217.1,370.1L214.9,371.2L212.8,367.3L206.8,362.2L198.5,359.1L190.9,357.8L185.9,352.8L182.4,346.5L181.3,340.4L181.7,329.8L185.3,320.1L183.6,319.5L185.3,319.9L186.2,318.3L185.3,317.2L187.5,314.3L189.0,315.1L190.5,313.2L192.4,314.6L194.2,312.1L191.4,309.3L194.5,311.7L195.3,311.2L194.0,310.0L195.8,310.6L194.6,308.2L195.2,307.3L194.2,306.9L195.7,306.8L194.7,305.9L196.8,306.7L194.7,305.0L198.2,307.1L196.0,304.7L197.6,305.6L198.2,304.9L196.5,303.5L197.8,304.0L197.8,302.6L200.3,304.2L200.8,303.7L199.2,302.1L201.0,303.5L201.6,302.7L199.4,300.9L202.0,302.1L199.9,299.9L200.4,299.4L202.6,301.2L201.1,298.7L203.3,300.4L203.8,299.6L201.3,297.6L202.9,296.2L206.0,298.2L206.6,297.3L204.2,295.3L205.3,294.8L208.7,297.5L209.6,296.4L207.2,294.4L207.9,293.4L212.2,295.4L210.9,293.6L212.9,294.5L209.4,291.7L210.8,292.8L211.1,292.0L212.8,294.0L211.8,291.4L214.9,293.8L216.2,292.2L213.4,289.9L216.6,287.7L216.8,284.2L215.5,287.4L214.0,287.6L213.4,288.9L210.9,288.2L210.0,290.3L211.9,285.2L211.3,285.0L209.5,289.2L209.9,287.5L207.6,287.6L206.2,291.4L201.8,291.7L199.7,284.2L201.3,284.9L202.1,291.6L205.6,290.7L207.2,287.0L206.2,285.4L204.0,286.3L206.0,285.3L204.0,284.5L203.2,285.2L204.0,283.7L202.8,284.9L205.0,282.3L203.3,283.6L202.3,282.8L203.4,280.9L200.7,283.9L200.2,283.5L201.5,282.0L201.0,280.2L200.1,280.4L200.9,278.8L199.2,278.2L200.5,277.3L199.5,276.8L200.7,276.6L199.6,276.1L199.8,275.4L205.2,271.0L205.7,271.8L204.1,273.1L205.0,274.5L207.8,271.4L206.9,270.2L205.9,270.7L209.2,268.1L210.9,268.2L213.3,263.5L215.0,263.9L214.4,261.4L220.3,248.2L222.3,247.8L223.3,248.6L223.9,247.6L225.5,248.0L225.8,247.4L231.6,247.1L231.6,246.5L233.5,247.0L233.8,246.4L234.5,249.5L235.8,247.8L235.0,249.9L235.6,250.6L236.3,249.8L235.7,250.9L236.9,251.3L235.9,253.5L237.3,251.6L238.7,252.8L238.1,251.2L240.1,253.0L238.3,250.0L241.1,252.4L238.3,249.3L241.5,251.1L236.8,246.3L238.6,246.2L236.9,244.6L239.8,246.6L238.8,243.0L240.5,245.4L240.5,247.6L242.8,249.2L241.3,247.4L240.7,241.5L243.0,234.3L246.5,228.8L247.2,225.3L250.7,225.9L250.3,225.1L247.7,224.5L248.2,221.4L247.1,215.5L250.3,211.1L253.7,210.0ZM295.5,335.7L296.1,336.0L295.5,335.7Z"
                  }
                  role={"button"}
                  tabIndex={"0"}
                  aria-label={"Highlight Brooklyn"}
                  aria-pressed={"true"}
                ></path>
                <path
                  className={"borough-shape"}
                  data-borough={"manhattan"}
                  d={
                    "M206.7,270.1L205.7,270.5L208.9,268.0L206.7,270.1ZM211.6,266.6L211.1,267.5L209.3,266.9L209.6,266.0L211.6,266.6ZM212.6,265.2L212.0,266.0L210.2,265.3L210.5,264.4L212.6,265.2ZM213.3,263.5L213.0,264.4L211.0,263.7L211.4,262.8L213.3,263.5ZM179.4,263.8L180.5,264.0L179.0,265.6L176.2,264.1L177.5,262.8L179.4,263.8ZM214.7,262.7L215.2,263.3L211.8,262.1L212.1,261.2L214.7,262.7ZM201.9,260.3L204.6,261.7L206.0,261.2L204.7,261.8L206.0,262.8L205.6,264.8L203.4,267.0L201.6,267.4L203.2,267.9L201.2,269.1L201.6,267.5L198.7,269.2L199.7,269.4L197.0,270.2L196.7,271.8L196.9,270.3L194.5,270.3L193.9,268.2L199.4,260.6L201.9,260.3ZM214.5,260.9L212.5,260.5L212.9,259.5L214.7,260.4L214.5,260.9ZM215.2,259.3L213.3,258.7L213.8,257.7L215.6,258.5L215.2,259.3ZM215.4,256.2L216.2,256.8L215.4,256.2ZM217.1,255.1L216.7,256.1L214.9,255.3L215.4,254.4L217.1,255.1ZM217.5,254.3L215.8,253.6L216.2,252.6L217.9,253.4L217.5,254.3ZM182.6,252.0L184.5,253.7L183.1,255.1L181.6,253.5L181.1,253.9L182.7,255.5L181.2,256.9L179.6,255.2L182.6,252.0ZM219.6,250.1L218.5,252.0L217.3,251.3L219.0,249.3L219.6,250.1ZM219.9,249.5L219.9,249.5ZM220.1,248.7L220.1,248.7ZM230.4,246.9L231.6,246.5L230.4,246.9ZM243.1,232.9L243.5,233.2L243.1,232.9ZM243.7,232.0L243.7,232.0ZM245.4,230.6L245.4,230.6ZM245.7,230.0L244.8,229.5L245.7,230.0ZM247.0,226.4L247.0,226.4ZM247.1,216.6L245.6,216.9L247.1,216.6ZM248.0,208.5L248.0,208.5ZM245.5,201.7L245.5,201.7ZM264.1,177.0L255.2,190.2L247.7,198.6L249.8,194.0L261.7,176.2L265.5,172.7L265.4,175.3L264.1,177.0ZM267.2,164.1L266.0,165.5L267.2,163.4L267.2,164.1ZM281.1,142.1L281.9,143.7L285.0,145.4L286.8,147.8L287.4,149.8L286.2,151.8L283.4,154.3L278.5,162.4L275.5,164.0L273.0,162.4L269.7,161.7L268.9,160.4L269.2,158.8L271.9,154.3L274.1,152.5L277.1,153.2L276.7,152.0L277.6,152.0L275.6,152.9L276.3,151.9L275.3,150.8L276.4,148.0L276.2,142.6L277.8,140.8L280.0,140.9L281.1,142.1ZM276.9,57.6L280.2,58.5L280.0,61.2L281.2,62.6L282.4,62.0L281.5,60.0L283.1,60.9L282.8,62.0L283.4,62.5L284.2,61.0L284.0,61.7L285.8,61.0L288.4,61.9L290.1,64.4L288.4,69.8L286.4,72.0L286.8,72.4L285.6,72.3L286.0,73.6L282.6,78.3L280.9,76.9L280.7,77.9L281.9,79.0L280.2,80.8L280.3,81.7L280.9,80.7L274.1,93.2L269.8,104.2L270.7,121.3L270.3,132.5L274.7,141.8L274.5,147.6L269.1,152.8L268.0,154.7L268.8,155.2L268.0,154.9L265.7,159.2L262.9,161.3L262.4,163.6L263.9,169.2L263.2,170.9L239.6,204.8L238.6,213.6L237.0,212.9L237.0,213.5L238.4,213.9L237.0,214.2L237.9,218.6L239.5,220.8L239.5,222.9L237.8,232.3L235.1,240.3L231.4,242.2L225.4,243.0L225.1,242.0L217.4,243.6L214.8,245.5L215.3,247.0L214.6,247.6L213.7,246.9L213.8,247.9L213.0,246.8L213.3,247.8L212.8,247.0L212.0,247.7L212.9,248.8L211.4,248.3L212.3,249.7L211.1,248.5L210.3,248.9L211.2,250.3L210.2,249.1L208.1,250.8L208.6,251.7L209.4,251.3L208.9,252.3L207.8,250.9L206.5,251.4L206.8,252.8L206.5,252.0L205.9,253.0L204.9,252.4L204.9,253.2L204.2,251.9L204.0,252.9L203.6,252.1L203.3,252.6L201.2,248.4L200.3,248.1L201.3,247.9L200.1,247.8L199.7,246.3L200.7,244.4L200.2,244.1L201.1,238.9L202.0,239.6L202.3,238.3L201.1,238.6L201.9,232.5L204.8,232.9L205.0,232.2L205.1,231.3L203.7,230.4L205.0,230.6L206.1,224.5L203.2,224.0L206.2,223.9L206.4,221.9L203.9,221.7L204.1,219.2L206.5,219.5L206.7,216.7L204.2,216.3L206.9,216.2L205.8,215.5L206.8,215.3L206.6,210.8L207.2,209.9L205.5,209.3L206.3,208.4L205.3,208.2L207.9,208.2L205.7,207.1L207.9,207.4L208.3,205.8L205.7,205.1L208.4,204.7L208.6,203.6L206.0,202.8L207.9,202.7L208.0,202.0L206.2,201.7L208.1,201.6L208.2,200.9L206.3,200.6L208.3,200.4L208.4,199.7L206.5,199.5L207.9,198.1L206.9,197.5L208.1,198.0L208.7,195.9L208.1,195.4L208.8,195.6L207.5,194.8L208.9,195.4L211.8,189.4L210.0,187.8L210.4,187.1L212.1,188.0L212.6,187.5L212.2,187.1L213.9,185.3L212.0,184.2L214.0,185.1L214.5,184.1L212.8,182.8L214.6,183.9L215.0,183.2L213.2,181.8L216.1,183.1L216.5,182.4L213.9,180.9L216.7,182.0L217.2,180.9L214.5,179.3L217.4,180.5L218.0,179.5L215.3,177.9L218.2,179.2L218.7,178.1L216.0,176.5L218.2,177.4L218.6,176.6L216.6,175.5L218.9,176.2L219.2,174.4L220.0,174.4L218.2,173.2L220.4,173.4L218.6,172.1L220.6,173.3L219.0,171.6L220.8,172.5L222.2,170.4L225.0,165.3L222.8,165.5L225.0,165.1L227.9,159.1L227.3,158.3L226.5,159.3L227.3,158.1L227.9,159.0L227.6,158.2L228.5,157.8L227.5,157.9L228.6,157.8L245.6,125.7L250.0,119.3L249.3,117.7L250.2,119.0L250.5,118.5L249.4,116.9L252.1,112.3L253.5,112.4L256.2,107.3L260.5,94.7L259.8,87.5L264.0,83.7L271.9,68.7L272.3,64.8L273.9,61.2L276.9,57.6ZM279.2,56.2L279.2,56.2ZM293.3,59.7L292.4,62.9L291.4,63.6L289.7,61.4L285.7,59.7L289.3,56.1L290.2,56.1L293.0,58.4L293.3,59.7Z"
                  }
                  role={"button"}
                  tabIndex={"0"}
                  aria-label={"Highlight Manhattan"}
                  aria-pressed={"false"}
                ></path>
                <path
                  className={"borough-shape"}
                  data-borough={"bronx"}
                  d={
                    "M301.4,147.6L299.5,146.8L300.6,146.2L301.4,147.6ZM308.1,144.4L312.3,147.7L317.1,149.2L321.9,152.9L323.0,156.2L322.3,157.5L320.9,158.7L316.8,159.1L307.9,156.9L306.8,154.1L305.3,153.6L304.8,150.9L305.6,146.5L306.4,145.2L308.5,145.0L308.1,144.4ZM300.2,140.3L301.7,142.1L299.9,144.0L298.6,143.8L298.8,142.0L300.2,140.3ZM391.5,104.9L390.7,105.1L390.5,104.1L391.5,104.9ZM380.0,97.2L379.6,97.8L376.0,97.4L376.1,96.3L378.5,96.1L380.0,97.2ZM397.9,81.7L397.1,82.5L397.4,81.3L397.9,81.7ZM396.0,81.5L395.3,82.3L395.5,81.0L396.0,81.5ZM389.9,78.5L391.7,79.7L391.0,80.8L391.4,83.2L392.7,83.5L391.8,84.2L393.5,86.0L395.6,86.3L394.6,86.8L394.9,87.9L395.9,89.0L397.1,88.7L396.2,90.0L397.6,89.7L396.2,90.1L397.2,90.3L396.6,91.7L398.1,91.4L396.3,92.0L395.8,93.2L396.9,92.7L395.9,93.4L396.9,93.0L395.8,93.2L395.6,94.1L395.5,95.0L398.0,94.0L398.5,94.7L398.0,94.1L396.9,95.1L396.4,94.6L396.5,95.2L396.1,94.7L396.0,95.6L396.0,94.7L395.5,95.0L396.0,96.3L396.8,95.4L397.4,95.9L397.2,95.3L397.8,95.8L397.7,95.1L398.2,95.7L398.2,94.8L398.2,95.8L396.0,96.3L397.9,95.9L396.4,96.3L397.2,96.6L396.6,97.1L398.2,96.7L396.9,97.2L397.7,97.6L397.0,97.8L397.5,99.6L396.1,103.0L394.3,102.6L394.4,101.8L393.6,102.1L393.6,99.8L392.3,99.4L392.2,98.1L391.6,98.5L392.1,97.7L390.9,95.4L390.2,95.7L390.5,94.3L388.6,91.6L389.3,89.1L390.3,88.5L389.3,88.2L390.2,87.3L389.3,87.5L390.5,86.6L389.3,86.6L390.4,86.3L389.4,86.3L390.0,85.5L388.0,86.3L390.0,85.5L387.5,86.3L389.0,85.1L387.2,85.5L389.8,84.7L387.8,85.3L389.4,84.5L389.0,83.9L387.7,84.8L389.2,83.7L388.1,84.0L389.2,83.7L388.0,83.8L389.0,83.0L388.4,81.2L387.5,80.9L388.4,81.2L387.5,80.6L388.7,80.5L387.7,79.8L388.6,80.3L388.1,79.4L388.6,80.3L389.9,78.5ZM408.5,83.1L407.2,85.2L407.9,87.1L407.0,90.6L408.4,93.2L407.5,93.4L405.4,90.7L406.0,88.3L404.2,85.6L405.3,85.3L404.2,83.8L404.9,83.1L404.9,77.0L407.1,77.7L410.6,82.5L408.5,83.1ZM394.6,76.5L394.1,78.3L392.3,78.2L392.7,77.0L394.6,76.5ZM404.3,75.7L404.0,76.2L404.3,75.7ZM402.9,74.7L402.4,75.7L402.9,74.7ZM395.8,73.9L395.8,74.7L395.8,73.9ZM395.1,73.6L394.5,74.2L395.1,73.6ZM407.0,71.0L406.5,71.3L407.0,71.0ZM409.4,69.2L408.5,69.5L408.7,68.8L409.4,69.2ZM406.0,64.3L406.8,65.5L404.3,64.6L404.9,63.8L406.0,64.3ZM393.0,62.5L393.0,62.5ZM393.4,61.8L393.4,61.8ZM403.1,61.4L403.3,60.6L403.1,61.4ZM396.4,60.6L396.4,60.6ZM397.5,58.9L397.5,58.9ZM393.0,54.0L393.6,54.6L392.4,55.3L393.0,54.0ZM321.3,28.1L332.4,32.4L332.9,31.1L332.3,30.3L333.5,30.5L334.3,27.2L335.3,27.2L334.6,26.2L337.2,24.4L336.4,24.2L336.5,23.2L337.8,21.6L338.4,22.2L339.4,21.6L337.4,24.7L339.5,25.7L340.2,24.7L344.6,26.9L344.5,28.4L347.4,28.4L349.3,33.7L348.9,35.9L349.9,39.5L363.0,44.4L362.8,42.7L387.6,51.3L385.5,54.2L385.9,55.3L383.9,60.4L382.0,61.4L381.1,64.3L379.7,65.4L379.0,63.2L378.2,64.7L379.5,65.9L379.3,66.9L376.9,67.0L374.8,64.7L376.2,67.4L377.8,67.9L377.9,69.7L379.3,69.3L379.3,70.6L379.9,70.8L383.6,63.5L386.1,62.5L387.5,58.2L386.4,57.6L387.7,55.8L390.5,53.6L390.5,56.1L394.8,56.7L392.4,63.0L393.2,63.4L394.2,62.1L394.0,64.1L395.4,61.8L395.7,65.3L393.7,67.8L393.4,66.4L391.8,66.2L388.9,68.0L387.9,72.4L388.9,74.6L388.5,76.1L387.2,76.4L386.3,78.2L386.5,80.8L384.4,81.1L382.9,82.6L383.6,85.9L381.6,90.0L378.3,84.3L378.0,82.7L378.9,81.8L377.8,75.2L376.9,74.9L376.7,77.1L375.3,76.6L375.4,78.6L372.7,74.4L370.2,72.5L369.3,73.6L368.2,75.7L370.3,76.4L371.2,78.2L371.6,83.4L368.2,83.5L367.6,86.6L368.8,87.1L368.3,87.8L369.2,88.9L368.4,91.9L370.5,91.1L369.3,93.0L370.9,92.1L370.2,92.9L370.8,92.5L370.8,93.2L371.1,92.0L371.1,93.4L371.6,91.8L371.4,93.5L371.5,91.6L372.1,91.7L371.3,94.4L371.4,93.6L370.1,93.7L370.7,94.8L369.9,95.6L368.8,94.2L366.7,94.2L368.0,94.7L369.6,97.5L369.9,99.4L368.1,101.5L369.5,108.9L370.3,109.0L369.8,109.3L371.2,111.9L373.6,112.0L371.3,112.4L370.3,113.5L371.1,114.0L370.2,114.3L370.3,115.2L371.7,114.9L370.2,116.4L371.2,115.7L372.0,116.2L374.3,114.5L376.0,115.1L376.8,120.1L378.0,122.1L381.2,123.2L384.0,125.7L382.6,125.9L380.7,129.4L379.3,129.3L377.6,125.8L376.3,124.7L377.9,127.0L376.0,124.8L377.4,126.7L377.6,128.8L379.9,131.8L381.0,131.2L380.6,131.8L388.2,135.5L389.4,134.9L390.0,137.1L389.2,138.3L387.3,138.4L380.2,133.1L378.5,133.6L373.6,128.8L370.3,128.1L369.8,128.8L369.8,128.1L368.4,127.8L364.7,128.7L364.3,129.6L364.7,128.7L361.8,129.6L360.8,130.1L361.2,130.6L360.5,130.2L360.8,130.9L360.5,130.3L360.6,130.9L360.4,130.3L356.8,131.1L355.1,133.6L355.6,137.6L350.7,136.2L348.2,129.2L349.5,118.6L346.7,111.0L347.0,109.2L349.6,105.9L348.8,99.5L348.9,105.6L346.0,110.2L348.6,118.6L348.6,121.1L347.0,122.3L343.5,131.3L342.6,131.4L341.8,129.3L339.3,127.2L337.9,127.0L337.5,128.0L335.8,127.3L339.3,128.1L341.0,129.5L340.3,133.6L341.3,133.8L340.7,134.1L342.4,137.0L341.4,137.8L335.1,137.9L335.6,137.4L333.0,136.6L333.2,135.6L332.7,136.1L332.5,134.7L333.1,135.5L333.3,133.9L332.9,131.7L331.9,132.4L332.5,134.0L331.5,132.4L325.6,131.4L323.1,127.1L318.3,125.3L318.1,126.1L321.7,127.6L323.2,129.7L325.3,135.6L321.7,141.6L321.8,142.8L321.5,141.7L316.9,141.5L316.7,140.0L311.2,140.7L307.7,136.6L307.0,137.5L307.6,136.5L305.6,136.8L304.9,136.0L305.7,137.4L304.8,136.0L303.1,136.7L302.9,135.4L302.7,136.7L302.5,135.8L302.2,136.6L302.0,135.9L297.0,137.6L292.4,143.7L289.1,146.7L283.0,144.1L279.8,140.4L275.9,140.0L275.9,138.6L275.0,138.5L272.0,133.8L270.9,106.9L271.4,103.8L275.0,93.9L280.1,84.5L287.7,73.3L288.6,73.0L293.3,59.7L293.0,58.4L290.2,56.1L289.3,56.1L285.7,59.7L284.1,59.8L279.9,56.2L278.1,56.2L281.9,46.6L288.3,24.1L289.3,17.9L290.2,15.9L321.3,28.1Z"
                  }
                  role={"button"}
                  tabIndex={"0"}
                  aria-label={"Highlight Bronx"}
                  aria-pressed={"false"}
                ></path>
              </svg>
              <p className={"borough-map-caption"}>
                <span className={"borough-current"}>{"Brooklyn"}</span>
                <span>{"We Proudly Serve All of New York City"}</span>
              </p>
            </div>
            <div className={"borough-crew"}>
              <img
                src={"/assets/truck-crew-white-uniform.png"}
                width={"1916"}
                height={"821"}
                alt={
                  "Orange Flat Rate Junk Removal truck with crew loading office furniture and boxes"
                }
                loading={"lazy"}
              />
            </div>
          </div>
          <p
            className={"borough-announcement sr-only"}
            aria-live={"polite"}
          ></p>
        </section>
        <section
          className={"haul-banner"}
          aria-labelledby={"haul-banner-title"}
        >
          <div className={"haul-banner-stage"}>
            <div className={"haul-banner-grid"} aria-hidden={"true"}></div>
            <div className={"haul-banner-copy"}>
              <h2 id={"haul-banner-title"}>
                {"We make junk removal "}
                <span>{"simple, fast and affordable"}</span>
              </h2>
            </div>
            <div className={"haul-road"} aria-hidden={"true"}>
              <div className={"haul-truck"}>
                <img
                  src={"/assets/logo-style-banner-truck.png"}
                  alt={""}
                  width={"1536"}
                  height={"1024"}
                  loading={"lazy"}
                />
              </div>
              <div className={"haul-road-edge"}></div>
              <div className={"haul-road-dashes"}></div>
            </div>
          </div>
        </section>
      </main>
      <footer className={"site-footer"} id={"footer"}>
        <div className={"site-footer-inner"}>
          <div className={"site-footer-main"}>
            <div className={"site-footer-brand"}>
              <a href={"#main"} aria-label={"Flat Rate Junk Removal home"}>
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
              <a className={"site-footer-area"} href={"#borough-map"}>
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
              <a href={"#main"}>{"Home"}</a>
              <a href={"#junk-removal-services"}>{"Our services"}</a>
              <a href={"/pricing/"}>{"Pricing"}</a>
              <a href={"#testimonials"}>{"Customer reviews"}</a>
              <a href={"#get-a-quote"}>{"Get a quote"}</a>
              <a href={"/blog/"}>{"Blog"}</a>
            </nav>
            <nav
              className={"site-footer-nav"}
              aria-label={"Footer Our services"}
            >
              <h3>{"Our services"}</h3>
              <a href={"#junk-removal-services"}>{"Residential removal"}</a>
              <a href={"#office-clean-outs"}>{"Office junk removal"}</a>
              <a href={"/furniture-removal/"}>{"Furniture removal"}</a>
              <a href={"#junk-removal-services"}>{"Appliance removal"}</a>
              <a href={"#junk-removal-services"}>{"Estate cleanouts"}</a>
              <a href={"#junk-removal-services"}>{"Construction cleanup"}</a>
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
              <a href={"#borough-map"}>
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
