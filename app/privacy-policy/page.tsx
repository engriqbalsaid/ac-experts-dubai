import PageBanner from "@/components/PageBanner";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = {
  ...pageMetadata({
    title: "Privacy Policy | AC Experts Dubai",
    description: `Privacy policy for ${site.name}, operated by ${site.operator.name}.`,
    path: "/privacy-policy",
  }),
  robots: { index: false, follow: true },
};

const sections = [
  {
    heading: "Information We Collect",
    text: "When you send an enquiry through a form on this website, we collect what you enter: your name, phone number, and, if you give them, your email address, the service you need, your area and a message. We also record the page you sent the form from.",
  },
  {
    heading: "How We Use Your Information",
    text: "We use your details to reply to your enquiry, give you a quotation, arrange and carry out the work you ask for, and keep in touch about it.",
  },
  {
    heading: "Where Your Information Is Kept",
    text: `Enquiries are stored in a database and sent to our team by email. They are handled by ${site.operator.name}, the company that operates ${site.name}, and by the service providers that host this website, store the database and deliver email for us.`,
  },
  {
    heading: "Sharing of Information",
    text: "We do not sell your personal information. We share it only with the technicians and staff who need it to carry out your request, and with the service providers described above.",
  },
  {
    heading: "Cookies and Analytics",
    text: "We use Google Tag Manager, Google Analytics and Google Ads tags to count visits and measure our advertising. They set cookies and collect information such as the pages you view, your device and browser, and your approximate location. When you first visit, a banner lets you accept or decline these cookies. Your choice is stored on your device, and if you decline, the tags stop using cookies for advertising and analytics. You can also clear cookies in your browser settings at any time.",
  },
  {
    heading: "Calls and WhatsApp",
    text: "The call and WhatsApp buttons open your phone or the WhatsApp app. Anything you send us there is also covered by the privacy policy of the app you use.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageBanner title="Privacy Policy" crumbs={[{ name: "Privacy Policy", href: "/privacy-policy" }]} />

      <section className="space detail-sec">
        <div className="container">
          <div className="detail-content">
            <p>
              {site.name} is operated by {site.operator.name}. This policy explains what information we collect through
              this website and how we use it.
            </p>
            {sections.map((s) => (
              <div key={s.heading}>
                <h2 className="detail-title">{s.heading}</h2>
                <p>{s.text}</p>
              </div>
            ))}
            <h2 className="detail-title">Contact</h2>
            <p>
              Questions about this policy, or requests to see or delete the information you sent us, can be sent to{" "}
              <a href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
