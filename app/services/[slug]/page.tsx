import type { Metadata } from "next";
import { notFound } from "next/navigation";
import EnquirySection from "@/components/EnquirySection";
import FaqAccordion from "@/components/FaqAccordion";
import JsonLd, { BUSINESS_ID, faqSchema } from "@/components/JsonLd";
import PageBanner from "@/components/PageBanner";
import PartnerNote from "@/components/PartnerNote";
import ServiceCard from "@/components/ServiceCard";
import ServiceExtras from "@/components/ServiceExtras";
import Sidebar from "@/components/Sidebar";
import { SectionTitle } from "@/components/ui";
import { areas } from "@/lib/areas";
import { createLinker } from "@/lib/linker";
import { servicePartnerNotes } from "@/lib/partner";
import { pageMetadata } from "@/lib/seo";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
    keywords: service.keywords,
    image: service.image,
  });
}

// On the main service pages the area links name the service too ("AC repair in JLT"),
// since every area page covers repair, servicing and cleaning in that area.
const areaAnchor: Record<string, string> = {
  "ac-repair-dubai": "AC repair in",
  "ac-maintenance-dubai": "AC service in",
  "ac-cleaning-dubai": "AC cleaning in",
};

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const path = `/services/${service.slug}`;
  const related = service.related.map(getService).filter((s) => s !== undefined);
  // Pages with rich blocks have more body copy, so allow a few more internal links.
  const link = createLinker(path, service.extras ? 10 : undefined);
  const partnerNote = servicePartnerNotes[service.slug];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${site.url}${path}#service`,
              name: service.h1,
              serviceType: service.name,
              description: service.metaDescription,
              url: `${site.url}${path}`,
              image: `${site.url}${service.image.src}`,
              provider: { "@id": BUSINESS_ID },
              areaServed: { "@type": "City", name: site.city },
            },
            ...(service.quickAnswer
              ? [
                  {
                    "@type": "WebPage",
                    "@id": `${site.url}${path}#webpage`,
                    url: `${site.url}${path}`,
                    name: service.metaTitle,
                    about: { "@id": `${site.url}${path}#service` },
                    speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
                  },
                ]
              : []),
            faqSchema(service.faqs, `${site.url}${path}`),
          ],
        }}
      />

      <PageBanner title={service.h1} crumbs={[{ name: "Services", href: "/services" }, { name: service.name, href: path }]} />

      <section className="space detail-sec">
        <div className="container">
          <div className="row gx-xl-5">
            <div className="col-xl-8">
              <div className="page-img">
                <img
                  src={service.image.src}
                  alt={service.image.alt}
                  width={service.image.width}
                  height={service.image.height}
                  fetchPriority="high"
                />
              </div>
              <div className="detail-content">
                {service.intro.map((p, i) => (
                  <p key={i} className={i === 0 ? "lead-text" : undefined}>
                    {link(p)}
                  </p>
                ))}

                {service.quickAnswer && (
                  <div className="quick-answer" data-speakable>
                    <span className="quick-answer_label">
                      <i className="fas fa-circle-check" aria-hidden="true"></i> Quick answer
                    </span>
                    <p>{link(service.quickAnswer)}</p>
                  </div>
                )}

                <h2 className="detail-title">{service.includesTitle}</h2>
                <div className="checklist detail-checklist">
                  <ul>
                    {service.includes.map((item) => (
                      <li key={item}>
                        <i className="fas fa-circle-check" aria-hidden="true"></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {service.sections.map((s) => (
                  <div key={s.heading}>
                    <h2 className="detail-title">{s.heading}</h2>
                    {s.body.map((p, i) => (
                      <p key={i}>{link(p)}</p>
                    ))}
                  </div>
                ))}

                {service.extras && <ServiceExtras blocks={service.extras} link={link} textLink={createLinker(path, 12)} />}

                {partnerNote && <PartnerNote note={partnerNote} />}

                <div className="detail-cta">
                  <p className="detail-cta_text">
                    Need {service.name} in Dubai? Get a free quote today.
                  </p>
                  <div className="detail-cta_buttons">
                    <a href={site.phoneHref} className="themeholy-btn">
                      Call {site.phone}
                    </a>
                    <a href="#enquiry-sec" className="themeholy-btn style4">
                      Request a Quote
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xl-4">
              <Sidebar
                title="Our Services"
                current={path}
                links={services.map((s) => ({ href: `/services/${s.slug}`, label: s.name }))}
              />
              <div className="widget widget_nav_menu">
                <h2 className="widget_title">Areas We Serve</h2>
                <ul className="menu">
                  {areas.map((a) => (
                    <li key={a.slug}>
                      <a href={`/areas/${a.slug}`}>{areaAnchor[service.slug] ? `${areaAnchor[service.slug]} ${a.name}` : a.name}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space bg-smoke faq-sec" aria-labelledby="service-faq-title">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <SectionTitle sub="FAQ" title={`${service.name} FAQs`} id="service-faq-title" center />
              <FaqAccordion faqs={service.faqs} id="serviceFaq" link={link} />
            </div>
          </div>
        </div>
      </section>

      <section className="space related-sec" aria-labelledby="related-title">
        <div className="container">
          <SectionTitle sub="Related Services" title="You May Also Need" id="related-title" center />
          <div className="row gy-4 justify-content-center">
            {related.map((s, i) => (
              <div className="col-md-6 col-lg-4" key={s.slug}>
                <ServiceCard service={s} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection source={path} defaultService={service.name} title={`Book ${service.name} in Dubai`} className="bg-smoke" />
    </>
  );
}
