import EnquirySection from "@/components/EnquirySection";
import JsonLd from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import ServiceCard from "@/components/ServiceCard";
import { SectionTitle } from "@/components/ui";
import { partnerServices, partnerUrl } from "@/lib/partner";
import { pageMetadata } from "@/lib/seo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "AC Services in Dubai | Repair, Maintenance & Installation",
  description:
    "All our AC services in Dubai: AC repair, maintenance, installation, cleaning, gas filling, HVAC and maintenance contracts. Trusted local AC company.",
  path: "/services",
  keywords: ["ac services in dubai", "ac service company", "ac repair services in dubai", "air conditioner service", "ac maintenance company"],
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "AC Services in Dubai",
          itemListElement: services.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: s.h1,
            url: `${site.url}/services/${s.slug}`,
          })),
        }}
      />
      <PageBanner title="AC Services in Dubai" crumbs={[{ name: "Services", href: "/services" }]} />

      <section className="space" aria-labelledby="all-services-title">
        <div className="container">
          <SectionTitle sub="What We Do" title="Complete Air Conditioning Services" id="all-services-title" center />
          <p className="text-center mt-n2 mb-40 areas-intro">
            From emergency AC repair to annual maintenance contracts, our trained technicians handle every air conditioning need for homes and businesses across Dubai.
          </p>
          <div className="row gy-4">
            {services.map((s, i) => (
              <div className="col-md-6 col-lg-4" key={s.slug}>
                <ServiceCard service={s} index={i} headingLevel="h2" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space-bottom partner-sec" aria-labelledby="partner-title">
        <div className="container">
          <div className="partner-box">
            <div className="partner-box_head">
              <h2 className="partner-box_title" id="partner-title">
                Need more than AC work?
              </h2>
              <p>
                We&apos;re part of{" "}
                <a href={partnerUrl()} target="_blank" rel="noopener" className="inline-link">
                  Top Tier Technical Services
                </a>
                , which handles the rest of your property maintenance in Dubai.
              </p>
            </div>
            <ul className="partner-box_list">
              {partnerServices.map((p) => (
                <li key={p.path}>
                  <a href={partnerUrl(p.path)} target="_blank" rel="noopener">
                    <i className={`far ${p.icon}`} aria-hidden="true"></i>
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <EnquirySection source="/services" className="bg-smoke" />
    </>
  );
}
