import EnquirySection from "@/components/EnquirySection";
import PageBanner from "@/components/PageBanner";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact AC Experts Dubai | Book an AC Technician",
  description: `Contact ${site.name} for AC repair, maintenance and installation in Dubai. Call ${site.phone}, WhatsApp us or send an enquiry for a free quote.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" crumbs={[{ name: "Contact", href: "/contact" }]} />

      <EnquirySection source="/contact" title="Request a Free Quote" />
    </>
  );
}
