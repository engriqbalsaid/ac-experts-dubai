"use client";

import { useState, type ReactNode } from "react";

// Accordion behaviour for FaqAccordion (replaces Bootstrap's collapse JS).
// One item open at a time; all answers stay in the HTML for search engines.
export default function FaqToggle({ id, items }: { id: string; items: { q: string; a: ReactNode }[] }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="accordion" id={id}>
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div className="accordion-card" key={f.q}>
            <h3 className="accordion-header" id={`${id}-h-${i}`}>
              <button
                className={`accordion-button${isOpen ? "" : " collapsed"}`}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? -1 : i)}
              >
                {f.q}
              </button>
            </h3>
            <div
              id={`${id}-${i}`}
              className={`accordion-collapse collapse${isOpen ? " show" : ""}`}
              role="region"
              aria-labelledby={`${id}-h-${i}`}
            >
              <div className="accordion-body">
                <p className="faq-text">{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
