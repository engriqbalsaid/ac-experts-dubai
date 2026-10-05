import FaqToggle from "@/components/FaqToggle";
import type { Linker } from "@/lib/linker";
import type { Faq } from "@/lib/services";

// FAQ list styled by the theme's .accordion-card. Answers are rendered on the
// server (with contextual links) and stay in the HTML even when collapsed.
export default function FaqAccordion({ faqs, id = "faqAccordion", link }: { faqs: Faq[]; id?: string; link?: Linker }) {
  return <FaqToggle id={id} items={faqs.map((f) => ({ q: f.q, a: link ? link(f.a) : f.a }))} />;
}
