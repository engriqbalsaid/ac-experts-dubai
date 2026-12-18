import { areas } from "@/lib/areas";
import { imgSize } from "@/lib/image-sizes";
import { services } from "@/lib/services";
import { partnerUrl } from "@/lib/partner";
import { nav, site } from "@/lib/site";

// Footer links double as internal links to every service and area page.
export default function SiteFooter() {
  return (
    <>
      <footer className="footer-wrapper footer-layout1">
        <div className="widget-area">
          <div className="container">
            <div className="row justify-content-between">
              <div className="col-md-6 col-xl-3">
                <div className="footer-widget">
                  <div className="footer-logo">
                    <img src="/assets/img/logo-ac-experts-white.svg" alt={`${site.name} logo`} width={421} height={100} loading="lazy" className="brand-logo" />
                  </div>
                  {/* The operator is named and linked once here (repeated footer
                      links to the same site add nothing for SEO). */}
                  <p className="footer-text">
                    {site.name} provides AC repair, maintenance, installation and cleaning for homes and businesses across {site.city}. It is a
                    specialist brand operated by{" "}
                    <a href={partnerUrl()} target="_blank" rel="noopener" className="footer-operator">
                      {site.operator.name}
                    </a>
                    , which also handles electrical, plumbing and full property maintenance.
                  </p>
                  <address className="themeholy-widget-contact mb-0" style={{ fontStyle: "normal" }}>
                    <div className="info-box">
                      <div className="info-box_icon">
                        <i className="fas fa-phone" aria-hidden="true"></i>
                      </div>
                      <a href={site.phoneHref} className="info-box_link">
                        {site.phone}
                      </a>
                    </div>
                    <div className="info-box">
                      <div className="info-box_icon">
                        <i className="fas fa-envelope" aria-hidden="true"></i>
                      </div>
                      <a href={`mailto:${site.email}`} className="info-box_link">
                        {site.email}
                      </a>
                    </div>
                    <div className="info-box">
                      <div className="info-box_icon">
                        <i className="fas fa-location-dot" aria-hidden="true"></i>
                      </div>
                      <span className="info-box_text">{site.city}, United Arab Emirates</span>
                    </div>
                  </address>
                </div>
              </div>
              <div className="col-md-6 col-xl-2">
                <div className="footer-widget widget_nav_menu">
                  <h3 className="widget_title">Quick Links</h3>
                  <ul className="menu">
                    {nav.map((m) => (
                      <li key={m.href}>
                        <a href={m.href}>{m.label}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-md-6 col-xl-4">
                <div className="footer-widget widget_nav_menu footer-two-col">
                  <h3 className="widget_title">Our Services</h3>
                  <ul className="menu">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <a href={`/services/${s.slug}`}>{s.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="col-md-6 col-xl-3">
                <div className="footer-widget widget_nav_menu footer-two-col">
                  <h3 className="widget_title">Areas We Serve</h3>
                  <ul className="menu">
                    {areas.map((a) => (
                      <li key={a.slug}>
                        <a href={`/areas/${a.slug}`}>{a.name}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="copyright-wrap">
          <div className="container">
            <p className="copyright-text">
              Copyright <i className="fal fa-copyright"></i> {new Date().getFullYear()} {site.name}. All Rights Reserved.
              {" · "}
              <a href="/about">About Us</a>
              {" · "}
              <a href="/terms">Terms &amp; Conditions</a>
              {" · "}
              <a href="/privacy-policy">Privacy Policy</a>
            </p>
          </div>
        </div>
        <div className="shape-mockup" data-top="0%" data-left="0%" style={{ top: "0%", left: "0%" }}>
          <img src="/assets/img/shape/footer_shape_1.png" {...imgSize("/assets/img/shape/footer_shape_1.png")} alt="Decorative footer graphic" loading="lazy" />
        </div>
        <div className="shape-mockup" data-bottom="0%" data-right="0%" style={{ bottom: "0%", right: "0%" }}>
          <img src="/assets/img/shape/footer_shape_2.png" {...imgSize("/assets/img/shape/footer_shape_2.png")} alt="Decorative footer graphic" loading="lazy" />
        </div>
      </footer>

      <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="whatsapp-button" aria-label="Chat with us on WhatsApp">
        <img src="/assets/img/icon/whatsapp-100.webp" alt="WhatsApp" width={50} height={50} />
      </a>

      <a href={site.phoneHref} className="call-button" aria-label={`Call us on ${site.phone}`}>
        <svg xmlns="http://www.w3.org/2000/svg" height="24" width="24" fill="white" aria-hidden="true">
          <path d="M6.62 10.79a15.054 15.054 0 006.59 6.59l2.2-2.2a1.003 1.003 0 011.01-.24 11.36 11.36 0 003.55.57 1 1 0 011 1v3.58a1 1 0 01-1 1A17.92 17.92 0 013 5a1 1 0 011-1h3.6a1 1 0 011 1c0 1.2.2 2.38.57 3.55a1 1 0 01-.25 1.01l-2.3 2.23z" />
        </svg>
      </a>

      <div className="scroll-top" style={{ display: "none" }}>
        <svg className="progress-circle svg-content" width="100%" height="100%" viewBox="-1 -1 102 102">
          <path
            d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98"
            style={{ transition: "stroke-dashoffset 10ms linear 0s", strokeDasharray: "307.919, 307.919", strokeDashoffset: 307.919 }}
          ></path>
        </svg>
      </div>
    </>
  );
}
