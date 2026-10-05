import { areas } from "@/lib/areas";
import { services } from "@/lib/services";
import { nav, site } from "@/lib/site";
import { ContactInfo } from "@/components/ui";

const submenus = {
  services: [...services.map((s) => ({ href: `/services/${s.slug}`, label: s.name })), { href: "/services", label: "All Services" }],
  areas: [...areas.map((a) => ({ href: `/areas/${a.slug}`, label: a.name })), { href: "/areas", label: "All Areas" }],
};

// Shared by the desktop menu and the mobile menu. The theme's main.js turns
// nested <ul>s into expandable sub-menus on mobile automatically.
function MenuItems({ desktop }: { desktop: boolean }) {
  return (
    <>
      {nav.map((item) =>
        item.children ? (
          <li key={item.href} className={desktop ? "menu-item-has-children" : undefined}>
            <a href={item.href}>{item.label}</a>
            <ul className="sub-menu">
              {submenus[item.children].map((child) => (
                <li key={child.href}>
                  <a href={child.href}>{child.label}</a>
                </li>
              ))}
            </ul>
          </li>
        ) : (
          <li key={item.href}>
            <a href={item.href}>{item.label}</a>
          </li>
        ),
      )}
    </>
  );
}

export default function SiteHeader() {
  return (
    <>
      {/* Mobile Menu */}
      <div className="themeholy-menu-wrapper">
        <div className="themeholy-menu-area text-center">
          <button className="themeholy-menu-toggle" aria-label="Close menu">
            <i className="fal fa-times"></i>
          </button>
          <div className="mobile-logo">
            <a href="/">
              <img src="/assets/img/logo-ac-experts.svg" alt={`${site.shortName} logo`} width={421} height={100} className="brand-logo" />
            </a>
          </div>
          <div className="themeholy-mobile-menu">
            <ul>
              <MenuItems desktop={false} />
            </ul>
          </div>
        </div>
      </div>

      <header className="themeholy-header header-layout1 header-layout2 header-layout3">
        <div className="position-relative">
          <div className="container themeholy-container">
            <div className="row align-items-center justify-content-between">
              <div className="col-auto">
                <div className="header-logo">
                  <a href="/">
                    <img src="/assets/img/logo-ac-experts.svg" alt={`${site.shortName} logo`} width={421} height={100} className="brand-logo" />
                  </a>
                </div>
              </div>
              <div className="col">
                <div className="menu-top">
                  <div className="row gx-0 justify-content-between align-items-center">
                    <div className="col-auto d-none d-lg-block">
                      <ContactInfo icon="fa-phone" label="Call Us Any Time:" href={site.phoneHref} value={site.phone} />
                    </div>
                    <div className="col-auto d-none d-lg-block">
                      <ContactInfo icon="fa-messages" label="Email Us:" href={`mailto:${site.email}`} value={site.email} />
                    </div>
                    <div className="col-auto d-none d-lg-block">
                      <ContactInfo icon="fa-location-dot" label="Service Location:" href="/areas" value={site.city} />
                    </div>
                    <div className="col-auto d-none d-xxl-block">
                      <a href={site.whatsapp} className="themeholy-btn style4">
                        Get a Quote
                      </a>
                    </div>
                    <div className="col-auto d-lg-none d-block ms-auto">
                      <button type="button" className="themeholy-menu-toggle d-block d-lg-none" aria-label="Open menu">
                        <i className="far fa-bars"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="logo-bg"></div>
        </div>
        <div className="sticky-wrapper">
          <div className="menu-area">
            <div className="container themeholy-container">
              <div className="row align-items-center justify-content-between">
                <div className="col-auto">
                  <nav className="main-menu d-none d-lg-inline-block" aria-label="Main">
                    <ul>
                      <MenuItems desktop />
                    </ul>
                  </nav>
                </div>
                <div className="col-auto d-none d-lg-block">
                  <div className="header-button"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
