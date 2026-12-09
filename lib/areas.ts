// Content for /areas/[slug]. Each area page has its own local angle (building
// types, typical AC systems, climate factors) rather than swapped place names.

import { getService, type Faq } from "@/lib/services";

export type Area = {
  slug: string;
  name: string;
  h1: string;
  metaTitle: string; // <= 60 characters
  metaDescription: string; // <= 160 characters
  keywords: string[];
  intro: string[];
  localHeading: string;
  local: string[];
  popular: string[]; // service slugs most requested in this area
  faqs: Faq[];
};

export const areas: Area[] = [
  {
    slug: "palm-jumeirah",
    name: "Palm Jumeirah",
    h1: "AC Repair & Maintenance in Palm Jumeirah",
    metaTitle: "AC Repair Palm Jumeirah | AC Service & Maintenance",
    metaDescription:
      "AC repair, AC service and maintenance on Palm Jumeirah for villas and apartments. Trained technicians, open 8 AM to 8 PM every day. Call +971 52 440 9422.",
    keywords: ["ac services in palm", "ac maintenance palm", "ac repair in palm", "ac repair palm jumeirah"],
    intro: [
      "From the villas on the fronds to the apartments along the trunk, we provide AC services across Palm Jumeirah, including repairs, routine maintenance, deep cleaning and gas refills.",
      "Our technicians understand the extra demands that a seafront location places on air conditioning, and we plan every AC maintenance visit on the Palm with that in mind.",
    ],
    localHeading: "Sea air and AC systems on the Palm",
    local: [
      "Salt in the sea air settles on outdoor condenser coils and speeds up corrosion of fins, pipes and electrical connections. Combined with high humidity, this means AC units on Palm Jumeirah often need more frequent coil cleaning and inspection than units inland.",
      "During AC maintenance on the Palm, we pay particular attention to outdoor unit condition, coil cleaning and drain lines, which work hard in humid conditions. For larger villas with ducted systems, we service every zone so the whole home stays evenly cool.",
    ],
    popular: ["ac-maintenance-dubai", "ac-cleaning-dubai", "ac-repair-dubai", "central-ac-chiller-services-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in Palm Jumeirah?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in Palm Jumeirah. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Do you service villas on all the Palm Jumeirah fronds?",
        a: "Yes. We cover villas on the fronds as well as apartments and townhouses on the trunk and crescent.",
      },
      {
        q: "Why do AC units on the Palm need more maintenance?",
        a: "Salt air and humidity speed up corrosion and dirt build-up on outdoor coils. More frequent cleaning and checks help prevent breakdowns and extend the life of your units.",
      },
    ],
  },
  {
    slug: "downtown-dubai",
    name: "Downtown Dubai",
    h1: "AC Repair & Services in Downtown Dubai",
    metaTitle: "AC Repair Downtown Dubai | AC Service & Maintenance",
    metaDescription:
      "AC repair and maintenance in Downtown Dubai apartments and offices. Fan coil unit servicing, thermostat repair and leak fixes. Call +971 52 440 9422.",
    keywords: ["ac repair in down town", "ac repair downtown dubai", "ac service downtown dubai"],
    intro: [
      "We provide AC repair and maintenance for apartments, penthouses and offices across Downtown Dubai, from the towers around the Boulevard to the buildings near Business Bay.",
      "Our technicians are used to working in high-rise residences and follow building access rules, so your service is quick and hassle-free.",
    ],
    localHeading: "AC systems in Downtown's high-rise towers",
    local: [
      "Many Downtown towers use chilled-water systems, where each apartment has fan coil units (FCUs) connected to a central supply rather than its own outdoor unit. Problems such as weak cooling, water leaks or noisy fans are usually caused by dirty FCU coils, blocked drains, faulty valves or thermostats.",
      "We clean and repair FCUs, replace thermostats, clear drain lines and fix leaks, and we also service split units and ducted systems in buildings that use them.",
    ],
    popular: ["ac-repair-dubai", "central-ac-chiller-services-dubai", "ac-water-leak-repair-dubai", "ac-cleaning-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in Downtown Dubai?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in Downtown Dubai. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Can you fix fan coil units in Downtown apartments?",
        a: "Yes. We clean, repair and maintain FCUs, thermostats, valves and drain lines in apartments connected to chilled-water systems.",
      },
      {
        q: "Do you need building permission to work in my apartment?",
        a: "Some buildings require a work permit or access arrangement. Let us know your building when you book and we'll help coordinate it.",
      },
    ],
  },
  {
    slug: "arabian-ranches",
    name: "Arabian Ranches",
    h1: "AC Maintenance & Repair in Arabian Ranches",
    metaTitle: "AC Maintenance Arabian Ranches | AC Repair Service",
    metaDescription:
      "AC maintenance and repair in Arabian Ranches villas. Ducted AC servicing, cleaning and gas refills by experienced technicians. Get a free quote.",
    keywords: [
      "ac maintenance in arabian ranches",
      "ac maintenance arabian ranches",
      "ac repair in arabian ranches",
      "ac repair arabian ranches",
    ],
    intro: [
      "Arabian Ranches is one of Dubai's best-known villa communities, and we're regularly in the area servicing and repairing air conditioning for families across its neighbourhoods.",
      "Whether you need routine AC maintenance in Arabian Ranches before summer or an urgent repair, our technicians can help.",
    ],
    localHeading: "Ducted villa systems and desert dust",
    local: [
      "Most villas in Arabian Ranches are cooled by ducted split systems, where hidden indoor units in the ceiling feed several rooms through ducts. When one of these units has a problem, a whole floor or zone can lose cooling.",
      "The community's location close to the desert also means more fine dust in the air, which clogs filters and coils faster. Regular cleaning and servicing of each ducted unit, its drain and its outdoor condenser keeps villas comfortable and running costs down.",
    ],
    popular: ["ac-maintenance-dubai", "central-ac-chiller-services-dubai", "ac-cleaning-dubai", "ac-annual-maintenance-contract-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in Arabian Ranches?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in Arabian Ranches. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Do you service ducted AC systems in Arabian Ranches villas?",
        a: "Yes. We service ducted and concealed AC units, ducts, diffusers and outdoor units for villas throughout Arabian Ranches.",
      },
      {
        q: "Do you offer annual maintenance contracts for villas?",
        a: "Yes. Our annual maintenance contracts include scheduled servicing for every unit in your villa plus priority repairs.",
      },
    ],
  },
  {
    slug: "dubai-marina",
    name: "Dubai Marina",
    h1: "AC Repair & Services in Dubai Marina",
    metaTitle: "AC Repair Dubai Marina | AC Services & Maintenance",
    metaDescription:
      "AC services in Dubai Marina: repairs, cleaning, leak fixes and maintenance for apartments and offices. Fast response from local technicians.",
    keywords: ["ac services in marina", "ac repair in marina", "ac repair dubai marina", "ac maintenance dubai marina"],
    intro: [
      "We provide AC services across Dubai Marina, covering apartments, penthouses and offices in the towers along the waterfront and around the marina walk.",
      "From a dripping indoor unit to a system that's stopped cooling altogether, our technicians handle AC repair in Dubai Marina quickly and professionally.",
    ],
    localHeading: "Waterfront humidity and AC leaks",
    local: [
      "Being right on the water, Dubai Marina has high humidity for much of the year. Air conditioners here remove a lot of moisture from the air, so drain lines and drain pans work hard and are prone to blockages, leaks and mould growth.",
      "Regular drain cleaning, coil cleaning and filter changes are the best way to prevent water damage and keep the air in your apartment fresh. We also service fan coil units and thermostats in towers with chilled-water systems.",
    ],
    popular: ["ac-water-leak-repair-dubai", "ac-cleaning-dubai", "ac-repair-dubai", "ac-maintenance-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in Dubai Marina?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in Dubai Marina. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Why does my AC leak water in my Dubai Marina apartment?",
        a: "High humidity means more condensation, and dust or algae can block the drain line. Cleaning the drain and coil usually stops the leak.",
      },
      {
        q: "Do you service offices in Dubai Marina?",
        a: "Yes. We provide AC maintenance and repairs for offices and commercial spaces as well as homes.",
      },
    ],
  },
  {
    slug: "damac-hills",
    name: "Damac Hills",
    h1: "AC Service & Repair in Damac Hills",
    metaTitle: "AC Service & Repair in Damac Hills | AC Maintenance",
    metaDescription:
      "AC service, repair and maintenance in Damac Hills villas, townhouses and apartments. Trained technicians, open 8 AM to 8 PM every day. Call +971 52 440 9422.",
    keywords: ["ac service and repair in damac hills", "ac services in damac hills", "ac repair damac hills", "ac maintenance damac hills"],
    intro: [
      "We provide complete AC services in Damac Hills, including servicing, repairs, cleaning and installation for villas, townhouses and apartments around the community.",
      "Our technicians make it easy to keep your home cool, whether you need a single unit fixed or every AC in the house serviced.",
      "This page covers Damac Hills. If your home is in Dubai Hills Estate, a different community, see our Dubai Hills page.",
    ],
    localHeading: "Keeping newer homes running efficiently",
    local: [
      "Many homes in Damac Hills have relatively new AC systems. Starting regular maintenance early, rather than waiting for a fault, keeps them efficient and helps avoid costly repairs once manufacturer warranties come to an end.",
      "Villas and townhouses here commonly use ducted or multiple split units. We service each unit, clean coils and filters, check gas levels and make sure drain lines are clear before the summer peak.",
    ],
    popular: ["ac-maintenance-dubai", "ac-annual-maintenance-contract-dubai", "ac-repair-dubai", "ac-installation-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in Damac Hills?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in Damac Hills. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Do you cover all clusters in Damac Hills?",
        a: "Yes. We serve villas, townhouses and apartments throughout Damac Hills.",
      },
      {
        q: "My AC is still new. Does it need servicing?",
        a: "Yes. Dust builds up quickly in Dubai even in new systems. Regular servicing keeps efficiency high and helps the system last longer.",
      },
      {
        q: "Is Damac Hills the same as Dubai Hills Estate?",
        a: "No. They are different communities with different developers. We serve both: this page covers Damac Hills, and our Dubai Hills page covers Dubai Hills Estate.",
      },
      {
        q: "Do Damac Hills homes use ducted AC?",
        a: "Villas and townhouses here commonly use ducted systems or several split units. We service each unit, clean the coils and filters, check the gas and clear the drain lines before the summer peak.",
      },
    ],
  },
  {
    slug: "dubai-hills",
    name: "Dubai Hills",
    h1: "AC Repair & Services in Dubai Hills Estate",
    metaTitle: "AC Repair Dubai Hills Estate | AC Service & Maintenance",
    metaDescription:
      "AC repair, AC service and maintenance in Dubai Hills Estate for villas and apartments. Trained technicians, open 8 AM to 8 PM every day. Call +971 52 440 9422.",
    keywords: ["ac repair in dubai hills", "ac repair dubai hills estate", "ac services in dubai hills", "ac maintenance dubai hills"],
    intro: [
      "We offer AC repair and maintenance throughout Dubai Hills Estate, serving both the villa neighbourhoods and the apartment buildings across the community.",
      "Our technicians handle everything from routine servicing to diagnosing faults in modern systems with smart thermostats and multiple cooling zones.",
      "This page covers Dubai Hills Estate. If your home is in Damac Hills, a different community, see our Damac Hills page.",
    ],
    localHeading: "Modern systems, multiple zones",
    local: [
      "Homes in Dubai Hills often have modern ducted systems with several zones and programmable or smart thermostats. When one zone isn't cooling, the cause can be anything from a dirty filter to a faulty sensor, damper or control setting.",
      "We troubleshoot the whole system, including controls, so each part of your home gets the right amount of cooling. For apartments, we service split and fan coil units and keep drains clear.",
    ],
    popular: ["ac-repair-dubai", "ac-maintenance-dubai", "hvac-services-dubai", "ac-cleaning-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in Dubai Hills?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in Dubai Hills. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Can you fix smart thermostats in Dubai Hills homes?",
        a: "Yes. We diagnose and repair thermostat and control problems, including programmable and smart thermostats connected to ducted systems.",
      },
      {
        q: "Do you service apartments in Dubai Hills as well as villas?",
        a: "Yes. We cover villas, townhouses and apartments across Dubai Hills Estate.",
      },
      {
        q: "Is Dubai Hills Estate the same as Damac Hills?",
        a: "No. They are different communities with different developers. We serve both: this page covers Dubai Hills Estate, and our Damac Hills page covers Damac Hills.",
      },
      {
        q: "One zone in my ducted AC is not cooling. Why?",
        a: "The cause can be a dirty filter, a faulty sensor or damper, or a control setting. We troubleshoot the whole system, including the controls, so each zone gets the right amount of cooling.",
      },
    ],
  },
  {
    slug: "jvc",
    name: "JVC",
    h1: "Affordable AC Servicing in JVC, Dubai",
    metaTitle: "Affordable AC Servicing JVC Dubai | AC Repair JVC",
    metaDescription:
      "Affordable AC servicing and repair in Jumeirah Village Circle (JVC). Apartments, townhouses and villas. Honest prices, trained technicians.",
    keywords: ["affordable ac servicing jvc dubai", "ac repair jvc", "ac maintenance jvc", "ac service jumeirah village circle"],
    intro: [
      "Looking for affordable AC servicing in JVC? We provide AC maintenance, cleaning and repairs across Jumeirah Village Circle at honest, competitive prices.",
      "JVC has a large mix of apartment buildings, townhouses and villas, and we service every kind of AC system found in the community.",
    ],
    localHeading: "Quality AC servicing on a budget",
    local: [
      "Many JVC residents are renting or managing their own maintenance budget, so we keep our AC servicing straightforward: a clear price, a complete checklist and no unnecessary extras.",
      "For apartments, the most common requests are split AC servicing, filter and coil cleaning, and fixing leaks from blocked drains. In townhouses and villas, we also service ducted systems and outdoor units.",
    ],
    popular: ["ac-maintenance-dubai", "split-ac-services-dubai", "ac-cleaning-dubai", "ac-gas-refill-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in JVC?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in JVC. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Is your AC servicing in JVC affordable?",
        a: "Yes. We keep our prices competitive and quote clearly before any work. Contact us for a free quote for your apartment or villa.",
      },
      {
        q: "Can landlords book AC maintenance for tenants in JVC?",
        a: "Yes. Landlords and property managers can book servicing for their units, and we coordinate access with the tenant.",
      },
    ],
  },
  {
    slug: "jlt",
    name: "JLT",
    h1: "AC Repair in JLT (Jumeirah Lakes Towers)",
    metaTitle: "AC Repair JLT | AC Maintenance Jumeirah Lakes Towers",
    metaDescription:
      "AC repair and maintenance in JLT for apartments and offices. Fan coil units, split AC and commercial HVAC service. Fast response. Get a quote.",
    keywords: ["ac repair jlt", "ac maintenance jlt", "ac service jumeirah lakes towers"],
    intro: [
      "We provide AC repair and maintenance in Jumeirah Lakes Towers for both residential apartments and the many offices around the lakes.",
      "Our technicians are experienced with the systems used in JLT's towers and work around building access requirements to keep disruption to a minimum.",
    ],
    localHeading: "Homes and offices in the towers",
    local: [
      "JLT combines residential and commercial towers, so we look after everything from a single apartment's fan coil units to cooling for busy office floors. For offices, a breakdown affects staff comfort and productivity, so we offer scheduled maintenance and priority response.",
      "Common requests include FCU cleaning, thermostat replacement, water leak repairs and servicing split units in apartments and small offices.",
    ],
    popular: ["ac-repair-dubai", "hvac-services-dubai", "central-ac-chiller-services-dubai", "ac-annual-maintenance-contract-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in JLT?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in JLT. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Do you provide AC maintenance for offices in JLT?",
        a: "Yes. We service office AC and HVAC systems in JLT, including scheduled maintenance contracts for businesses.",
      },
      {
        q: "Can you repair the AC in my JLT apartment?",
        a: "Yes. We repair split units and fan coil units, fix leaks and replace thermostats in JLT apartments.",
      },
    ],
  },
  {
    slug: "the-greens",
    name: "The Greens",
    h1: "AC Repairs in The Greens, Dubai",
    metaTitle: "AC Repairs The Greens Dubai | AC Service & Maintenance",
    metaDescription:
      "AC repairs, servicing and cleaning in The Greens and The Views, Dubai. Fixes for older units, leaks and weak cooling. Book a technician today.",
    keywords: ["ac repairs in greens", "ac repair the greens dubai", "ac maintenance the greens"],
    intro: [
      "We carry out AC repairs, servicing and cleaning for apartments in The Greens and the neighbouring Views community.",
      "Whether your AC has stopped cooling, started leaking or is simply overdue for a service, our technicians can get it running properly again.",
    ],
    localHeading: "Caring for established buildings",
    local: [
      "The Greens is one of Dubai's more established communities, and many of its AC systems have been running for years. Older units are more likely to develop worn motors, failing capacitors, refrigerant leaks and clogged drains.",
      "We repair these faults with quality parts and give honest advice when a component, or the whole unit, is better replaced. A thorough clean and service often brings back a surprising amount of cooling performance in older systems.",
    ],
    popular: ["ac-repair-dubai", "ac-motor-portable-ac-repair-dubai", "ac-water-leak-repair-dubai", "ac-maintenance-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in The Greens?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in The Greens. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Is it worth repairing an older AC in The Greens?",
        a: "Often, yes. Many faults in older units, such as capacitors, motors or drain issues, are affordable to fix. We'll tell you honestly if replacement is the better option.",
      },
      {
        q: "Do you also cover The Views?",
        a: "Yes. We serve apartments in both The Greens and The Views.",
      },
    ],
  },
];

export const getArea = (slug: string) => areas.find((a) => a.slug === slug);

// Photo shown on each area page (and used for its share image / image sitemap):
// a different one of the area's popular services per area, so pages don't all
// repeat the same picture.
export function getAreaPhoto(area: Area) {
  const index = areas.findIndex((a) => a.slug === area.slug);
  const service = getService(area.popular[index % area.popular.length] ?? area.popular[0]);
  if (!service) return undefined;
  return {
    service,
    image: { ...service.image, alt: `${service.name} in ${area.name}: ${service.image.alt.charAt(0).toLowerCase()}${service.image.alt.slice(1)}` },
  };
}
