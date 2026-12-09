import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { site } from "@/lib/site";

export const BUSINESS_ID = `${site.url}/#business`;
export const OPERATOR_ID = `${site.operator.url}/#organization`;

// Renders any schema.org object as a JSON-LD script tag. `<` is escaped so a
// string in the data can never close the script element.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

const telephone = site.phoneHref.replace("tel:", "");

// Site-wide entities, rendered once in the root layout:
//   AC Experts Dubai (HVACBusiness, the customer-facing brand)
//     └─ parentOrganization → Top Tier Technical Services LLC (Organization)
// Page-level schemas (Service, FAQPage, BreadcrumbList) reference BUSINESS_ID.
export function BusinessJsonLd() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          {
            // HVACBusiness is a LocalBusiness subtype; listing both lets checkers
            // that only look for LocalBusiness recognise it.
            "@type": ["LocalBusiness", "HVACBusiness"],
            "@id": BUSINESS_ID,
            name: site.name,
            description: site.description,
            url: site.url,
            logo: `${site.url}/assets/img/logo-ac-experts.png`,
            image: `${site.url}/opengraph-image.jpg`,
            telephone,
            email: site.email,
            address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
            // Open 8 AM to 8 PM, every day.
            openingHoursSpecification: {
              "@type": "OpeningHoursSpecification",
              dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
              opens: "08:00",
              closes: "20:00",
            },
            parentOrganization: { "@id": OPERATOR_ID },
            areaServed: [
              { "@type": "City", name: site.city },
              ...areas.map((a) => ({ "@type": "Place", name: `${a.name}, ${site.city}` })),
            ],
            contactPoint: {
              "@type": "ContactPoint",
              telephone,
              contactType: "customer service",
              areaServed: site.country,
              hoursAvailable: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
                opens: "08:00",
                closes: "20:00",
              },
              availableLanguage: ["English"],
            },
            hasOfferCatalog: {
              "@type": "OfferCatalog",
              name: "AC Services in Dubai",
              itemListElement: services.map((s) => ({
                "@type": "Offer",
                itemOffered: { "@type": "Service", name: s.h1, url: `${site.url}/services/${s.slug}` },
              })),
            },
          },
          {
            "@type": "Organization",
            "@id": OPERATOR_ID,
            name: site.operator.name,
            alternateName: site.operator.brand,
            url: site.operator.url,
            telephone: site.operator.phone.replace(/\s/g, ""),
            sameAs: [site.operator.url, ...site.operator.sameAs],
            address: { "@type": "PostalAddress", addressLocality: site.city, addressCountry: site.country },
            brand: { "@type": "Brand", name: site.name, logo: `${site.url}/assets/img/logo-ac-experts.png` },
          },
          {
            "@type": "WebSite",
            "@id": `${site.url}/#website`,
            url: site.url,
            name: site.name,
            publisher: { "@id": BUSINESS_ID },
            inLanguage: "en-AE",
          },
        ],
      }}
    />
  );
}

export function faqSchema(faqs: { q: string; a: string }[], url: string) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.href === "/" ? "" : item.href}`,
    })),
  };
}
