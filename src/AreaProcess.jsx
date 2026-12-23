import React from "react";

export function isAreaProcess(block) {
  return /^(?:eco-friendly process|our eco-friendly junk removal process|junk removal is a challenging process|how it works|how does .*work|how do we (?:work|operate|serve|do it|make a seamless|ensure efficient)|how we (?:do it|proceed|can help you in junk removal)|how to use it|here(?:’s| is) how we|(?:have a look at )?our (?:junk removal |work )?process|what is our junk removal process|flat rates junk removal makes it easy)/i.test(block.title);
}

function ProcessCopy({ parts }) {
  return parts.map(({ type, text }, i) =>
    type === "subheading" ? <h3 key={i}>{text}</h3> : <p key={i}>{text}</p>
  );
}

export default function AreaProcess({ block, title, actions, region }) {
  const id = React.useId();
  const parts = block.segments ?? block.paragraphs.map(text => ({ type: "paragraph", text }));
  const listIndex = parts.findIndex(part => part.type === "list");
  // California's original process graphic is the only source of its step labels.
  const steps = listIndex >= 0 ? parts[listIndex].items : block.steps ?? block.list ??
    (region === "california" ? ["Call", "Quote", "Schedule", "Do the work", "Payment"] : []);
  const options = block.list?.[0] === "Self-service scheduling online.";
  const List = options ? "ul" : "ol";
  const intro = listIndex >= 0 ? parts.slice(0, listIndex) :
    options ? parts.slice(0, -1) : steps.length ? parts : [];
  const closing = listIndex >= 0 ? parts.slice(listIndex + 1) :
    options ? parts.slice(-1) : steps.length ? [] : parts;

  return (
    <section className={`brooklyn-editorial ${region}-editorial area-process`} aria-labelledby={id}>
      <div className="brooklyn-shell area-process-grid">
        <div className="area-process-intro">
          <h2 id={id}>{title}</h2>
          <ProcessCopy parts={intro} />
          <img src="/assets/hero-truck-original.webp" width="1752" height="897" alt="" loading="lazy" />
        </div>
        <div className="area-process-body">
          {steps.length > 0 && <List className="area-process-list">
            {steps.map((step, i) => (
              <li key={i}><span aria-hidden="true">{options ? "✓" : String(i + 1).padStart(2, "0")}</span>{step}</li>
            ))}
          </List>}
          <ProcessCopy parts={closing} />
          <div className="brooklyn-actions">{actions}</div>
        </div>
      </div>
    </section>
  );
}
