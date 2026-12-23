import React, { Children, cloneElement, isValidElement } from "react";
import { has, rewrite } from "./components.jsx";

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.09 4.2 2 2 0 0 1 4.08 2h3a2 2 0 0 1 2 1.72c.13.96.37 1.9.7 2.79a2 2 0 0 1-.45 2.11L8.06 9.89a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.89.33 1.83.57 2.79.7A2 2 0 0 1 22 16.92Z" />
    </svg>
  );
}
function ClipboardIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="5" y="4" width="14" height="18" rx="2" />
      <rect x="9" y="2" width="6" height="4" rx="1" />
      <path d="M9 11h6M9 15h6" />
    </svg>
  );
}
function ServiceBenefits({ locationLabel }) {
  return (
    <div className="service-editorial-benefits">
      <ul aria-label="Service benefits">
        <li>
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="m16 3 11 6v14l-11 6-11-6V9Z M5 9l11 6 11-6M16 15v14M11 6l11 6v7" />
          </svg>
          <span>
            Simple Flat-Rate
            <br />
            Pricing
          </span>
        </li>
        <li>
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="13" cy="10" r="5" />
            <path d="M3 28v-4a10 10 0 0 1 20 0v4M23 5a5 5 0 0 1 0 10M27 28v-4a10 10 0 0 0-3-7" />
          </svg>
          <span>
            Friendly,
            <br />
            Professional Crew
          </span>
        </li>
        <li>
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M27 13c0 8-11 16-11 16S5 21 5 13a11 11 0 1 1 22 0Z" />
            <circle cx="16" cy="13" r="4" />
          </svg>
          <span>
            {locationLabel || <>Brooklyn Based.<br />NYC Wide.</>}
          </span>
        </li>
      </ul>
    </div>
  );
}

// Page-owned headings, paragraphs, photo, link targets and labels remain original.
export default function ServiceIntroduction({ photo, children, locationLabel }) {
  const copy = rewrite(children, (node) => {
    if (has(node, "button") && has(node, "call"))
      return cloneElement(node, {}, <PhoneIcon />, node.props.children);
    if (has(node, "button") && has(node, "quote"))
      return cloneElement(
        node,
        {},
        <ClipboardIcon />,
        Children.toArray(node.props.children).filter(
          (child) => !(isValidElement(child) && child.type === "svg"),
        ),
      );
    if (has(node, "intro-copy"))
      return cloneElement(
        node,
        {},
        <p className="service-editorial-eyebrow">
          <span aria-hidden="true" />
          FLAT RATE JUNK REMOVAL
        </p>,
        node.props.children,
      );
  });
  return (
    <div className="service-editorial-grid">
      <figure className="service-editorial-media">
        {photo}
        <ServiceBenefits locationLabel={locationLabel} />
      </figure>
      {copy}
    </div>
  );
}
