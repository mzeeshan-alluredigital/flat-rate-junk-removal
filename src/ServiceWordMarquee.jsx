import React from "react";
export default function ServiceWordMarquee(){return (<div
          className={"office-word-marquee"} data-space-top="100" data-space-bottom="100"
          role={"region"}
          aria-label={"We make junk removal simple, fast and affordable"}
        >
          <div className={"office-word-track"} aria-hidden={"true"}>
            <span>
              {"We make junk removal simple, fast and affordable "}
              <i>{"✦"}</i>
              {" "}
            </span>
            <span>
              {"We make junk removal simple, fast and affordable "}
              <i>{"✦"}</i>
              {" "}
            </span>
          </div>
        </div>
        );}
