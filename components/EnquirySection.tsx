import EnquiryForm from "@/components/EnquiryForm";
import { SectionTitle } from "@/components/ui";
import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

const serviceOptions = services.map((s) => s.name);
const areaOptions = areas.map((a) => a.name);

const contactCards = [
  { icon: "fa-phone", label: "Call us", value: site.phone, href: site.phoneHref },
  { icon: "fa-brands fa-whatsapp", label: "WhatsApp", value: "Chat with us on WhatsApp", href: site.whatsapp, external: true },
  { icon: "fa-envelope", label: "Email", value: site.email, href: `mailto:${site.email}` },
  { icon: "fa-location-dot", label: "Coverage area", value: `All areas of ${site.city}, UAE`, href: "/areas" },
  { icon: "fa-file-invoice", label: "Free quotes", value: "Clear, no-obligation pricing" },
];

// Contact block used at the bottom of every page: contact details on one
// side, the enquiry form on the other (stacked on mobile with the form first).
export default function EnquirySection({
  source,
  defaultService,
  defaultArea,
  title = "Get A Free Consultation",
  intro = "Call, WhatsApp or send the form and our team will get back to you quickly with a clear quote.",
  className = "",
}: {
  source: string;
  defaultService?: string;
  defaultArea?: string;
  title?: string;
  intro?: string;
  className?: string;
}) {
  return (
    <section className={`space contact-block ${className}`.trim()} id="enquiry-sec" aria-labelledby="enquiry-title">
      <div className="container">
        <SectionTitle sub="Contact Us" title={title} id="enquiry-title" center className="mb-3" />
        <p className="text-center contact-block_intro">{intro}</p>

        <div className="row g-4 align-items-start">
          <div className="col-lg-5 order-2 order-lg-1">
            <ul className="contact-cards">
              {contactCards.map((c) => {
                const body = (
                  <>
                    <span className="contact-cards_icon">
                      <i className={c.icon.startsWith("fa-brands") ? c.icon : `far ${c.icon}`} aria-hidden="true"></i>
                    </span>
                    <span className="contact-cards_text">
                      <span className="contact-cards_label">{c.label}</span>
                      <span className="contact-cards_value">{c.value}</span>
                    </span>
                  </>
                );
                return (
                  <li key={c.label}>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="contact-cards_item"
                        {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {body}
                      </a>
                    ) : (
                      <div className="contact-cards_item">{body}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="col-lg-7 order-1 order-lg-2">
            <div className="enquiry-card">
              <h3 className="enquiry-card_title">
                Get A <span className="text-theme">Free</span> Quote
              </h3>
              <EnquiryForm
                source={source}
                serviceOptions={serviceOptions}
                areaOptions={areaOptions}
                defaultService={defaultService}
                defaultArea={defaultArea}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
