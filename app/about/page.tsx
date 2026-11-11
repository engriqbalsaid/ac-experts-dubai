import EnquirySection from "@/components/EnquirySection";
import PageBanner from "@/components/PageBanner";
import { partnerUrl } from "@/lib/partner";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About AC Experts Dubai | AC Repair & Maintenance Company",
  description: `${site.name} is an AC repair, maintenance and installation company serving homes and businesses across Dubai, ${site.hours}. Operated by ${site.operator.name}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Us" crumbs={[{ name: "About Us", href: "/about" }]} />

      <section className="space detail-sec">
        <div className="container">
          <div className="detail-content">
            <h2 className="detail-title">Trusted AC Repair & Installation Company in Dubai</h2>
            <p className="lead-text">
              We are a professional air conditioning repair and maintenance company serving residential and commercial
              customers across Dubai. Our experienced air conditioning technicians have the knowledge and tools to handle
              every AC brand and system type, from a single split unit to complete HVAC systems.
            </p>
            <p>
              {site.name} is operated by{" "}
              <a href={partnerUrl()} target="_blank" rel="noopener" className="inline-link">
                {site.operator.name}
              </a>
              , which also provides electrical, plumbing and complete property maintenance across Dubai.
            </p>

            <h2 className="detail-title">What We Do</h2>
            <div className="checklist detail-checklist">
              <ul>
                {services.map((s) => (
                  <li key={s.slug}>
                    <i className="fas fa-circle-check" aria-hidden="true"></i>
                    <a href={`/services/${s.slug}`}>{s.h1}</a>
                  </li>
                ))}
              </ul>
            </div>

            <h2 className="detail-title">Where We Work</h2>
            <p>
              We cover homes, offices and shops across {site.city}, including{" "}
              {areas.map((a, i) => (
                <span key={a.slug}>
                  <a href={`/areas/${a.slug}`}>{a.name}</a>
                  {i < areas.length - 2 ? ", " : i === areas.length - 2 ? " and " : ""}
                </span>
              ))}
              .
            </p>

            <h2 className="detail-title">Contact</h2>
            <p>
              We are available {site.hours}. Call <a href={site.phoneHref}>{site.phone}</a>, message us on{" "}
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              , email <a href={`mailto:${site.email}`}>{site.email}</a> or send the form below for a free quote.
            </p>
          </div>
        </div>
      </section>

      <EnquirySection source="/about" title="Request a Free Quote" />
    </>
  );
}
