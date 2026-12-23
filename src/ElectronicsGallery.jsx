import React, { Children, cloneElement } from "react";
import { rewrite } from "./components.jsx";

// Small orange hardware details, matching the appliance gallery's two-colour line art.
const accents = [
  "M20 6v2", "M8 7h8", "M10 12h4", "M16 5h2", "M9 22h6",
  "M11 5h5", "M8 14h9", "M9 21h6", "M15 15h4", "M15 9h4",
  "M9 17h6", "M10 9h4", "M18 10h.1", "M17 6v3",
];
export default function ElectronicsGallery({ children }) {
  const items = Children.toArray(children).map((item, index) =>
    rewrite(item, (node) => {
      if (node.type !== "svg") return node;
      return cloneElement(node, { viewBox: "0 0 80 80", style: undefined },
        <g transform="translate(12 12) scale(2.333333)" strokeWidth="0.73">
          {node.props.children}
          <path className="icon-accent" d={accents[index]} />
        </g>,
      );
    }),
  );
  return (
    <div className="electronics-gallery-window" tabIndex={0} aria-label="Electronics we recycle">
      <div className="electronics-gallery-track">
        <ul className="service-device-grid">{items}</ul>
        <ul className="service-device-grid" aria-hidden="true">{items}</ul>
      </div>
    </div>
  );
}
