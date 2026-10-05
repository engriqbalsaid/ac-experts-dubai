import EnquirySection from "@/components/EnquirySection";
import PageBanner from "@/components/PageBanner";
import { SectionTitle } from "@/components/ui";
import { areas } from "@/lib/areas";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Areas We Serve in Dubai | AC Repair Near You",
  description:
    "AC repair and maintenance across Dubai: Palm Jumeirah, Downtown, Dubai Marina, Arabian Ranches, Dubai Hills, Damac Hills, JVC, JLT and The Greens.",
  path: "/areas",
  keywords: ["ac repair near me", "ac service near me", "ac repair around me", "near ac service", "ac technicians dubai"],
});

export default function AreasPage() {
  return (
    <>
      <PageBanner title="Areas We Serve in Dubai" crumbs={[{ name: "Areas", href: "/areas" }]} image="/assets/img/hero/hero_bg_2_3.webp" />

      <section className="space" aria-labelledby="all-areas-title">
        <div className="container">
          <SectionTitle sub="Service Areas" title="AC Repair & Maintenance Near You" id="all-areas-title" center />
          <p className="text-center mt-n2 mb-40 areas-intro">
            Our technicians travel across Dubai every day. Choose your community to see the AC services we provide there.
          </p>
          <div className="row gy-4">
            {areas.map((a) => (
              <div className="col-md-6 col-lg-4" key={a.slug}>
                <div className="area-card">
                  <div className="area-card_icon">
                    <i className="fas fa-location-dot" aria-hidden="true"></i>
                  </div>
                  <h2 className="box-title">
                    <a href={`/areas/${a.slug}`}>AC Services in {a.name}</a>
                  </h2>
                  <p className="area-card_text">{a.intro[0]}</p>
                  <a href={`/areas/${a.slug}`} className="area-card_link">
                    View {a.name} <i className="far fa-arrow-right" aria-hidden="true"></i>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EnquirySection source="/areas" className="bg-smoke" />
    </>
  );
}
