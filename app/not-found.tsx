import PageBanner from "@/components/PageBanner";

export const metadata = { title: "Page Not Found", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <PageBanner title="Page Not Found" crumbs={[{ name: "404", href: "/404" }]} />
      <section className="space text-center">
        <div className="container">
          <p className="lead-text mb-30">Sorry, we couldn&apos;t find that page. It may have moved.</p>
          <div className="d-flex gap-3 justify-content-center flex-wrap">
            <a href="/" className="themeholy-btn">
              Back to Home
            </a>
            <a href="/services" className="themeholy-btn style4">
              View Our Services
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
