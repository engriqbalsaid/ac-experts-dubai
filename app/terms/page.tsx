import PageBanner from "@/components/PageBanner";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: "Terms & Conditions | AC Experts Dubai",
    description: `Terms and conditions for ${site.name}, operated by ${site.operator.name}.`,
    path: "/terms",
  }),
  robots: { index: false, follow: true },
};

const sections = [
  {
    heading: "Quotations",
    text: `Quotations provided by ${site.operator.name} for ${site.name} are based on the information and access provided at the time of enquiry. Final pricing may be confirmed following an on-site inspection where required.`,
  },
  {
    heading: "Scheduling",
    text: "Appointments are scheduled by mutual agreement. We ask that access to the property is arranged for the confirmed date and time.",
  },
  {
    heading: "Materials & Parts",
    text: "Unless otherwise agreed, materials and replacement parts required for a job are quoted separately and confirmed with you before purchase.",
  },
  {
    heading: "Governing Law",
    text: "These terms are governed by the laws of the United Arab Emirates and the Emirate of Dubai.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageBanner title="Terms & Conditions" crumbs={[{ name: "Terms & Conditions", href: "/terms" }]} />

      <section className="space detail-sec">
        <div className="container">
          <div className="detail-content">
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="detail-title">{s.heading}</h2>
                <p>{s.text}</p>
              </div>
            ))}
            <h2 className="detail-title">Contact</h2>
            <p>
              Questions about these terms can be sent to <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
