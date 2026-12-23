import React from "react";
import { VideoTrigger, OfficeDialog } from "./components.jsx";
export default function ServiceCinematicSection({ title, children, actions, sectionId, titleId }){return <>
<section className="office-cinematic service-cinematic" data-space-top="50" data-space-bottom="100" id={sectionId} aria-labelledby={titleId}>
<div
            className={"office-cinema-stats"}
            aria-label={"Our service at a glance"}
          >
            <div className={"office-stat office-stat-primary"}>
              <strong>
                {"98"}
                <span>{"%"}</span>
              </strong>
              <span>{"Happy Clients"}</span>
              <div className={"office-stat-accent"} aria-hidden={"true"}></div>
            </div>
            <div className={"office-stat-group"}>
              <div className={"office-stat"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <circle cx={"12"} cy={"8"} r={"4"}></circle>
                  <path d={"M5 22v-3a7 7 0 0 1 14 0v3M9 8l2 2 4-4"}></path>
                </svg>
                <strong>
                  {"7"}
                  <span>{"+"}</span>
                </strong>
                <span>{"Years of Experience"}</span>
              </div>
              <div className={"office-stat"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <circle cx={"8"} cy={"7"} r={"3"}></circle>
                  <circle cx={"18"} cy={"8"} r={"3"}></circle>
                  <path
                    d={"M1 22v-4a7 7 0 0 1 14 0v4m1-9a6 6 0 0 1 7 5v4"}
                  ></path>
                </svg>
                <strong>{"2"}</strong>
                <span>{"Person Crew"}</span>
              </div>
              <div className={"office-stat"}>
                <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                  <rect
                    x={"3"}
                    y={"5"}
                    width={"18"}
                    height={"16"}
                    rx={"2"}
                  ></rect>
                  <path
                    d={"M7 2v6m10-6v6M3 10h18m-14 4h3m4 0h3m-10 4h3"}
                  ></path>
                </svg>
                <strong>{"7"}</strong>
                <span>{"Days a Week"}</span>
              </div>
            </div>
          </div>
          <div className="office-cinema-stage"><img className="office-cinema-backdrop" src="/assets/home-introduction-truck.webp" width="1678" height="937" loading="lazy" alt=""/><div className="office-cinema-inner"><div className="office-cinema-copy"><p className="office-cinema-eyebrow"><span aria-hidden="true"/>Flat Rate Junk Removal</p>{title}<div className="service-cinematic-copy">{children}</div><div className="office-cinema-actions">{actions}</div></div><VideoTrigger>
                <button
                  className={"office-film-open"}
                  type={"button"}
                  aria-label={
                    "Play Flat Rate Junk Removal office cleanout video"
                  }
                >
                  <span
                    className={"office-film-ring"}
                    aria-hidden={"true"}
                  ></span>
                  <span className={"office-film-disc"}>
                    <svg viewBox={"0 0 24 24"} aria-hidden={"true"}>
                      <path d={"m9 5 11 7-11 7Z"}></path>
                    </svg>
                  </span>
                  <span className={"office-film-label"}>
                    {"Watch our video"}
                  </span>
                </button>
              </VideoTrigger></div></div></section><OfficeDialog>
          <dialog
            className={"office-film-dialog"}
            aria-label={"Office cleanout introduction video"}
          >
            <button
              className={"office-film-close"}
              type={"button"}
              aria-label={"Close office cleanout video"}
            >
              {"×"}
            </button>
            <video
              controls={true}
              playsInline={true}
              preload={"none"}
              aria-label={"Flat Rate Junk Removal office clean out video"}
            >
              <source
                src={
                  "https://frjunkremoval.aptixhosting.com/wp-content/uploads/2026/10/flat-rate-junk-removal.mp4"
                }
                type={"video/mp4"}
              />
              {"Your browser does not support the video tag."}
            </video>
          </dialog>
        </OfficeDialog></>; }
