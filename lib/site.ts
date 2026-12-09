// Single source of truth for business details. Used by the page, metadata,
// structured data (JSON-LD), sitemap and robots so they never drift apart.

export const site = {
  // Customer-facing specialist brand.
  name: "AC Experts Dubai",
  url: "https://acexpertsdubai.com",
  title: "AC Repair & Maintenance in Dubai | AC Experts Dubai",
  description:
    "AC repair, maintenance, installation and cleaning for homes and businesses across Dubai. Trained technicians, open 8 AM to 8 PM every day. Call +971 52 440 9422.",
  phone: "+971 52 440 9422",
  phoneHref: "tel:+971524409422",
  whatsapp: "https://wa.me/971528277836",
  email: "info@acexpertsdubai.com",
  city: "Dubai",
  country: "AE",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dubai",
  // 8 AM to 8 PM, every day (the owner set the same hours for all three sites on 2026-12-09).
  hours: "8 AM – 8 PM, every day",
  // The legal entity that operates the brand.
  operator: {
    name: "Top Tier Technical Services LLC",
    brand: "Top Tier Technical Services",
    url: "https://www.toptiertechservices.com",
    phone: "+971 52 827 7836",
    // The operator's public profiles (from its own website), listed as sameAs in
    // the structured data so agents can confirm it is the same company.
    sameAs: [
      "https://www.instagram.com/toptiertechservices",
      "https://www.facebook.com/toptiertechservices",
      "https://maps.google.com/maps?cid=9247773250980351581",
    ],
  },
};

// Cards in the home page services slider; each links to its service page.
export const homeServices = [
  {
    n: 1,
    title: "AC Installation",
    text: "Professional installation of split, window and ducted AC systems for homes and offices.",
    href: "/services/ac-installation-dubai",
  },
  {
    n: 2,
    title: "AC Gas Filling",
    text: "We diagnose and fix weak cooling, gas leaks and thermostat problems.",
    href: "/services/ac-gas-refill-dubai",
  },
  {
    n: 3,
    title: "AC Cleaning",
    text: "Deep cleaning of filters, coils and vents for cleaner air and lower energy bills.",
    href: "/services/ac-cleaning-dubai",
  },
  {
    n: 4,
    title: "AC Repair",
    text: "Fast, reliable repairs for breakdowns, noises, leaks and electrical faults.",
    href: "/services/ac-repair-dubai",
    opensPopup: true,
  },
  {
    n: 1,
    title: "AC Maintenance",
    text: "Regular AC servicing that keeps cooling strong and electricity bills low.",
    href: "/services/ac-maintenance-dubai",
  },
  {
    n: 2,
    title: "HVAC Services",
    text: "Complete HVAC repair, maintenance and installation for homes and businesses.",
    href: "/services/hvac-services-dubai",
  },
];

// Internal links use plain <a> (full page loads) on purpose: the theme's jQuery
// plugins initialise once per page load, so client-side navigation would leave
// sliders and menus uninitialised.
export const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services", children: "services" as const },
  { href: "/areas", label: "Areas", children: "areas" as const },
  { href: "/#faq-sec", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const faqs = [
  {
    q: "What AC services do you offer in Dubai?",
    a: "We provide AC installation, repair, routine maintenance, cooling and gas top-up services, and AC dust cleaning for split, window and ducted systems in homes and commercial properties across Dubai.",
  },
  {
    q: "How often should I service my AC in Dubai?",
    a: "Because of Dubai's heat, dust and long cooling season, we recommend servicing your AC every 3 to 4 months. Regular maintenance keeps cooling strong, lowers electricity bills and helps prevent costly breakdowns.",
  },
  {
    q: "How much does AC service cost in Dubai?",
    a: "The cost depends on the type of AC, the number of units and the work needed. We always give you a clear price before starting, and quotes are free. Call, WhatsApp or send the form for a quote.",
  },
  {
    q: "How do I book an AC technician?",
    a: "Call us on +971 52 440 9422, send us a message on WhatsApp, or fill in the enquiry form on this page. Our team will confirm a convenient time for your visit.",
  },
  {
    q: "Do you service both residential and commercial AC systems?",
    a: "Yes. Our trained technicians handle residential villas and apartments as well as offices, shops and other commercial spaces.",
  },
  {
    q: "Why is my AC not cooling properly?",
    a: "Common causes include clogged filters, dirty coils, low refrigerant gas or a faulty thermostat or compressor. Our technicians can diagnose the exact problem and fix it quickly.",
  },
];
