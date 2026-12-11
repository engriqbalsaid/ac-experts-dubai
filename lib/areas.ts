// Content for /areas/[slug]. Each area page has its own local angle (building
// types, typical AC systems, climate factors) rather than swapped place names.

import { getService, type ExtraBlock, type Faq } from "@/lib/services";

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
  extras?: ExtraBlock[]; // optional extra sections after the local section
  popular: string[]; // service slugs most requested in this area
  faqs: Faq[];
};

export const areas: Area[] = [
  {
    slug: "palm-jumeirah",
    name: "Palm Jumeirah",
    h1: "AC Repair & Maintenance in Palm Jumeirah",
    metaTitle: "AC Repair Palm Jumeirah | Service, Cleaning & Maintenance",
    metaDescription:
      "AC repair, service and cleaning on Palm Jumeirah for frond villas and trunk apartments. Trained technicians, free quote. Call +971 52 440 9422.",
    keywords: [
      "ac repair palm jumeirah",
      "palm jumeirah ac repair",
      "ac service palm jumeirah",
      "ac maintenance palm jumeirah",
      "ac cleaning palm jumeirah",
      "ac services in palm",
    ],
    intro: [
      "From the villas on the fronds to the apartments along the trunk, we provide AC services across Palm Jumeirah, including AC repair, servicing, deep cleaning and gas refills. Our line is open from 8 AM to 8 PM, seven days a week.",
      "Palm Jumeirah AC repair often comes back to the same cause: the sea. Salt air and humidity are hard on outdoor units, coils and drains, so our technicians plan every visit on Palm Island with that in mind. We explain the fault and the price before any repair starts.",
    ],
    localHeading: "Sea air and AC systems on the Palm",
    local: [
      "Salt in the sea air settles on outdoor condenser coils and speeds up corrosion of fins, pipes and electrical connections. Combined with high humidity, this means AC units on Palm Jumeirah often need more frequent coil cleaning and inspection than units inland.",
      "Humidity also puts extra load on the condensate side of the system. Indoor units remove a lot of moisture from the air here, and a slow or blocked drain soon shows up as water dripping from a unit or a ceiling. We flush and check the drains on every service visit.",
      "During AC maintenance on the Palm, we pay particular attention to outdoor unit condition, coil cleaning and drain lines. For larger villas with ducted systems, we service every zone so the whole home stays evenly cool.",
    ],
    extras: [
      {
        type: "text",
        heading: "Frond villas and trunk apartments",
        body: [
          "Villas on the fronds usually have their own AC equipment: ducted units above the ceilings or split units, with the outdoor units on the roof or in a plant area where they take the full force of the sea air. These systems need regular coil cleaning, corrosion checks and drain maintenance.",
          "Many apartment buildings on the trunk and the crescent use district cooling. Chilled water is supplied to the building, and each apartment has fan coil units instead of its own outdoor unit. Our work there is inside the apartment: cleaning the coils and filters, clearing drains and checking valves and thermostats. The central plant itself is looked after by the building management or the cooling provider.",
        ],
      },
      {
        type: "subsections",
        heading: "AC services on Palm Jumeirah",
        items: [
          {
            title: "AC cleaning in Palm Jumeirah",
            text: "A deep clean of split units, ducted units and fan coil units removes dust, mould and the salty grime that builds up on coils near the water, so air flows freely and the system cools properly again.",
            href: "/services/ac-cleaning-dubai",
            linkText: "See our AC cleaning service.",
          },
          {
            title: "AC repair",
            text: "Weak cooling, water leaks, noise, tripping and units that won't start. We find the fault, explain it and agree the price with you before we repair anything.",
            href: "/services/ac-repair-dubai",
            linkText: "Read more about AC repair in Dubai.",
          },
          {
            title: "AC service and maintenance",
            text: "Each visit covers filters, coils, drains, gas pressure and electrics, and we test every unit. Near the sea we also look closely at outdoor coils, fins and connections for early signs of corrosion.",
            href: "/services/ac-maintenance-dubai",
            linkText: "See what our AC maintenance includes.",
          },
          {
            title: "Annual maintenance contract",
            text: "With a contract we schedule your services across the year, remind you before each visit and prioritise your calls if something goes wrong. What it covers depends on your system and is agreed with you first.",
            href: "/services/ac-annual-maintenance-contract-dubai",
            linkText: "Compare AMC options.",
          },
          {
            title: "Central AC and fan coil units",
            text: "We service and repair ducted central AC in villas and the fan coil units in district-cooled apartments, including thermostats, valves and drain trays.",
            href: "/services/central-ac-chiller-services-dubai",
            linkText: "See central AC services.",
          },
        ],
      },
      {
        type: "text",
        heading: "AC service prices on Palm Jumeirah",
        body: [
          "What you pay depends on the type and number of units, how easy they are to reach, the condition of the coils and whether any parts are needed. We give you a clear quote before work starts. Our guide to AC service and repair costs in Dubai explains what affects the price.",
        ],
      },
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
      {
        q: "How often should I service my AC near the sea?",
        a: "We recommend a full service every 3 to 4 months, as for the rest of Dubai. For villas by the water, we also check the outdoor coils for salt build-up and corrosion at each visit, and filters may need cleaning more often when the AC runs all day.",
      },
      {
        q: "Can you clean the AC in a district-cooled apartment on the Palm?",
        a: "Yes. In district-cooled buildings we clean and service the fan coil units inside your apartment, including the coils, filters, blower and drain. Problems with the chilled-water supply itself are handled by the building management.",
      },
      {
        q: "How much does AC repair cost on Palm Jumeirah?",
        a: "It depends on the fault, the type of system and whether parts are needed. We check the unit first and tell you the price before any repair starts, and the quote is free.",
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
      "This page covers Dubai Hills Estate. If your home is in Damac Hills, a different community, see our Damac Hills page. For the gated villa community near JLT, see our Emirates Hills page.",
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
  {
    slug: "emirates-hills",
    name: "Emirates Hills",
    h1: "AC Repair & Maintenance in Emirates Hills",
    metaTitle: "AC Repair Emirates Hills | Villa AC Service & Maintenance",
    metaDescription:
      "AC repair, servicing and cleaning for villas in Emirates Hills. Central, ducted and VRF systems handled by trained technicians. Call +971 52 440 9422.",
    keywords: [
      "ac repair emirates hills",
      "ac repair in emirates hills",
      "emirates hills ac repair",
      "ac maintenance emirates hills",
      "ac cleaning emirates hills",
    ],
    intro: [
      "We provide AC repair, servicing and cleaning for villas across Emirates Hills, the gated community of large private homes close to JLT and The Meadows. Whether one wing of the house has stopped cooling or you want every unit serviced before summer, our technicians come to you between 8 AM and 8 PM, seven days a week.",
      "Homes in Emirates Hill are often custom-built, so no two AC set-ups are quite the same. We look at how your system is laid out before recommending any work, and we explain the fault and the price before a repair starts.",
    ],
    localHeading: "AC systems in Emirates Hills villas",
    local: [
      "A large villa needs more cooling than a few wall units can give. Homes here commonly use ducted systems with several indoor units hidden above the ceilings, VRF systems that run many indoor units from shared outdoor units, or a mix of these with split units in annexes, staff quarters and majlis rooms. Basements, gyms and cinema rooms often have their own units too.",
      "Because the system is spread across many rooms and floors, a problem in one place can show up somewhere else. A warm bedroom upstairs may come from a clogged filter, a stuck damper, a faulty thermostat or low gas in one circuit, so we check the whole system rather than only the unit that was reported.",
    ],
    extras: [
      {
        type: "subsections",
        heading: "AC services in Emirates Hills",
        items: [
          {
            title: "AC repair",
            text: "Weak cooling, leaks, noisy units and systems that trip or refuse to start. We trace the fault, explain it in plain terms and agree the price with you before fixing it.",
            href: "/services/ac-repair-dubai",
            linkText: "More about AC repair in Dubai.",
          },
          {
            title: "AC service and maintenance",
            text: "A full service cleans the filters and coils, clears the drains, checks the gas and electrics and tests each unit. In a large villa we work through every indoor unit, not only the main living areas.",
            href: "/services/ac-maintenance-dubai",
            linkText: "See what a service includes.",
          },
          {
            title: "AC cleaning",
            text: "Deep cleaning of indoor units, blowers and coils removes the dust and mould that collect over a long cooling season and can affect the air in your home.",
            href: "/services/ac-cleaning-dubai",
            linkText: "Our AC cleaning service.",
          },
          {
            title: "AC duct cleaning",
            text: "In ducted homes, dust settles inside the ductwork and around the grilles. Cleaning the ducts helps keep the airflow even from room to room.",
            href: "/services/ac-duct-cleaning-dubai",
            linkText: "Read about duct cleaning.",
          },
          {
            title: "Central AC and VRF systems",
            text: "We service and repair ducted central AC, VRF systems and the chilled-water fan coil units found in some larger homes, including thermostats, dampers and controls.",
            href: "/services/central-ac-chiller-services-dubai",
            linkText: "See central AC services.",
          },
        ],
      },
      {
        type: "text",
        heading: "Annual maintenance for large villas",
        body: [
          "With many indoor units to look after, a villa is easier to keep on schedule with an annual maintenance contract. We plan the services across the year, remind you before each visit and prioritise your calls if something goes wrong between visits.",
          "The number of visits and what is covered depend on the size and type of your system, and we agree them with you before you sign anything.",
        ],
      },
      {
        type: "cards",
        heading: "Common AC problems in Emirates Hills villas",
        items: [
          { icon: "fa-temperature-low", title: "One floor or zone not cooling", text: "Often a dirty filter, a stuck damper, a thermostat fault or low gas in that part of the system." },
          { icon: "fa-droplet", title: "Water from ceiling units", text: "Usually a blocked drain line or an overflowing drain tray above the false ceiling." },
          { icon: "fa-fan", title: "Noise and vibration", text: "Worn fan motors, loose panels or debris in the outdoor units." },
          { icon: "fa-smog", title: "Dust and musty smells", text: "Dirty coils, blowers and ducts after months of heavy use." },
          { icon: "fa-bolt", title: "Tripping or not starting", text: "Electrical faults, failed capacitors or problems with the controller." },
          { icon: "fa-gauge-high", title: "High electricity bills", text: "Dirty coils and filters make the system run longer to reach the set temperature." },
        ],
      },
      {
        type: "text",
        heading: "Areas we cover around Emirates Hills",
        body: [
          "We cover every part of Emirates Hills and the neighbouring communities, including The Meadows, The Springs, The Lakes and Jumeirah Islands, as well as JLT and Dubai Marina nearby. Call or WhatsApp us from 8 AM to 8 PM, any day of the week.",
        ],
      },
      {
        type: "text",
        heading: "AC service cost in Emirates Hills",
        body: [
          "The price depends on how many units the villa has, the type of system, access to units above the ceilings and whether parts are needed. You get a clear quote before any work starts. For what affects the price, see our guide to AC service and repair costs in Dubai.",
        ],
      },
    ],
    popular: ["ac-repair-dubai", "ac-maintenance-dubai", "central-ac-chiller-services-dubai", "ac-annual-maintenance-contract-dubai"],
    faqs: [
      {
        q: "Do you offer emergency AC repair in Emirates Hills?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week, so you can call or WhatsApp us in those hours for an emergency AC technician in Emirates Hills. We explain the fault and the price before any repair starts.",
      },
      {
        q: "Can you service ducted and VRF systems in large villas?",
        a: "Yes. We service and repair ducted central AC, VRF systems and split units, and we work through every indoor unit in the villa, including annexes and basements.",
      },
      {
        q: "How often should a villa AC be serviced?",
        a: "We recommend a full service every 3 to 4 months because of Dubai's heat and dust. Filters in rooms that are cooled all day may need cleaning more often.",
      },
      {
        q: "Do you also cover The Meadows, The Springs and Jumeirah Islands?",
        a: "Yes. We cover Emirates Hills and the neighbouring communities, including The Meadows, The Springs, The Lakes and Jumeirah Islands.",
      },
      {
        q: "Is Emirates Hills the same as Dubai Hills Estate?",
        a: "No. Emirates Hills is the gated villa community near JLT and Dubai Marina, while Dubai Hills Estate is a separate, newer community further inland. We serve both, and each has its own page.",
      },
      {
        q: "How much does AC servicing cost in Emirates Hills?",
        a: "It depends on the number and type of units in your villa and whether any parts are needed. We give you a free quote and agree the price before work starts.",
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
