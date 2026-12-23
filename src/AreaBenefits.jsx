import React from "react";

export function isAreaBenefits({ title }) {
  return /^(?:why (?:choose|hir|trust|do you need|we are|are we|you should|should you|work with)|here.s why you should hire|what (?:makes us (?:different|the best)|sets us apart)|reasons? to (?:choose|hire|call)|(?:what are the |the )?(?:benefits|perks) of (?:hiring|choosing))/i.test(title);
}

export const benefitIcons = [
  "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3 2",
  "M12 2 4 5v6q0 7 8 11 8-4 8-11V5ZM8.5 12l2.5 2.5 5-5",
  "M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM9 9l2 2 4-4M7 14l-2 8 7-3 7 3-2-8",
  "M5 18C1 9 10 5 21 3c0 11-3 19-14 16M3 22l12-12",
];

function iconFor(text) {
  if (/environment|recycl|donat|eco-friendly/i.test(text)) return benefitIcons[3];
  if (/safe|insured|damage/i.test(text)) return benefitIcons[1];
  if (/professional|certified|expert/i.test(text)) return benefitIcons[2];
  if (/reliable|prompt|timely|same.day|available/i.test(text)) return benefitIcons[0];
  return "M5 12l5 5L20 7";
}

function getRows(block) {
  const parts = block.segments ?? [
    ...block.paragraphs.map(text => ({ type: "paragraph", text })),
    ...(block.list?.length ? [{ type: "list", items: block.list }] : []),
  ];
  const rows = [];
  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    const next = parts[i + 1];
    // Some original pages store benefit headings as one-item lists or short standalone lines.
    const heading = part.type === "subheading" || part.items?.length === 1 ||
      (part.text?.length <= 45 && !/[.!?:]$/.test(part.text) && next?.text?.length > 100);
    if (heading && next?.type === "paragraph") {
      rows.push({ heading: part.text ?? part.items[0], text: next.text });
      i++;
    } else if (part.items) {
      rows.push(...part.items.map(text => ({ text, item: true })));
    } else {
      rows.push({ text: part.text });
    }
  }
  return rows;
}

export default function AreaBenefits({ block, title, actions, region }) {
  const id = React.useId();
  const rows = getRows(block);
  const intro = (rows.length > 2 || rows[1]?.item || rows[1]?.heading) && !rows[0].heading && !rows[0].item ? rows.shift() : null;
  return (
    <section className={`brooklyn-editorial ${region}-editorial area-benefits`} aria-labelledby={id}>
      <div className="brooklyn-shell benefits-layout">
        <div>
          <h2 id={id}>{title}</h2>
          {intro && <p>{intro.text}</p>}
        </div>
        <img src="/assets/electronics-pickup-crew.webp" width="1536" height="1024" loading="lazy" alt="Crew collecting electronics for removal" />
        <div className="benefits-reasons">
          {rows.map(({ heading, text, item }, i) => (
            <div className={heading ? "benefits-reason" : "benefits-reason benefits-plain"} key={i}>
              {(rows.length > 1 || heading) && <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d={iconFor(heading || text)} />
              </svg>}
              {heading && <h3>{heading}</h3>}
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="brooklyn-actions">{actions}</div>
      </div>
    </section>
  );
}
