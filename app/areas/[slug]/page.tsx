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
import { areas, getArea, getAreaPhoto } from "@/lib/areas";
import { createLinker } from "@/lib/linker";
import { areaPartnerNotes } from "@/lib/partner";
import { pageMetadata } from "@/lib/seo";
import { getService, services } from "@/lib/services";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps<"/areas/[slug]">): Promise<Metadata> {
  const area = getArea((await params).slug);
  if (!area) return {};
  return pageMetadata({
    title: area.metaTitle,
    description: area.metaDescription,
    path: `/areas/${area.slug}`,
    keywords: area.keywords,
    image: getAreaPhoto(area)?.image,
  });
}

export default async function AreaPage({ params }: PageProps<"/areas/[slug]">) {
  const area = getArea((await params).slug);
  if (!area) notFound();

  const path = `/areas/${area.slug}`;
  const popular = area.popular.map(getService).filter((s) => s !== undefined);
  const link = createLinker(path, area.extras ? 10 : undefined);
  const partnerNote = areaPartnerNotes[area.slug];
  const photo = getAreaPhoto(area);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": `${site.url}${path}#service`,
              name: area.h1,
              serviceType: "Air conditioning repair and maintenance",
              description: area.metaDescription,
              url: `${site.url}${path}`,
              provider: { "@id": BUSINESS_ID },
              areaServed: {
                "@type": "Place",
                name: `${area.name}, ${site.city}`,
                containedInPlace: { "@type": "City", name: site.city },
              },
            },
            faqSchema(area.faqs, `${site.url}${path}`),
          ],
        }}
      />

      <PageBanner title={area.h1} crumbs={[{ name: "Areas", href: "/areas" }, { name: area.name, href: path }]} image="/assets/img/hero/hero_bg_2_3.webp" />

      <section className="space detail-sec">
        <div className="container">
          <div className="row gx-xl-5">
            <div className="col-xl-8">
              {photo && (
                <div className="page-img">
                  <img
                    src={photo.image.src}
                    alt={photo.image.alt}
                    width={photo.image.width}
                    height={photo.image.height}
                  />
                </div>
              )}
              <div className="detail-content">
                {area.intro.map((p, i) => (
                  <p key={i} className={i === 0 ? "lead-text" : undefined}>
                    {link(p)}
                  </p>
                ))}

                <h2 className="detail-title">{area.localHeading}</h2>
                {area.local.map((p, i) => (
                  <p key={i}>{link(p)}</p>
                ))}

                {area.extras && <ServiceExtras blocks={area.extras} link={link} />}

                <h2 className="detail-title">AC services available in {area.name}</h2>
                <div className="checklist detail-checklist">
                  <ul>
                    {services.map((s) => (
                      <li key={s.slug}>
                        <i className="fas fa-circle-check" aria-hidden="true"></i>
                        <a href={`/services/${s.slug}`}>{s.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>

                {partnerNote && <PartnerNote note={partnerNote} />}

                <div className="detail-cta">
                  <p className="detail-cta_text">Need an AC technician in {area.name}? Get a free quote today.</p>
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
                title="Areas We Serve"
                current={path}
                links={areas.map((a) => ({ href: `/areas/${a.slug}`, label: a.name }))}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="space bg-smoke related-sec" aria-labelledby="popular-title">
        <div className="container">
          <SectionTitle sub={area.name} title={`Popular AC Services in ${area.name}`} id="popular-title" center />
          <div className="row gy-4">
            {popular.map((s, i) => (
              <div className="col-md-6 col-xl-3" key={s.slug}>
                <ServiceCard service={s} index={i} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="space faq-sec" aria-labelledby="area-faq-title">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <SectionTitle sub="FAQ" title={`AC Services in ${area.name}: FAQs`} id="area-faq-title" center />
              <FaqAccordion faqs={area.faqs} id="areaFaq" link={link} />
            </div>
          </div>
        </div>
      </section>

      <EnquirySection source={path} defaultArea={area.name} title={`Book an AC Technician in ${area.name}`} className="bg-smoke" />
    </>
  );
}
