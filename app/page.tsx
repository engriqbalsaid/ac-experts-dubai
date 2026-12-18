import type { CSSProperties } from "react";
import { imgSize } from "@/lib/image-sizes";
import EnquirySection from "@/components/EnquirySection";
import FaqAccordion from "@/components/FaqAccordion";
import HeroSlider from "@/components/HeroSlider";
import JsonLd, { faqSchema } from "@/components/JsonLd";
import { SectionTitle } from "@/components/ui";
import { areas } from "@/lib/areas";
import { createLinker } from "@/lib/linker";
import { partnerUrl } from "@/lib/partner";
import { pageMetadata } from "@/lib/seo";
import { faqs, homeServices, site } from "@/lib/site";

export const metadata = pageMetadata({
  title: site.title,
  description: site.description,
  path: "/",
});

const WHATSAPP = site.whatsapp;

// Background images are rendered on the server (instead of waiting for
// main.js to apply `data-bg-src`) so they show up immediately, which helps LCP.
const bg = (src: string): CSSProperties => ({ backgroundImage: `url(${src})` });

const heroSlides = [
  {
    bg: "/assets/img/hero/hero_bg_2_1.webp",
    bgAlt: "AC technician in a hard hat and mask beside a split air conditioner in Dubai",
    sub: "AC Experts Dubai",
    title: "AC Repair & Maintenance in ",
    accent: "Dubai",
    text: "Professional AC repair, maintenance, installation and cleaning for homes, villas, apartments and businesses across Dubai.",
    cta: "Book A Technician",
  },
  {
    bg: "/assets/img/hero/hero_bg_2_2.webp",
    bgAlt: "AC technician servicing a ceiling cassette air conditioner",
    sub: "AC Maintenance",
    title: "AC Maintenance That Prevents ",
    accent: "Breakdowns",
    text: "Filter, coil and drain cleaning, gas checks and full system tune-ups to keep your AC efficient through Dubai's long summer.",
    cta: "Book A Service",
  },
  {
    bg: "/assets/img/hero/hero_bg_2_3.webp",
    bgAlt: "AC technician repairing a wall-mounted split AC unit with a screwdriver",
    sub: "AC Installation",
    title: "AC Installation Done ",
    accent: "Properly",
    text: "Split, ducted and window AC installation with correct sizing, neat piping and leak testing before we leave.",
    cta: "Get A Quote",
  },
];

const features = [
  {
    icon: "feature_card_1.svg",
    title: "Clear Diagnosis First",
    text: "Our technician checks the AC system, identifies the fault and explains the repair and the price before any work begins.",
  },
  {
    icon: "feature_card_2.svg",
    title: "Trained AC Technicians",
    text: "Experienced with split, ducted, cassette and central AC systems from all major brands, in homes and commercial properties.",
  },
  {
    icon: "feature_card_3.svg",
    title: "Open Every Day",
    text: "Call or WhatsApp between 8 AM and 8 PM, seven days a week, for AC breakdowns across Dubai.",
  },
];

const projects = [
  { n: 1, sub: "Cleaning", title: "AC Dust Cleaning", text: "Deep cleaning of filters, coils and vents for fresher, healthier air." },
  { n: 2, sub: "Installation", title: "AC Installation", text: "Neat, efficient installation of new split and ducted AC units." },
  { n: 3, sub: "Maintenance", title: "AC Inspection & Diagnosis", text: "Full system inspection to catch problems before they become costly." },
  { n: 4, sub: "Repair", title: "AC Repair", text: "Fast diagnosis and repair to get your cooling back on track." },
];

export default function Home() {
  const link = createLinker("/", 8);

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", ...faqSchema(faqs, `${site.url}/`) }} />

      {/* Hero Area */}
      <div className="themeholy-hero-wrapper hero-2" id="hero">
        <HeroSlider
          slides={heroSlides.map((s, i) => {
            // Only the first slide carries the page's single <h1>.
            const Heading = i === 0 ? "h1" : "h2";
            const first = i === 0;
            // Text slides in when a slide becomes active (CSS: .hero-fade .animate).
            const ani = (delay: string) => ({ className: "hero-anim", style: { animationDelay: delay } });
            return (
              <>
                <div className="themeholy-hero-bg">
                  {/* Phones only see the centre of the photo: serve a crop there. */}
                  <picture>
                    <source media="(max-width: 767px)" srcSet={s.bg.replace(".webp", "-mobile.webp")} />
                    <img
                      className="hero-bg-img"
                      src={s.bg}
                      alt={s.bgAlt}
                      width={1600}
                      height={708}
                      {...(first ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                    />
                  </picture>
                  <picture>
                    <source media="(max-width: 767px)" srcSet="/assets/img/hero/hero_overlay_2-mobile.webp" />
                    <img
                      className="hero-overlay-img"
                      src="/assets/img/hero/hero_overlay_2.webp"
                      alt="AC Experts Dubai banner background"
                      width={1600}
                      height={708}
                      {...(first ? {} : { loading: "lazy" as const })}
                    />
                  </picture>
                </div>
                <div className="container">
                  <div className="hero-style1 hero-style2">
                    <span className={`sub-title ${ani("0.1s").className}`} style={ani("0.1s").style}>
                      {s.sub}
                    </span>
                    <Heading className={`hero-title ${ani("0.3s").className}`} style={ani("0.3s").style}>
                      {s.title}
                      <span>{s.accent}</span>
                    </Heading>
                    <p className={`hero-text ${ani("0.5s").className}`} style={ani("0.5s").style}>
                      {s.text}
                    </p>
                    <div className={`btn-group ${ani("0.7s").className}`} style={ani("0.7s").style}>
                      <a href={WHATSAPP} className="themeholy-btn">
                        {s.cta}
                      </a>
                    </div>
                  </div>
                </div>
              </>
            );
          })}
        />
      </div>

      {/* Emergency callout */}
      <aside className="emergency-callout" aria-label="Emergency AC repair">
        <div className="container">
          <p>
            <strong>AC broken down?</strong> Our{" "}
            <a href="/services/emergency-ac-repair-dubai">emergency AC repair team in {site.city}</a> is available{" "}
            {site.hours}. Call <a href={site.phoneHref}>{site.phone}</a>.
          </p>
        </div>
      </aside>

      {/* Feature Area */}
      <section className="space" aria-labelledby="features-title">
        <div className="shape-mockup spin" data-top="18px" data-left="21px" style={{ top: "18px", left: "21px" }}>
          <img src="/assets/img/shape/fan_1.png" {...imgSize("/assets/img/shape/fan_1.png")} alt="AC fan graphic" loading="lazy" />
        </div>
        <div className="shape-mockup" data-top="0" data-left="0" style={{ top: "0", left: "0" }}>
          <img src="/assets/img/shape/fan_circle.png" {...imgSize("/assets/img/shape/fan_circle.png")} alt="Circular AC fan graphic" loading="lazy" />
        </div>
        <div className="shape-mockup moving" data-bottom="0" data-right="0" style={{ bottom: "0", right: "0" }}>
          <img src="/assets/img/shape/man_shape_3.png" {...imgSize("/assets/img/shape/man_shape_3.png")} alt="Illustration of an AC technician holding a large wrench" loading="lazy" />
        </div>
        <div className="container">
          <SectionTitle sub={site.name} title={`Specialist AC Services Operated by ${site.operator.name}`} id="features-title" center className="mb-3" />
          <p className="text-center brand-intro">
            We provide AC repair, maintenance, installation, cleaning and HVAC services for homes and businesses across {site.city}.
          </p>
          <div className="row g-4">
            {features.map((f) => (
              <div className="col-lg-4 d-flex" key={f.icon}>
                <div className="feature-card">
                  <div className="feature-card_icon">
                    <img src={`/assets/img/icon/${f.icon}`} {...imgSize(`/assets/img/icon/${f.icon}`)} alt={`${f.title} icon`} loading="lazy" />
                  </div>
                  <h3 className="box-title">{f.title}</h3>
                  <p className="feature-card_text">{link(f.text)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Area */}
      <section className="overflow-hidden bg-smoke space" id="about-sec" aria-labelledby="about-title">
        <div className="shape-mockup jump-reverse" data-bottom="0" data-right="0" style={{ bottom: "0", right: "0" }}>
          <img src="/assets/img/shape/line_shape_5-v2.png" {...imgSize("/assets/img/shape/line_shape_5-v2.png")} alt="Decorative line graphic" loading="lazy" />
        </div>
        <div className="container">
          <div className="row">
            <div className="col-xl-6 mb-30 mb-xl-0">
              <div className="img-box3">
                <div className="img1">
                  <img
                    src="/assets/img/normal/about_2_1.webp"
                    srcSet="/assets/img/normal/about_2_1-480.webp 480w, /assets/img/normal/about_2_1-640.webp 640w, /assets/img/normal/about_2_1.webp 737w"
                    sizes="(max-width: 767px) 92vw, 737px"
                    alt="AC technician repairing an outdoor air conditioner unit in Dubai"
                    width={737}
                    height={543}
                    loading="lazy"
                  />
                </div>
                <div className="img2">
                  <img src="/assets/img/normal/about_2_2.webp" alt="Technician checking an AC control panel" width={223} height={203} loading="lazy" />
                </div>
                <div className="choose-box">
                  <div className="choose-box_number">7 Days</div>
                  <span className="choose-box_text">
                    AC Support <br /> Across Dubai
                  </span>
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <SectionTitle sub="About Us" title="Trusted AC Repair & Installation Company in Dubai" id="about-title" className="mb-30" />
              <p className="mt-n2 mb-30">
                {link(
                  "We are a professional air conditioning repair and maintenance company serving residential and commercial customers across Dubai. Our experienced air conditioning technicians have the knowledge and tools to handle every AC brand and system type, from a single split unit to complete HVAC systems.",
                )}
              </p>
              <p className="mb-30">
                {site.name} is operated by{" "}
                <a href={partnerUrl()} target="_blank" rel="noopener" className="inline-link">
                  {site.operator.name}
                </a>
                , which also provides electrical, plumbing and complete property maintenance across Dubai.
              </p>
              <div className="about-feature-wrap">
                <div className="about-feature">
                  <div className="about-feature_icon">
                    <img src="/assets/img/icon/about_feature_1.svg" {...imgSize("/assets/img/icon/about_feature_1.svg")} alt="Quality workmanship icon" loading="lazy" />
                  </div>
                  <div className="media-body">
                    <h3 className="about-feature_title">Quality Workmanship</h3>
                    <p className="about-feature_text">Every job is tested before we leave, and we explain exactly what was done.</p>
                  </div>
                </div>
                <div className="about-feature">
                  <div className="about-feature_icon">
                    <img src="/assets/img/icon/about_feature_2.svg" {...imgSize("/assets/img/icon/about_feature_2.svg")} alt="Customer satisfaction icon" loading="lazy" />
                  </div>
                  <div className="media-body">
                    <h3 className="about-feature_title">Customer Satisfaction</h3>
                    <p className="about-feature_text">Committed to complete customer satisfaction with every service.</p>
                  </div>
                </div>
              </div>
              <div className="btn-group">
                <a href="/services" className="themeholy-btn">
                  Explore Our Services
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="overflow-hidden space" id="service-sec" aria-labelledby="services-title">
        <div className="shape-mockup" data-top="10%" data-left="7%" style={{ top: "10%", left: "7%" }}>
          <img src="/assets/img/shape/home_fan.svg" {...imgSize("/assets/img/shape/home_fan.svg")} alt="Home AC fan graphic" loading="lazy" />
        </div>
        <div className="shape-mockup spin" data-bottom="6%" data-right="3%" style={{ bottom: "6%", right: "3%" }}>
          <img src="/assets/img/shape/shape_icon_1.svg" {...imgSize("/assets/img/shape/shape_icon_1.svg")} alt="Decorative AC icon graphic" loading="lazy" />
        </div>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-3 col-md-8 text-center text-xl-start">
              <SectionTitle sub="Our Services" title="Our AC Services in Dubai" id="services-title" className="mb-30" />
              <p className="mt-n2 mb-30">
                Excellent customer service, transparent pricing and fast, reliable work, so your home or business stays cool.
              </p>
              <div className="icon-box has-right-line">
                <button data-slick-prev="#serviceSlide2" className="slick-arrow default" aria-label="Previous service">
                  <i className="far fa-arrow-left"></i>
                </button>
                <button data-slick-next="#serviceSlide2" className="slick-arrow default" aria-label="Next service">
                  <i className="far fa-arrow-right"></i>
                </button>
              </div>
            </div>
            <div className="col-xl-9 mt-40 mt-xl-0">
              <div className="service-box-slide">
                <div
                  className="row slider-shadow themeholy-carousel"
                  id="serviceSlide2"
                  data-slide-show="3"
                  data-lg-slide-show="3"
                  data-md-slide-show="2"
                  data-sm-slide-show="2"
                  data-xs-slide-show="1"
                >
                  {homeServices.map((s) => (
                    <div className="col-md-6 col-lg-4" key={s.href}>
                      <div
                        className={`service-box background-image${s.opensPopup ? " openFormButton" : ""}`}
                        style={bg(`/assets/img/service/service_box_${s.n}.webp`)}
                      >
                        <div className="service-box_icon">
                          <img src={`/assets/img/icon/service_box_${s.n}.svg`} {...imgSize(`/assets/img/icon/service_box_${s.n}.svg`)} alt={`${s.title} icon`} loading="lazy" />
                        </div>
                        <h3 className="box-title">
                          <a href={s.href}>{s.title}</a>
                        </h3>
                        <p className="service-box_text">{s.text}</p>
                        <a href={s.href} className="themeholy-btn">
                          Learn More<span className="visually-hidden"> about {s.title}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Area */}
      <section className="overflow-hidden space" aria-labelledby="projects-title">
        <div className="shape-mockup d-none d-xl-block" data-top="-120px" data-left="0" style={{ top: "-120px", left: "0" }}>
          <img src="/assets/img/shape/square_shape_1.jpg" {...imgSize("/assets/img/shape/square_shape_1.jpg")} alt="Decorative background panel" loading="lazy" />
        </div>
        <div className="container">
          <div className="row justify-content-end">
            <div className="col-xl-8">
              <div className="row justify-content-md-between justify-content-center align-items-center ps-xl-5">
                <div className="col-md">
                  <SectionTitle sub="Latest Projects" title="Our Completed Projects" id="projects-title" className="text-center text-md-start" />
                </div>
                <div className="col-md-auto">
                  <div className="sec-btn">
                    <div className="icon-box">
                      <button data-slick-prev="#projectSlide2" className="slick-arrow default" aria-label="Previous project">
                        <i className="far fa-arrow-left"></i>
                      </button>
                      <button data-slick-next="#projectSlide2" className="slick-arrow default" aria-label="Next project">
                        <i className="far fa-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="themeholy-container2">
          <div
            className="row themeholy-carousel"
            id="projectSlide2"
            data-slide-show="3"
            data-lg-slide-show="3"
            data-md-slide-show="2"
            data-sm-slide-show="1"
            data-focuson-select="false"
          >
            {projects.map((p) => (
              <div className="col-xl-4 col-md-6" key={p.n}>
                <div className="project-grid">
                  <div className="project-grid_img">
                    <img
                      src={`/assets/img/project/project_2_${p.n}.webp`}
                      srcSet={`/assets/img/project/project_2_${p.n}-320.webp 320w, /assets/img/project/project_2_${p.n}.webp 387w`}
                      sizes="(max-width: 575px) 100vw, (max-width: 1199px) 48vw, (max-width: 1299px) 32vw, 23vw"
                      alt={`${p.title} project by our Dubai AC technicians`}
                      width={387}
                      height={490}
                      loading="lazy"
                    />
                  </div>
                  <div className="content-wrap">
                    <div className="project-grid_content">
                      <div className="media-body">
                        <p className="project-grid_subtitle">{p.sub}</p>
                        <h3 className="box-title">{p.title}</h3>
                      </div>
                      <p className="project-grid_text">{p.text}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Area */}
      <section className="position-relative bg-smoke background-image" style={bg("/assets/img/bg/why_bg_1-v2.png")} aria-labelledby="why-title">
        <div className="container space">
          <div className="row align-items-center gy-5">
            <div className="col-xl-6">
              <SectionTitle
                sub="Why Choose Us"
                title={`Why Homes and Businesses Choose ${site.name}`}
                id="why-title"
                className="mb-30"
              />
              <p className="mt-n2 mb-30">
                {link(
                  "We are committed to excellent customer service, transparent pricing and fast, reliable work, from routine maintenance to emergency AC repair. We understand how important it is to keep your home or business cool and comfortable, so you stay cool all summer long.",
                )}
              </p>
              <div className="choose-box-wrap">
                <div className="why-feature-wrap">
                  <div className="why-feature">
                    <div className="why-feature_icon">
                      <img src="/assets/img/icon/why_feature_1.svg" {...imgSize("/assets/img/icon/why_feature_1.svg")} alt="Experienced team icon" loading="lazy" />
                    </div>
                    <div className="media-body">
                      <h3 className="why-feature_title">Experienced Team</h3>
                      <p className="why-feature_text">Trained technicians who specialise in air conditioning.</p>
                    </div>
                  </div>
                  <div className="why-feature">
                    <div className="why-feature_icon">
                      <img src="/assets/img/icon/why_feature_2.svg" {...imgSize("/assets/img/icon/why_feature_2.svg")} alt="Tested before we leave icon" loading="lazy" />
                    </div>
                    <div className="media-body">
                      <h3 className="why-feature_title">Tested Before We Leave</h3>
                      <p className="why-feature_text">Every repair and service is checked, with a clear explanation of the work done.</p>
                    </div>
                  </div>
                </div>
                <div className="choose-box">
                  <div className="choose-box_number">7 Days</div>
                  <span className="choose-box_text">AC Support</span>
                  <a href={WHATSAPP} className="themeholy-btn">
                    Contact Us Now
                  </a>
                </div>
              </div>
            </div>
            <div className="col-xl-6">
              <div className="why-img">
                <img
                  src="/assets/img/normal/why_choose.webp"
                  srcSet="/assets/img/normal/why_choose-640.webp 640w, /assets/img/normal/why_choose.webp 1040w"
                  sizes="(max-width: 1199px) 92vw, 600px"
                  alt="Experienced AC technician repairing a split air conditioner in a Dubai home"
                  width={1040}
                  height={708}
                  loading="lazy"
                />
                <div className="why-img_badge">
                  <span className="why-img_badge-icon">
                    <i className="fas fa-user-helmet-safety" aria-hidden="true"></i>
                  </span>
                  <span>
                    <strong>Trained Technicians</strong>
                    <small>Homes &amp; businesses across Dubai</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Areas Area */}
      <section className="space" id="areas-sec" aria-labelledby="areas-title">
        <div className="container">
          <SectionTitle sub="Areas We Serve" title="AC Services Across Dubai" id="areas-title" center />
          <p className="text-center mt-n2 mb-40 areas-intro">
            Our technicians cover communities all over Dubai. Find AC repair and maintenance near you:
          </p>
          <div className="area-grid">
            {areas.map((a) => (
              <a key={a.slug} href={`/areas/${a.slug}`} className="area-link">
                <i className="fas fa-location-dot" aria-hidden="true"></i>
                <span>AC Services in {a.name}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Area */}
      <section className="space bg-smoke faq-sec" id="faq-sec" aria-labelledby="faq-title">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10">
              <SectionTitle sub="FAQ" title="Frequently Asked Questions" id="faq-title" center />
              <FaqAccordion faqs={faqs} link={link} />
            </div>
          </div>
        </div>
      </section>

      <EnquirySection
        source="/"
        title="Looking for AC Services in Dubai? Contact Us Now!"
        intro="Searching for reliable AC repair in Dubai? You've found the right team. Our skilled technicians handle everything from minor repairs to major installations, for homes and businesses alike."
      />
    </>
  );
}
