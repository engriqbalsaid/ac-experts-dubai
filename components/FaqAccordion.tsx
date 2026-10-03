import type { Linker } from "@/lib/linker";
import type { Faq } from "@/lib/services";

// Bootstrap collapse accordion styled by the theme's .accordion-card.
// Answers stay in the HTML (just collapsed), so search engines can read them.
export default function FaqAccordion({ faqs, id = "faqAccordion", link }: { faqs: Faq[]; id?: string; link?: Linker }) {
  return (
    <div className="accordion" id={id}>
      {faqs.map((f, i) => (
        <div className="accordion-card" key={f.q}>
          <h3 className="accordion-header" id={`${id}-h-${i}`}>
            <button
              className={`accordion-button${i === 0 ? "" : " collapsed"}`}
              type="button"
              data-bs-toggle="collapse"
              data-bs-target={`#${id}-${i}`}
              aria-expanded={i === 0}
              aria-controls={`${id}-${i}`}
            >
              {f.q}
            </button>
          </h3>
          <div
            id={`${id}-${i}`}
            className={`accordion-collapse collapse${i === 0 ? " show" : ""}`}
            aria-labelledby={`${id}-h-${i}`}
            data-bs-parent={`#${id}`}
          >
            <div className="accordion-body">
              <p className="faq-text">{link ? link(f.a) : f.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
