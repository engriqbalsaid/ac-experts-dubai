// Content for /services/[slug]. Each page targets one keyword cluster so pages
// don't compete with each other in search results.

export type Faq = { q: string; a: string };

// Optional rich blocks, rendered after the main sections in the order given.
export type ExtraBlock =
  | { type: "cards"; heading: string; intro?: string; items: { icon: string; title: string; text: string }[] }
  | { type: "table"; heading: string; intro?: string; caption: string; columns: string[]; rows: string[][] }
  | { type: "steps"; heading: string; intro?: string; items: { title: string; text: string }[] }
  | {
      type: "gallery";
      heading: string;
      intro?: string;
      images: { src: string; alt: string; caption: string; width: number; height: number }[];
    }
  | { type: "text"; heading: string; body: string[] }
  | {
      type: "subsections";
      heading: string;
      intro?: string;
      items: { title: string; text: string; href?: string; linkText?: string }[];
    };

export type Service = {
  slug: string;
  name: string; // short label for menus, cards and form select
  h1: string;
  metaTitle: string; // <= 60 characters
  metaDescription: string; // <= 160 characters
  keywords: string[];
  icon: string; // /assets/img/icon/*
  image: { src: string; alt: string; width: number; height: number };
  cardText: string;
  intro: string[];
  includesTitle: string;
  includes: string[];
  sections: { heading: string; body: string[] }[];
  // Short direct answer shown under the intro (also marked as speakable).
  quickAnswer?: string;
  extras?: ExtraBlock[];
  faqs: Faq[];
  related: string[];
};

const img = {
  about: { src: "/assets/img/normal/about_2_1.webp", width: 737, height: 543 },
  hero1: { src: "/assets/img/hero/hero_bg_2_1.webp", width: 1600, height: 708 },
  hero2: { src: "/assets/img/hero/hero_bg_2_2.webp", width: 1600, height: 708 },
  hero3: { src: "/assets/img/hero/hero_bg_2_3.webp", width: 1600, height: 708 },
};

export const services: Service[] = [
  {
    slug: "ac-repair-dubai",
    name: "AC Repair",
    h1: "AC Repair in Dubai",
    metaTitle: "AC Repair in Dubai | Air Conditioning Repair & AC Fixing",
    metaDescription:
      "AC repair in Dubai for split, ducted, window and central units: not cooling, leaks, noise and electrical faults diagnosed and fixed. Call +971 52 440 9422.",
    keywords: [
      "ac repair dubai",
      "ac repair in dubai",
      "air conditioning repair dubai",
      "air conditioner repair dubai",
      "ac fixing dubai",
      "ac repair service dubai",
      "ac repair service cost",
      "ac repair company in dubai",
      "home ac repair dubai",
      "ac repair near me",
    ],
    icon: "service_box_4.svg",
    image: { ...img.hero1, alt: "AC technician repairing a split air conditioner in a Dubai home" },
    cardText: "Fast diagnosis and repair for breakdowns, weak cooling, noises and electrical faults.",
    intro: [
      "When your air conditioner stops cooling in the Dubai heat, you need it fixed quickly. Our AC repair service sends trained technicians to homes, villas, apartments and offices across Dubai to diagnose the fault and repair it on the spot wherever possible.",
      "We repair every common AC type, including split, window, ducted, cassette and central systems, from all major brands. Whether it's a house AC repair or a commercial unit, you get an upfront explanation of the problem before any work starts.",
    ],
    quickAnswer:
      "AC repair in Dubai starts with a diagnosis: the technician checks the unit, finds the fault, explains it and gives you the price before repairing anything. Common faults are weak cooling, leaks, noise, tripping and an AC that won't start. Many repairs are finished on the first visit. Call or WhatsApp +971 52 440 9422.",
    includesTitle: "AC problems we fix",
    includes: [
      "AC not cooling or blowing warm air",
      "AC not turning on or tripping the breaker",
      "Water leaking from the indoor unit",
      "Loud, rattling or buzzing noises",
      "Bad smells from the vents",
      "Faulty thermostats and remote controls",
      "Compressor, capacitor and fan motor faults",
      "Frozen coils and refrigerant (gas) leaks",
    ],
    sections: [
      {
        heading: "How our AC repair service works",
        body: [
          "Call or WhatsApp us, or send the form below. We confirm a time that suits you and a technician arrives with the tools and common spare parts needed for most repairs. After inspecting the system, they explain what's wrong and what it will take to fix it.",
          "Once you approve the work, we repair the unit and test it until it's cooling properly again. If a part needs to be ordered, we tell you how long it will take and keep you updated. For urgent breakdowns, our emergency AC repair team prioritises your call.",
        ],
      },
      {
        heading: "Why choose us as your AC repair company in Dubai",
        body: [
          "Our air conditioning technicians have seen almost every fault Dubai's climate can cause. We focus on fixing the root cause, not just the symptom, so the same problem doesn't come back a week later.",
          "We give transparent pricing, arrive when we say we will, and treat your home with care. To stop the same fault coming back, we also recommend routine maintenance every few months. Our focus is on diagnosing the cause of the problem and providing a reliable repair that lasts.",
        ],
      },
    ],
    extras: [
      {
        type: "table",
        heading: "Common AC faults, likely causes and the repair",
        intro: "Most air conditioning repair in Dubai comes down to a handful of faults:",
        caption: "AC symptoms, likely causes and what the repair involves",
        columns: ["AC symptom", "Likely cause", "What the repair involves"],
        rows: [
          ["Not cooling, blowing warm air", "Low refrigerant, dirty coil or filter, failed compressor or capacitor", "Diagnose the cause, clean or repair, then gas leak repair and recharge if needed"],
          ["Water leaking from the indoor unit", "Blocked drain line, cracked drain pan or frozen coil", "Clear and flush the drain, repair the pan, find the reason the coil froze"],
          ["Won't turn on or trips the breaker", "Power supply, control board, capacitor or wiring fault", "Test the electrics, replace the faulty part"],
          ["Loud, rattling or buzzing noise", "Loose parts, failing fan motor or compressor", "Tighten or replace the fan motor and other worn parts"],
          ["Bad smell from the vents", "Dirty coil, drain or filter", "Clean the coil, drain and filter, and flush the drain line"],
          ["Remote or thermostat not responding", "Sensor, thermostat or control board fault", "Test and replace the thermostat or board"],
        ],
      },
      {
        type: "steps",
        heading: "How an AC repair visit works",
        items: [
          { title: "Tell us the problem", text: "Call or WhatsApp with the AC type, the area and what the unit is doing. A photo of the unit helps." },
          { title: "Diagnosis", text: "The technician inspects the unit, finds the fault and explains it." },
          { title: "A clear price before work starts", text: "You approve the repair and the price before anything is fixed." },
          { title: "Repair", text: "The fault is repaired on the spot with the spares we carry, or the part is ordered if needed." },
          { title: "Test and advice", text: "We run the unit to confirm it cools, and advise how to stop the fault coming back." },
        ],
      },
      {
        type: "text",
        heading: "AC repair or AC maintenance: which do you need?",
        body: [
          "Choose AC repair when something is already wrong: the AC isn't cooling, leaks, makes noise or won't start. Choose AC service and maintenance when the unit works but you want to keep it that way, with filters, coils and drain lines cleaned before they cause a fault. If a breakdown can't wait, call our emergency AC repair line.",
          "The cost of an AC repair depends on the fault, the type of AC and whether parts are needed. See our guide to AC service and repair costs in Dubai for what affects the price.",
        ],
      },
      {
        type: "text",
        heading: "AC fixing for homes, villas, apartments and offices",
        body: [
          "We carry out AC fixing in villas and apartments across Dubai, including Palm Jumeirah, Dubai Marina, JLT, JVC, Downtown Dubai, Dubai Hills, Damac Hills, Arabian Ranches and The Greens, as well as offices and shops. Looking for AC repair near me? Tell us your area and we will arrange a visit.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does AC repair cost in Dubai?",
        a: "The cost depends on the fault, the type of AC and whether any parts are needed. Our technician inspects the unit first and gives you a clear price before starting any work, so there are no surprises. Contact us for a free quote.",
      },
      {
        q: "How quickly can you repair my AC?",
        a: "Call or WhatsApp us between 8 AM and 8 PM, any day of the week, and we'll arrange the earliest available visit. Our technicians carry common spare parts, so many repairs can be completed during the first visit. If a specific part must be ordered, we'll tell you how long it will take.",
      },
      {
        q: "Which AC brands do you repair?",
        a: "We repair all major brands and AC types, including split, window, ducted, cassette and central air conditioning systems.",
      },
      {
        q: "Why is my AC not cooling?",
        a: "Common causes are a dirty filter or coil, low refrigerant from a leak, a failed capacitor or compressor, or an outdoor unit that isn't working. A technician checks each of these to find the cause before repairing.",
      },
      {
        q: "What is the difference between AC repair and AC maintenance?",
        a: "AC repair fixes a fault that has already happened, such as no cooling, leaks or noise. AC maintenance is a scheduled service that cleans filters, coils and drain lines and checks the system so faults are less likely.",
      },
      {
        q: "Is it worth repairing an old AC?",
        a: "Often yes, when the fault is a single part such as a capacitor, fan motor or thermostat. If the compressor has failed on an old unit or repairs keep recurring, replacement may make more sense. We tell you honestly which is better.",
      },
      {
        q: "Do you repair ACs in apartments, villas and offices?",
        a: "Yes. We repair split, ducted, window and central units in apartments, villas, offices and shops across Dubai.",
      },
      {
        q: "Do you offer AC repair near me?",
        a: "We cover Dubai, including Palm Jumeirah, Dubai Marina, JLT, JVC, Downtown Dubai, Dubai Hills, Damac Hills, Arabian Ranches and The Greens. Tell us your area and we will arrange a visit.",
      },
    ],
    related: ["ac-maintenance-dubai", "ac-gas-refill-dubai", "ac-water-leak-repair-dubai"],
  },
  {
    slug: "ac-maintenance-dubai",
    name: "AC Service & Maintenance",
    h1: "AC Service & Maintenance in Dubai",
    metaTitle: "AC Maintenance & AC Service in Dubai | AC Experts Dubai",
    metaDescription:
      "AC maintenance and AC service in Dubai for homes and offices: filter and coil cleaning, gas checks and full servicing by trained technicians. Free quote.",
    keywords: [
      "ac maintenance dubai",
      "ac service dubai",
      "ac servicing dubai",
      "ac maintenance services dubai",
      "air conditioner maintenance in dubai",
      "home ac maintenance dubai",
      "ac maintenance company in dubai",
      "ac service and maintenance",
      "home ac service near me",
      "cheap ac service in dubai",
      "ac service near me",
    ],
    icon: "service_box_2.svg",
    image: { ...img.hero2, alt: "Technician servicing an air conditioner filter during AC maintenance" },
    cardText: "Regular AC servicing that keeps cooling strong, bills low and breakdowns away.",
    intro: [
      "Dubai's long summers and fine desert dust put air conditioners under heavy strain. Regular AC service and maintenance keeps your system cooling efficiently, lowers electricity bills and catches small problems before they turn into expensive breakdowns.",
      "Our AC maintenance services cover homes, villas, apartments and commercial spaces across Dubai. Every service is carried out by trained technicians using a thorough checklist, at prices designed to be affordable.",
    ],
    quickAnswer:
      "AC maintenance in Dubai is a scheduled service that cleans the filters, coils and drain line, checks the gas pressure and electrics, and tests the cooling. We recommend servicing every 3 to 4 months because of the heat and dust. For a fault that has already happened, you need AC repair instead.",
    includesTitle: "What's included in our AC service",
    includes: [
      "Cleaning or replacing air filters",
      "Cleaning the indoor evaporator coil and blower",
      "Washing the outdoor condenser coil",
      "Flushing and clearing the drain line",
      "Checking refrigerant (gas) pressure",
      "Inspecting electrical connections and capacitors",
      "Testing the thermostat and cooling performance",
      "A report of anything that needs attention",
    ],
    sections: [
      {
        heading: "Why regular air conditioner maintenance matters in Dubai",
        body: [
          "Dust builds up on filters and coils much faster here than in milder climates. A clogged system works harder, cools less and uses more electricity, and the extra strain shortens the life of the compressor.",
          "A routine service restores airflow and efficiency, improves indoor air quality and helps your unit last for years longer. For most homes in Dubai, we recommend servicing every 3 to 4 months.",
        ],
      },
      {
        heading: "Affordable AC servicing without cutting corners",
        body: [
          "Cheap AC service shouldn't mean a rushed job. We keep our prices competitive while following the same complete checklist on every visit. For regular servicing at a fixed yearly cost, ask about our annual maintenance contracts.",
        ],
      },
    ],
    extras: [
      {
        type: "table",
        heading: "What an AC service checks, part by part",
        intro: "A proper AC service in Dubai goes through every part that dust and heat affect:",
        caption: "AC parts, what we do to each and why it matters",
        columns: ["Part", "What we do", "Why it matters"],
        rows: [
          ["Air filters", "Clean or replace them", "A clogged filter restricts airflow and weakens cooling"],
          ["Indoor coil and blower", "Clean the evaporator coil and blower", "Dirt on the coil reduces cooling and causes smells"],
          ["Outdoor condenser coil", "Wash the coil", "A dirty coil makes the unit work harder"],
          ["Drain line and pan", "Flush and clear them", "A blocked drain makes the indoor unit leak"],
          ["Refrigerant gas", "Check the pressure", "Low gas points to a leak and weak cooling"],
          ["Electrical parts", "Inspect connections and capacitors", "Loose or worn parts cause tripping and breakdowns"],
          ["Thermostat and performance", "Test cooling and controls", "Confirms the unit cools as it should"],
        ],
      },
      {
        type: "steps",
        heading: "How an AC service visit works",
        items: [
          { title: "Book by call, WhatsApp or the form", text: "Tell us the number of units, the type of AC and your area." },
          { title: "The technician arrives", text: "They check each unit and note its condition before starting." },
          { title: "Clean and service", text: "Filters, coils and drain lines are cleaned, and the gas pressure and electrics are checked." },
          { title: "Test and report", text: "The unit is tested for cooling, and you get a report of anything that needs attention." },
        ],
      },
      {
        type: "text",
        heading: "Home AC service near me: what affects the price",
        body: [
          "The cost of an AC service depends on the number of units, the type of system and how much cleaning is needed, so we quote after you tell us what you have. See our guide to AC service and repair costs in Dubai for what affects the price.",
          "Looking for home AC service near me? We service split, ducted and central units in homes, villas, apartments and offices across Dubai, including Palm Jumeirah, Dubai Marina, JLT, JVC, Downtown Dubai, Dubai Hills, Damac Hills, Arabian Ranches and The Greens.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I service my AC in Dubai?",
        a: "We recommend servicing your AC every 3 to 4 months because of the heat, dust and long cooling season. Units that run all day, or homes with pets, may benefit from more frequent filter cleaning.",
      },
      {
        q: "How much does AC service cost in Dubai?",
        a: "The cost of AC servicing depends on the number of units, the type of system and the level of cleaning required. Contact us with your details and we'll give you a free, no-obligation quote.",
      },
      {
        q: "How long does an AC service take?",
        a: "A standard service for a split unit usually takes around 45 to 60 minutes. Ducted and central systems, or a deep clean, can take longer.",
      },
      {
        q: "What is included in a full AC service?",
        a: "Cleaning or replacing the filters, cleaning the indoor and outdoor coils, flushing the drain line, checking the gas pressure and electrical parts, and testing the cooling, with a report of anything that needs attention.",
      },
      {
        q: "What is the difference between AC service and AC repair?",
        a: "An AC service is routine maintenance that keeps the unit clean and working. AC repair fixes a fault that has already happened, such as no cooling, leaks or noise.",
      },
      {
        q: "Do you offer home AC service near me in Dubai?",
        a: "Yes. We service ACs in homes, villas, apartments and offices across Dubai. Tell us your area and the number of units and we will arrange a visit.",
      },
      {
        q: "Is a cheap AC service worth it?",
        a: "Only if it follows a full checklist. A cheap service that skips the coils, drain line or gas check does not prevent breakdowns. Ask what is included before you book.",
      },
      {
        q: "Do you service all AC brands?",
        a: "We service all major brands and AC types, including split, window, ducted, cassette and central systems.",
      },
    ],
    related: ["ac-cleaning-dubai", "ac-annual-maintenance-contract-dubai", "ac-gas-refill-dubai"],
  },
  {
    slug: "ac-installation-dubai",
    name: "AC Installation",
    h1: "AC Installation in Dubai",
    metaTitle: "AC Installation in Dubai | Split & Ducted AC Installers",
    metaDescription:
      "AC installation service in Dubai for split, ducted and window units: indoor and outdoor units, piping, drain lines and a leak-tested start-up. Free quote.",
    keywords: [
      "ac installation dubai",
      "ac installation company in dubai",
      "ac installation service",
      "air conditioning installation",
      "split ac installation dubai",
      "split ac install",
      "ac unit installation",
      "split ac outdoor unit fitting",
      "تركيب مكيف الهواء",
    ],
    icon: "service_box_1.svg",
    image: {
      src: "/assets/img/install/ac-installation-technician-fitting-split-unit-dubai.webp",
      alt: "AC technician fitting a new split air conditioner indoor unit on a wall in a Dubai home",
      width: 1200,
      height: 775,
    },
    quickAnswer:
      "AC installation in Dubai means fitting the indoor and outdoor units, running the copper refrigerant pipes, insulation, drain line and power connection, then vacuuming the lines, leak-testing and checking the cooling before the technician leaves. A standard split AC install usually takes 2 to 4 hours, depending on the pipe length, the wall type and where the outdoor unit goes. We install units bought from any store, and we quote before work starts, based on the type of AC and the pipe run.",
    cardText: "Neat, professional installation of split, window and ducted AC systems.",
    intro: [
      "A correctly installed air conditioner cools better, uses less power and lasts longer. Our AC installation service covers everything from a single split AC install in a bedroom to complete systems for villas and offices across Dubai.",
      "We handle AC unit installation from start to finish: choosing the right position, mounting the indoor and outdoor units, running copper pipes and drain lines, and testing the system before we leave. (تركيب مكيف الهواء في دبي)",
    ],
    includesTitle: "Our AC installation services",
    includes: [
      "Split AC installation (wall-mounted units)",
      "Split AC outdoor unit fitting and brackets",
      "Ducted and concealed AC installation",
      "Window and portable AC setup",
      "AC relocation and reinstallation",
      "Copper piping, insulation and drain lines",
      "Gas charging and leak testing",
      "Removal and disposal of old units",
    ],
    sections: [
      {
        heading: "Choosing the right AC for your space",
        body: [
          "An oversized unit cycles on and off and fails to remove humidity, while an undersized one runs constantly and still can't keep up. Our technicians look at the room size, sun exposure and usage to recommend the right capacity and type of system.",
        ],
      },
      {
        heading: "Split AC installation done properly",
        body: [
          "Most cooling problems in new units come from poor installation: badly sloped drain lines, unsealed pipe joints or an outdoor unit placed where it can't release heat. We follow manufacturer guidelines, vacuum the lines before charging and pressure-test for leaks, so your new AC performs as it should from day one. Regular servicing every few months keeps it that way.",
        ],
      },
    ],
    extras: [
      {
        type: "cards",
        heading: "What goes into a proper AC installation",
        intro: "A new unit performs only as well as the installation behind it. These are the parts of the job that decide how it cools:",
        items: [
          { icon: "fa-ruler-combined", title: "Site check and sizing", text: "Room size, sun exposure and use decide the type and capacity, so the unit is neither oversized nor undersized." },
          { icon: "fa-screwdriver-wrench", title: "Secure mounting", text: "The indoor unit goes on a level plate and the outdoor unit on proper brackets or a slab, where it can release heat." },
          { icon: "fa-wrench", title: "Copper pipes and insulation", text: "Pipes are run, joined and insulated so refrigerant stays in and the lines do not sweat." },
          { icon: "fa-droplet", title: "Drain line with a slope", text: "A drain that falls the right way takes condensate away, instead of dripping from the indoor unit." },
          { icon: "fa-gauge-high", title: "Vacuum and leak test", text: "The lines are vacuumed before the gas goes in and pressure-tested, so the unit starts without leaks or moisture." },
          { icon: "fa-bolt", title: "Power and final test", text: "The power connection is checked and the unit is run to confirm cooling, airflow and drainage before handover." },
        ],
      },
      {
        type: "table",
        heading: "Which type of AC should you install?",
        intro: "Each type is installed differently. This is how they compare:",
        caption: "AC types, where they are used and how they are installed",
        columns: ["AC type", "Best for", "How it is installed"],
        rows: [
          ["Wall-mounted split", "Bedrooms, majlis, studies and single rooms", "Indoor unit on the wall, outdoor unit on a bracket or slab, joined by copper pipes and a drain line"],
          ["Ducted or concealed split", "Larger open areas, or where you want a clean ceiling", "Unit above a false ceiling with ducts and diffusers; needs ceiling access and planning"],
          ["Window AC", "Small rooms and simple, low-cost cooling", "Fitted into a wall or window opening; the simplest installation"],
          ["Portable AC", "Temporary cooling where fixing a unit is not possible", "Needs a window or vent for the hot-air hose; set up and tested on site"],
          ["Central AC", "Large villas and buildings", "Designed and fitted as a system; handled by our central AC team"],
        ],
      },
      {
        type: "steps",
        heading: "How an AC installation works",
        items: [
          { title: "Tell us about the room", text: "Call, WhatsApp or send the form with the room size, the AC type you have in mind and a photo of the wall and outdoor unit position." },
          { title: "Agree the type and position", text: "The technician confirms the capacity, the position of the indoor and outdoor units and the pipe route, and we quote before work starts." },
          { title: "Mount the units", text: "The indoor unit goes on its mounting plate and the outdoor unit on its brackets or slab." },
          { title: "Run pipes, drain and power", text: "Copper pipes are run and insulated, the drain line is set to fall away from the unit, and the power connection is made." },
          { title: "Vacuum, leak-test and charge", text: "The lines are vacuumed, pressure-tested for leaks and charged with gas." },
          { title: "Test and hand over", text: "We run the unit, check the cooling and the drain, and show you how to use it. Old units can be removed on request." },
        ],
      },
      {
        type: "gallery",
        heading: "AC installation in Dubai: indoor units, outdoor units and pipework",
        images: [
          { src: "/assets/img/install/split-ac-indoor-unit-installation-on-wall-dubai.webp", alt: "Installer fitting a new split AC indoor unit on a wall in a Dubai apartment", caption: "Fitting a split AC indoor unit", width: 900, height: 900 },
          { src: "/assets/img/install/outdoor-ac-unit-mounted-on-bracket-dubai.webp", alt: "Outdoor AC unit being mounted on a steel bracket during installation in Dubai", caption: "Mounting an outdoor unit on its bracket", width: 900, height: 900 },
          { src: "/assets/img/install/copper-ac-pipework-insulation-installation-dubai.webp", alt: "Technician wrapping insulation around copper AC refrigerant pipes during installation", caption: "Insulating copper refrigerant pipes", width: 900, height: 900 },
          { src: "/assets/img/install/outdoor-ac-condenser-unit-on-rooftop-slab-dubai.webp", alt: "Outdoor AC condenser unit sitting on a concrete slab on a Dubai rooftop", caption: "An outdoor unit on a slab with room to release heat", width: 900, height: 900 },
        ],
      },
      {
        type: "text",
        heading: "Before you book an AC installation in Dubai",
        body: [
          "Three things are worth checking first. Some buildings and communities need approval from the landlord or building management before an outdoor unit is fitted or moved, so ask before the visit. Check that there is a power point near the indoor unit, or tell us and we can advise on a dedicated one. And decide whether you want your old unit taken away, so we plan the time for it.",
          "We install split, ducted and window AC in villas, apartments and offices in Palm Jumeirah, Downtown Dubai, Arabian Ranches, Dubai Marina, Damac Hills, Dubai Hills, JVC, JLT and The Greens. Tell us the area and the type of AC when you call, and we will confirm a visit time and a quote.",
        ],
      },
    ],
    faqs: [
      {
        q: "How long does a split AC installation take?",
        a: "A standard split AC install usually takes 2 to 4 hours, depending on the pipe length, wall type and where the outdoor unit is fitted.",
      },
      {
        q: "Can you install an AC I bought myself?",
        a: "Yes. We install units purchased from any store or brand and make sure they're set up and tested correctly.",
      },
      {
        q: "Do you remove old AC units?",
        a: "Yes, we can remove your old air conditioner, install the new one in the same place or a better position, and take the old unit away.",
      },
      {
        q: "How much does AC installation cost in Dubai?",
        a: "The price depends on the type of AC, the number of units, the pipe length, the wall type, where the outdoor unit is fitted and extras such as a new power point or removing the old unit. We give a free quote before any work starts. Send a photo of the wall and the outdoor unit position on WhatsApp for a quicker quote.",
      },
      {
        q: "Can you advise on which AC to buy before I install?",
        a: "Yes. Tell us the room size and how it is used, and we will recommend the type and capacity before you buy, so you do not end up with a unit that is too big or too small.",
      },
      {
        q: "Do I need landlord or building approval for an AC installation?",
        a: "Some buildings and communities require approval before an outdoor unit is fitted or moved, often to protect the look of the building. Check with your landlord or building management first. Our technician can confirm the proposed position of the unit for your request.",
      },
      {
        q: "Do you install AC in offices and commercial buildings?",
        a: "Yes. Our technicians install split and ducted systems in offices, shops and other commercial spaces. Share the number of rooms and a few photos or a floor plan, and we will arrange a site visit and a quote.",
      },
      {
        q: "Do you offer AC installation near me in Dubai?",
        a: "Yes. We install split, ducted and window AC across Dubai, including Palm Jumeirah, Dubai Marina, JLT, JVC, Downtown Dubai, Dubai Hills, Damac Hills, Arabian Ranches and The Greens. Tell us your area and the type of AC and we will arrange a visit.",
      },
      {
        q: "Can you install a new AC urgently if mine has failed?",
        a: "If your unit can't be repaired, call or WhatsApp us and we will quote for a replacement and arrange the installation. Send a photo of the unit, the wall and the outdoor unit position so we can advise on the type and price.",
      },
      {
        q: "What should I prepare before the technician arrives?",
        a: "Clear the area under the indoor unit position, make sure the technician can reach the outdoor unit position, check there is a power point nearby, and confirm any building approval. Tell us if you want the old unit removed.",
      },
    ],
    related: ["split-ac-services-dubai", "ac-maintenance-dubai", "hvac-services-dubai"],
  },
  {
    slug: "ac-cleaning-dubai",
    name: "AC Cleaning",
    h1: "AC Cleaning Services in Dubai",
    metaTitle: "AC Cleaning Services Dubai | Coil, Filter & Deep Cleaning",
    metaDescription:
      "AC cleaning services in Dubai: coil, filter, blower and drain cleaning for split, ducted and window ACs in homes and offices. Book a technician today.",
    keywords: [
      "ac cleaning dubai",
      "ac cleaning services dubai",
      "ac coil cleaning dubai",
      "ac filter replacement service dubai",
      "ac filter cleaning at home",
      "hvac cleaning service",
      "ac cleaning service near me dubai",
    ],
    icon: "service_box_3.svg",
    image: { ...img.hero3, alt: "Technician deep cleaning an AC unit's coils and filters" },
    cardText: "Deep cleaning of coils, filters and vents for fresher air and lower energy bills.",
    intro: [
      "Dust, sand and humidity mean air conditioners in Dubai get dirty fast. A professional AC cleaning removes the dirt, mould and bacteria that build up inside your unit, so you breathe cleaner air and your system cools more efficiently.",
      "Our AC cleaning services are carried out at your home or office with minimal mess. We protect your furniture and floors, clean every part of the system and leave it running fresh.",
    ],
    includesTitle: "Our AC cleaning services",
    includes: [
      "AC coil cleaning (indoor evaporator and outdoor condenser)",
      "AC filter cleaning at home and filter replacement",
      "Blower wheel and fan cleaning",
      "Drain pan and drain line cleaning",
      "Vent, grille and diffuser cleaning",
      "Anti-bacterial treatment to reduce odours",
      "Ducted and HVAC cleaning service for larger systems",
    ],
    sections: [
      {
        heading: "Why AC coil cleaning makes a difference",
        body: [
          "Dirty coils can't absorb or release heat properly, so your AC runs longer to reach the same temperature and uses more electricity. Cleaning the coils restores that heat transfer, often making a noticeable difference to both cooling and your DEWA bill.",
        ],
      },
      {
        heading: "Signs your AC needs cleaning",
        body: [
          "Musty smells, weak airflow, visible dust around the vents, water leaks indoors or allergy symptoms that get worse at home are all signs the system needs attention. If it's been more than three or four months since the last clean, it's time to book.",
        ],
      },
    ],
    extras: [
      {
        type: "steps",
        heading: "How our AC cleaning works",
        items: [
          {
            title: "Check and protect",
            text: "We run the unit first to note any leaks, noises or weak airflow, then cover the floor and furniture below the indoor unit.",
          },
          {
            title: "Filters and panels",
            text: "Filters and front panels come off and are washed. Damaged or disposable filters are replaced.",
          },
          {
            title: "Coil and blower",
            text: "The indoor coil and blower wheel are cleaned to remove the dust, grease and mould that a filter wash does not reach.",
          },
          {
            title: "Drain pan and drain line",
            text: "We clean the drain pan and flush the drain line so condensation flows away freely instead of dripping into the room.",
          },
          {
            title: "Outdoor unit",
            text: "The condenser coil outside is cleaned of sand and dust so the unit can release heat properly.",
          },
          {
            title: "Test and advise",
            text: "We switch the system back on, check the airflow and drainage, and tell you if anything else needs attention.",
          },
        ],
      },
      {
        type: "table",
        heading: "AC cleaning by type of unit",
        caption: "What we clean on each type of air conditioner",
        columns: ["Type of AC", "What we clean", "Good to know"],
        rows: [
          [
            "Split AC",
            "Filters, indoor coil, blower, drain pan, outdoor coil",
            "The most common type in Dubai apartments and villa bedrooms.",
          ],
          [
            "Ducted or concealed unit",
            "Filters, coil, blower, drain tray, supply and return grilles",
            "The unit sits above the false ceiling, so we need access through a ceiling panel.",
          ],
          [
            "Fan coil unit (FCU)",
            "Filter, coil, blower, drain tray",
            "Usual in towers on district cooling, where there is no outdoor unit.",
          ],
          [
            "Cassette AC",
            "Filters, coil, drain pan, louvres",
            "Often found in offices, shops and larger living rooms.",
          ],
          [
            "Window AC",
            "Filters, coils, fan, casing",
            "Cleaned in place where the unit can be reached safely.",
          ],
        ],
      },
      {
        type: "text",
        heading: "Filter cleaning or a full deep clean?",
        body: [
          "Washing the filters every few weeks in summer is worth doing yourself, but a filter only catches part of the dust. Fine dirt still reaches the coil and the blower, and mould grows in a damp drain pan. A professional clean reaches those parts, which is why it makes a much bigger difference to airflow, smell and running costs.",
          "If your home has ducted AC, the ducts themselves collect dust as well. That is a separate job, covered by our AC duct cleaning service.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should I get my AC cleaned in Dubai?",
        a: "Filters should be cleaned every few weeks during heavy use, and a full professional AC cleaning is recommended every 3 to 4 months. An annual maintenance contract makes it easy to keep on schedule.",
      },
      {
        q: "Do you replace AC filters?",
        a: "Yes. We clean reusable filters and replace damaged or disposable filters as part of our AC filter replacement service.",
      },
      {
        q: "Will AC cleaning make a mess in my home?",
        a: "No. Our technicians cover the area around the unit and use proper cleaning equipment to collect water and dirt, leaving your home clean.",
      },
      {
        q: "How long does AC cleaning take?",
        a: "It depends on the type and number of units and how easy they are to reach. We give you an estimate when you book, and ducted units above a ceiling take longer than wall-mounted splits.",
      },
      {
        q: "Do you clean the outdoor unit too?",
        a: "Yes. A full AC cleaning covers the outdoor condenser coil as well as the indoor unit, because a dusty condenser makes the whole system work harder.",
      },
      {
        q: "Can AC cleaning help with allergies?",
        a: "Cleaning removes dust and mould from inside the unit that would otherwise be blown back into the room, and many people notice the air feels fresher. It is not a medical treatment, so speak to a doctor about allergy symptoms.",
      },
    ],
    related: ["ac-duct-cleaning-dubai", "ac-maintenance-dubai", "ac-annual-maintenance-contract-dubai"],
  },
  {
    slug: "ac-duct-cleaning-dubai",
    name: "AC Duct Cleaning",
    h1: "AC Duct Cleaning in Dubai",
    metaTitle: "AC Duct Cleaning Dubai | Duct & Vent Cleaning Service",
    metaDescription:
      "AC duct cleaning in Dubai for ducted, concealed and central AC. Ducts, vents, grilles and diffusers cleaned in villas, apartments and offices. Free quote.",
    keywords: [
      "ac duct cleaning dubai",
      "ac duct cleaning",
      "air duct cleaning",
      "air conditioner duct cleaning",
      "duct and vent cleaning",
      "ac duct cleaning company in dubai",
      "ac duct cleaning services dubai",
      "ac vent cleaning dubai",
    ],
    icon: "service_box_3.svg",
    image: {
      src: "/assets/img/duct/ac-duct-cleaning-technician-inspecting-ductwork-dubai.webp",
      alt: "Technician inspecting insulated AC ductwork above a ceiling in Dubai before duct cleaning",
      width: 1200,
      height: 798,
    },
    quickAnswer:
      "AC duct cleaning removes the dust that settles inside the ducts, ceiling diffusers and grilles of a ducted, concealed or central AC system. A technician cleans the supply and return ducts, takes down and washes the diffusers and grilles, and checks the indoor unit's filters and drain on the same visit. It only applies to systems with ducts: a wall-mounted split has none and needs an AC cleaning instead. The price depends on the size of the system and the number of vents, so we quote before any work starts.",
    cardText: "Ducts, vents, grilles and diffusers cleaned so cleaner air reaches every room.",
    intro: [
      "In a ducted or central AC system, the air for every room travels through the same ductwork. Over months, Dubai's fine dust and sand settle inside it, and each time the AC starts some of that dust is blown back into your rooms.",
      "Our AC duct cleaning service cleans the ductwork, the supply and return grilles and the ceiling diffusers, and checks the indoor unit's filters and drain on the same visit. It suits ducted splits, concealed units and central systems in villas, apartments and offices.",
    ],
    includesTitle: "What AC duct cleaning includes",
    includes: [
      "Supply and return duct cleaning",
      "Ceiling diffuser and grille removal and cleaning",
      "Return air grille and filter cleaning",
      "Indoor unit filter check and cleaning",
      "Drain tray and condensate drain check",
      "Floors and furniture covered while we work",
    ],
    sections: [
      {
        heading: "AC duct cleaning vs AC cleaning",
        body: [
          "A regular AC cleaning service cleans the unit itself: the coils, filters, blower and drain. Duct cleaning deals with the air path from the unit to each room. In a ducted system both matter, because a clean unit still pushes air through dusty ducts. Many customers book duct cleaning together with an AC cleaning or AC maintenance visit.",
        ],
      },
      {
        heading: "Why ducts get dusty quickly in Dubai",
        body: [
          "Sand and dust enter through return grilles, gaps in ceiling voids and every time doors and windows open. Coastal humidity in areas like Dubai Marina, JBR and Palm Jumeirah helps dust stick to duct surfaces, and nearby construction raises dust levels further. That is why ducted systems in Dubai usually need cleaning more often than general guidance from other countries suggests.",
        ],
      },
    ],
    extras: [
      {
        type: "cards",
        heading: "Signs your AC ducts need cleaning",
        intro: "You do not need to open a duct to know when it is time. These are the signs Dubai customers call us about most:",
        items: [
          { icon: "fa-wind", title: "Dust when the AC starts", text: "A puff of dust from the vents when the system switches on means loose dust is travelling through the ducts." },
          { icon: "fa-triangle-exclamation", title: "Grey or black marks", text: "Dark streaks around ceiling diffusers and grilles show air carrying dust past the same spot day after day." },
          { icon: "fa-smog", title: "A stale or musty smell", text: "A smell that appears when the AC runs, and is not coming from the drain or the filters, often points to the ductwork." },
          { icon: "fa-temperature-low", title: "Rooms that stay warm", text: "A room at the end of a duct run that never cools like the others may have restricted airflow. A technician checks the cause." },
          { icon: "fa-house", title: "Moving in or after works", text: "A new tenancy, or building work nearby or inside, leaves dust in the ducts. Nobody may know when they were last cleaned." },
          { icon: "fa-broom", title: "Years since the last clean", text: "Ducted systems in Dubai collect dust steadily. If you cannot remember the last cleaning, it is worth a look." },
        ],
      },
      {
        type: "table",
        heading: "Does your AC need duct cleaning?",
        intro: "Only systems with ducts need it. Find your type in the table.",
        caption: "Which service suits each type of AC system",
        columns: ["AC system", "Has ducts and vents?", "What to book"],
        rows: [
          ["Wall-mounted split", "No", "AC cleaning"],
          ["Ducted split (unit above the ceiling, vents in each room)", "Yes", "AC duct cleaning"],
          ["Concealed split with ceiling grilles", "Yes", "AC duct cleaning"],
          ["Central AC with ducts and diffusers", "Yes", "AC duct cleaning"],
          ["Ceiling cassette (square panel in the ceiling)", "Usually no long ducts", "AC cleaning"],
        ],
      },
      {
        type: "steps",
        heading: "How an AC duct cleaning visit works",
        items: [
          { title: "Book and agree the scope", text: "Call, WhatsApp or send the form. We confirm a time and the number of vents. The AC is switched off while we work." },
          { title: "Inspect the system", text: "The technician checks the system type, the access points and the condition of the diffusers, grilles and filters." },
          { title: "Protect your home", text: "Floors and furniture under each vent are covered before any panel is taken down." },
          { title: "Clean ducts, diffusers and grilles", text: "Dust is loosened and removed from the supply and return ducts. Diffusers and grilles come down, are washed and are refitted." },
          { title: "Check filters and drain", text: "The indoor unit's filters and drain are checked and cleaned on the same visit, so the whole air path is done at once." },
          { title: "Test and advise", text: "We run the system, check the airflow and tell you how often to book again based on what we found." },
        ],
      },
      {
        type: "gallery",
        heading: "Duct, vent and diffuser cleaning in Dubai",
        images: [
          { src: "/assets/img/duct/ceiling-ac-diffuser-brush-cleaning-dubai.webp", alt: "Ceiling AC diffuser being brushed clean during duct cleaning in Dubai", caption: "Brushing dust off a ceiling diffuser", width: 900, height: 900 },
          { src: "/assets/img/duct/ac-diffuser-panel-removed-for-cleaning-dubai.webp", alt: "AC ceiling diffuser panel removed and held up for cleaning on a Dubai duct cleaning job", caption: "A diffuser panel taken down for washing", width: 900, height: 900 },
          { src: "/assets/img/duct/clean-square-ceiling-ac-diffuser-dubai.webp", alt: "Square ceiling AC diffuser after cleaning in a Dubai property", caption: "A square ceiling diffuser after cleaning", width: 900, height: 900 },
          { src: "/assets/img/duct/insulated-ac-duct-pipework-ceiling-shaft-dubai.webp", alt: "Insulated AC duct pipework in a ceiling shaft in a Dubai building", caption: "Insulated duct pipework in a ceiling shaft", width: 900, height: 900 },
        ],
      },
      {
        type: "text",
        heading: "AC duct cleaning across Dubai",
        body: [
          "We clean AC ducts, vents and diffusers in villas, apartments and offices in Palm Jumeirah, Downtown Dubai, Arabian Ranches, Dubai Marina, Damac Hills, Dubai Hills, JVC, JLT and The Greens. Tell us the area and the type of AC when you call, and we will confirm a visit time and a quote.",
        ],
      },
    ],
    faqs: [
      {
        q: "How often should AC ducts be cleaned in Dubai?",
        a: "It depends on dust levels, construction nearby and how much the AC runs. Book a cleaning when you move in, whenever you see dust from the vents or notice a musty smell, and ask our technician for a schedule based on what they find.",
      },
      {
        q: "Do apartments need duct cleaning?",
        a: "Yes, if the apartment has a ducted or concealed AC system, which many Dubai apartments do. The ducts and diffusers collect dust in the same way as in a villa.",
      },
      {
        q: "Do I need to leave the property during duct cleaning?",
        a: "Usually not. We work room by room and cover floors and furniture. The AC needs to be switched off while we work, so we agree the timing with you in advance.",
      },
      {
        q: "Can duct cleaning be combined with AC servicing?",
        a: "Yes. Combining duct cleaning with an AC cleaning or maintenance visit means the unit and the air path are both clean, which gives the biggest improvement in airflow and air quality.",
      },
      {
        q: "How much does AC duct cleaning cost in Dubai?",
        a: "The price depends on the size of the property, the number of vents and diffusers, and whether the system is a ducted split or a central AC. We give a free quote before any work starts. Call or WhatsApp us with the number of rooms and the type of AC for a quicker quote.",
      },
      {
        q: "Does a wall-mounted split AC need duct cleaning?",
        a: "No. A wall-mounted split has no ducts, so there is nothing to clean in the air path. What it needs is an AC cleaning of the coils, filters, blower and drain.",
      },
      {
        q: "How do I know if my AC is ducted?",
        a: "If the cooling comes out of grilles or diffusers in the ceiling, with the main unit hidden above a ceiling or in a cupboard, the system is ducted or concealed. A unit mounted high on the wall with a visible front panel is a standard split without ducts.",
      },
      {
        q: "How long does AC duct cleaning take?",
        a: "It depends on the number of ducts and vents. The technician gives you an estimate once they have seen the system and the access to it.",
      },
      {
        q: "Will duct cleaning fix allergies or asthma?",
        a: "Cleaning removes dust and debris from the ducts and vents, which can reduce the dust blown into your rooms. It is not a medical treatment and we do not promise health results. If someone at home has asthma or allergies, speak to their doctor as well.",
      },
    ],
    related: ["ac-cleaning-dubai", "central-ac-chiller-services-dubai", "ac-maintenance-dubai"],
  },
  {
    slug: "ac-gas-refill-dubai",
    name: "AC Gas Filling",
    h1: "AC Gas Refill & AC Gas Filling in Dubai",
    metaTitle: "AC Gas Refill Dubai | AC Gas Refilling & Leak Repair",
    metaDescription:
      "AC gas refill in Dubai: leak check, vacuum and recharge with the right refrigerant for split, window and ducted ACs. Call or WhatsApp +971 52 440 9422.",
    keywords: [
      "ac gas refill",
      "ac gas refilling",
      "gas refill in ac",
      "ac refill gas",
      "ac refilling gas",
      "ac gas top up dubai",
      "ac gas filling",
      "ac gas filling near me",
      "home ac gas refill",
      "a c gas refill",
      "ac gas refill dubai",
    ],
    icon: "service_box_2.svg",
    image: { ...img.about, alt: "Technician checking AC refrigerant gas pressure with gauges" },
    cardText: "Leak detection and correct refrigerant gas refill to bring back cold air.",
    intro: [
      "If your AC runs but the air isn't cold, low refrigerant gas is one of the most common causes. Our AC gas filling service checks your system's pressure, finds out why the gas is low and refills it to the manufacturer's specification.",
      "We provide home AC gas refill and air conditioner gas filling for split, window and ducted units, and gas charging for commercial systems across Dubai.",
    ],
    quickAnswer:
      "An AC gas refill restores the refrigerant your air conditioner needs to cool. Because an AC is a sealed system, low gas almost always means a leak, so a proper gas refill starts with a pressure check and leak test, then the leak is repaired, the system is vacuumed and recharged with the correct refrigerant, and the cooling is tested.",
    includesTitle: "Our AC gas refill service includes",
    includes: [
      "Refrigerant pressure check",
      "Leak detection on pipes, joints and coils",
      "Repair of leaking joints and flare nuts",
      "Vacuuming the system before recharging",
      "Gas filling with the correct refrigerant type",
      "Cooling performance test after refill",
    ],
    sections: [
      {
        heading: "Why we check for leaks before filling gas",
        body: [
          "An air conditioner is a sealed system, so it shouldn't lose gas in normal use. If the level is low, there's almost always a leak. Simply topping up without fixing the leak means paying for another refill soon. We locate and repair the leak first, so the refill lasts.",
        ],
      },
      {
        heading: "Signs your AC needs a gas refill",
        body: [
          "Warm or only slightly cool air, ice forming on the indoor coil or copper pipes, a hissing sound, or an AC that runs constantly without reaching the set temperature can all point to low refrigerant. Dirty filters and coils can cause similar symptoms, so we check those too and recommend coil cleaning if needed.",
        ],
      },
    ],
    extras: [
      {
        type: "steps",
        heading: "How AC gas refilling works",
        intro: "A gas refill done properly is more than connecting a cylinder. These are the steps our technician follows on every AC gas refilling job.",
        items: [
          { title: "Check the cooling and pressure", text: "We measure the air temperature at the indoor unit and connect gauges to read the system pressure, so we know whether the gas is really low." },
          { title: "Find the leak", text: "We test the flare nuts, joints, copper pipes and coils, the places where refrigerant usually escapes, and show you where the leak is." },
          { title: "Repair the leak", text: "Leaking flare joints are remade and damaged pipe sections repaired, so the new gas stays in the system." },
          { title: "Vacuum the system", text: "Where the system has been opened, we vacuum it to remove air and moisture, which would otherwise reduce cooling and damage the compressor." },
          { title: "Recharge with the correct refrigerant", text: "We fill the refrigerant type shown on your unit's rating plate to the manufacturer's specification, not by guesswork." },
          { title: "Test and hand over", text: "We run the AC, check the pressures and the air temperature again, and explain what we found and what we did." },
        ],
      },
      {
        type: "table",
        heading: "Low gas or something else?",
        intro: "Several faults feel like low gas. We check all of them before refilling, so you only pay for what your AC needs.",
        caption: "Common symptoms and what can cause them",
        columns: ["What you notice", "Can be low gas?", "Other common causes we check"],
        rows: [
          ["Air is not cold enough", "Yes", "Dirty filters or coil, outdoor unit blocked or in direct heat"],
          ["Ice on the indoor coil or copper pipes", "Yes", "Blocked filter, weak indoor fan, dirty coil"],
          ["Outdoor unit runs but the room stays warm", "Yes", "Faulty capacitor, compressor or outdoor fan motor"],
          ["Hissing or bubbling sound", "Often a leak", "Normal refrigerant flow sound at start-up"],
          ["Water dripping from the indoor unit", "Sometimes", "Blocked drain line, dirty coil"],
        ],
      },
      {
        type: "text",
        heading: "Refrigerant types we work with",
        body: [
          "The refrigerant type is printed on your unit's rating plate. Most newer split ACs in Dubai use R410A or R32, while some older units still use R22, which is being phased out internationally. Refrigerants can't be mixed, so we always fill the exact type your system was designed for.",
          "If your older R22 unit keeps losing gas, we will tell you honestly whether repairing it makes sense or whether a replacement and new AC installation is the better long-term choice.",
        ],
      },
      {
        type: "text",
        heading: "AC gas refill near me in Dubai",
        body: [
          "We carry out AC gas refills across Dubai, including Dubai Marina, JLT, JVC, Downtown Dubai, Business Bay, Palm Jumeirah, Dubai Hills, Arabian Ranches and Al Barsha. Tell us your area and the type of AC, and send a photo of the rating plate if you can, so the technician brings the right refrigerant.",
          "If your AC has stopped completely in the heat, our emergency AC repair team is available from 8 AM to 8 PM, seven days a week. For the factors that decide the price of a gas refill, see our guide to AC service costs.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I know if my AC needs gas?",
        a: "Common signs are weak or warm airflow, ice on the pipes or coil, and the unit running for long periods without cooling the room. A technician can confirm by checking the system pressure.",
      },
      {
        q: "How often does an AC need a gas refill?",
        a: "A healthy AC shouldn't need regular gas refills. If yours needs gas often, it has a leak that our AC repair team should fix.",
      },
      {
        q: "Do you refill all refrigerant types?",
        a: "We work with the common refrigerants used in residential and commercial AC systems, and always use the type specified for your unit.",
      },
      {
        q: "How much does an AC gas refill cost in Dubai?",
        a: "It depends on the type and size of the unit, the refrigerant it uses, and whether a leak needs repairing first. The technician checks the system and tells you the price before any work starts.",
      },
      {
        q: "Is it safe to keep running my AC with low gas?",
        a: "It is better not to. With low refrigerant the AC runs longer without cooling, coils can freeze, and the compressor can overheat, which turns a gas refill into a much bigger repair.",
      },
      {
        q: "Can I refill AC gas myself?",
        a: "No. A gas refill needs pressure gauges, leak testing, a vacuum pump and the correct refrigerant, and refrigerant must be handled by a trained technician. Overfilling or using the wrong gas can damage the compressor.",
      },
      {
        q: "How long does an AC gas refill take?",
        a: "A straightforward refill on a split AC is usually done in one visit. If a leak has to be found and repaired, or the system needs vacuuming, it takes longer, and we tell you before we start.",
      },
      {
        q: "What is the difference between AC gas filling and AC gas top-up?",
        a: "A top-up adds gas to a system that still has some, while a full gas filling recharges a system after a leak repair or after it has been emptied. In both cases we find and fix the leak first, so the gas stays in.",
      },
    ],
    related: ["ac-repair-dubai", "ac-water-leak-repair-dubai", "split-ac-services-dubai", "emergency-ac-repair-dubai"],
  },
  {
    slug: "split-ac-services-dubai",
    name: "Split AC Services",
    h1: "Split AC Repair, Service & Maintenance in Dubai",
    metaTitle: "Split AC Repair & Service Dubai | Split AC Maintenance",
    metaDescription:
      "Split AC repair, service and maintenance in Dubai. Cleaning, gas refill, outdoor unit fitting and fault repair for all split AC brands. Book now.",
    keywords: [
      "split ac repair dubai",
      "split ac service dubai",
      "split ac maintenance dubai",
      "split ac installation dubai",
      "split ac outdoor unit fitting",
    ],
    icon: "feature_card_3.svg",
    image: { ...img.hero1, alt: "Split AC indoor unit being serviced by a technician" },
    cardText: "Repair, servicing and maintenance for wall-mounted split AC units of every brand.",
    intro: [
      "Split air conditioners are the most common type in Dubai apartments and villas. Our split AC services cover everything they need: routine servicing, deep cleaning, gas refills, repairs and outdoor unit fitting.",
      "Whether one bedroom unit has stopped cooling or you need every split AC in the house serviced before summer, our technicians get it done quickly and neatly.",
    ],
    includesTitle: "Split AC services we offer",
    includes: [
      "Split AC repair for cooling, noise and leak problems",
      "Split AC service and filter cleaning",
      "Split AC maintenance and coil deep cleaning",
      "Indoor unit drain and pump repair",
      "Outdoor unit fitting, brackets and relocation",
      "Gas leak detection and refill",
      "PCB, sensor and remote control faults",
    ],
    sections: [
      {
        heading: "Common split AC problems in Dubai",
        body: [
          "The issues we see most often are water dripping from the indoor unit due to a blocked drain, weak cooling from dirty coils or low gas, and outdoor units that overheat in direct sun. Most of these are quick to fix when caught early.",
        ],
      },
      {
        heading: "Split AC maintenance keeps every room comfortable",
        body: [
          "Because each split unit serves its own room, one neglected unit can leave part of your home uncomfortable. Servicing all units together every few months keeps cooling even and helps prevent mid-summer breakdowns.",
        ],
      },
    ],
    extras: [
      {
        type: "cards",
        heading: "Split AC faults we repair",
        items: [
          {
            icon: "fa-temperature-low",
            title: "Weak cooling",
            text: "Dirty coils, low gas, a failing capacitor or a faulty temperature sensor.",
          },
          {
            icon: "fa-droplet",
            title: "Water dripping indoors",
            text: "A blocked drain line, a full drain pan or an indoor unit that is not level.",
          },
          {
            icon: "fa-fan",
            title: "Noisy fans",
            text: "Worn fan motors, a dirty blower wheel or loose parts in the indoor or outdoor unit.",
          },
          {
            icon: "fa-bolt",
            title: "Won't start or keeps tripping",
            text: "PCB faults, failed capacitors, loose wiring or a problem with the remote or receiver.",
          },
          {
            icon: "fa-smog",
            title: "Bad smell",
            text: "Mould and dirt on the coil, blower or drain pan, usually fixed with a deep clean.",
          },
          {
            icon: "fa-gauge-high",
            title: "Outdoor unit overheating",
            text: "A dusty condenser, direct sun or too little space around the unit for air to flow.",
          },
        ],
      },
      {
        type: "text",
        heading: "How a split AC works",
        body: [
          "A split AC has two halves. The indoor unit on the wall blows room air across a cold coil, which takes the heat and moisture out of it. Refrigerant carries that heat through copper pipes to the outdoor unit, where the compressor and condenser coil release it outside.",
          "The moisture removed from the air drips into a drain pan and runs away through a drain pipe. Most split AC problems come from one of these parts: a dirty coil, a blocked drain, a refrigerant leak or a fault in the outdoor unit's electrics.",
        ],
      },
      {
        type: "steps",
        heading: "What a split AC service includes",
        items: [
          {
            title: "Filters",
            text: "We remove, wash and refit the filters, or replace them if they are damaged.",
          },
          {
            title: "Indoor coil and blower",
            text: "The coil and blower wheel are cleaned so air passes through freely.",
          },
          {
            title: "Drain",
            text: "We flush the drain pan and line to prevent leaks.",
          },
          {
            title: "Outdoor unit",
            text: "The condenser coil is cleaned and the fan checked.",
          },
          {
            title: "Gas and electrics",
            text: "We check the gas pressure, the electrical connections and the capacitor.",
          },
          {
            title: "Test",
            text: "The unit is run and the air temperature at the indoor unit is checked.",
          },
        ],
      },
      {
        type: "text",
        heading: "Outdoor unit placement in Dubai",
        body: [
          "Outdoor units on balconies and roofs sit in strong sun for much of the year, and they need open space around them to push hot air away. A unit boxed in behind a screen or squeezed into a corner keeps breathing its own hot air and has to work harder.",
          "When we fit or relocate an outdoor unit, we use a secure bracket, keep the pipe run as short as the space allows, and check for leaks and correct gas pressure after the move.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is my split AC leaking water inside?",
        a: "Usually the drain line or drain pan is blocked with dust and algae, or the unit isn't level. Cleaning the drain and checking the installation normally solves it.",
      },
      {
        q: "Can you move my split AC outdoor unit?",
        a: "Yes. We relocate and refit outdoor units, including new brackets, piping and a gas check after the move.",
      },
      {
        q: "How often should a split AC be serviced?",
        a: "Every 3 to 4 months in Dubai, with filters cleaned more often during peak summer.",
      },
      {
        q: "Do you repair all split AC brands?",
        a: "Yes. Our technicians work on the split AC brands commonly sold in the UAE, and we tell you if a part has to be ordered before we start.",
      },
      {
        q: "Should I repair or replace an old split AC?",
        a: "If the repair is small, repairing usually makes sense. If an older unit needs a major part such as a compressor, or keeps breaking down, replacement can cost less over time. We give you both options with prices so you can decide.",
      },
    ],
    related: ["ac-installation-dubai", "ac-repair-dubai", "ac-cleaning-dubai"],
  },
  {
    slug: "central-ac-chiller-services-dubai",
    name: "Central AC & FCU",
    h1: "Central AC & FCU Maintenance in Dubai",
    metaTitle: "Central AC Maintenance, Repair & Replacement Dubai | FCU",
    metaDescription:
      "Central AC maintenance, repair and replacement in Dubai: ducted systems, AHUs and FCUs for villas, offices and buildings. Free quote before any work.",
    keywords: [
      "central ac maintenance",
      "fcu maintenance dubai",
      "air central air conditioning",
      "central ac repair dubai",
      "ducted ac maintenance dubai",
      "central ac replacement dubai",
    ],
    icon: "feature_card_1.svg",
    image: { ...img.hero2, alt: "Technician maintaining a central air conditioning system" },
    cardText: "Maintenance and repair for ducted central AC, AHUs and fan coil units (FCUs).",
    intro: [
      "Central air conditioning keeps whole villas, offices and buildings cool from a single system, so a fault affects everyone. Our central AC maintenance service keeps ducted systems, air handling units (AHUs) and fan coil units (FCUs) running reliably.",
      "In apartments and offices connected to district cooling or a building chiller, the part you maintain is usually the fan coil unit. We clean and repair FCUs, their valves, thermostats and drain lines. For the chiller plant itself, see our chiller maintenance service.",
    ],
    includesTitle: "Central AC & FCU services",
    includes: [
      "Ducted and concealed AC maintenance",
      "Air handling unit (AHU) servicing",
      "Fan coil unit (FCU) cleaning and repair",
      "FCU valve, thermostat and drain line repairs",
      "Thermostat and controls troubleshooting",
      "Duct inspection and diffuser cleaning",
      "Drain, pump and valve repairs",
    ],
    sections: [
      {
        heading: "Preventive central AC maintenance",
        body: [
          "Large systems are expensive to repair and disruptive when they fail. Scheduled preventive maintenance, including coil cleaning, belt and motor checks, filter changes and performance testing, catches wear early and keeps energy use under control.",
        ],
      },
      {
        heading: "FCU maintenance in Dubai apartments and offices",
        body: [
          "Fan coil units sit in the ceiling of each room and carry the cooling from the building's chilled water. A dirty coil or filter, a blocked drain or a sticking valve leads to weak cooling, water drips and musty air. Regular FCU maintenance keeps each room cooling evenly and the drain clear.",
        ],
      },
    ],
    quickAnswer:
      "Central AC and FCU maintenance in Dubai covers ducted systems, air handling units and the fan coil units in apartments and offices on chilled water. The technician cleans coils and filters, checks drains, valves, thermostats and airflow, and repairs faults such as water dripping from a ceiling FCU or a room that will not cool. We confirm the scope and price before work starts.",
    extras: [
      {
        type: "table",
        heading: "Which type of central AC do you have?",
        intro: "The system decides what needs maintaining. Most Dubai homes and offices have one of these:",
        caption: "Central AC system types and what we maintain",
        columns: ["System", "Where you usually find it", "What we maintain"],
        rows: [
          ["Ducted central AC", "Villas and some offices", "Indoor unit, ducts, diffusers, filters, drain line and outdoor unit"],
          ["Fan coil unit (FCU) on chilled water", "Apartments and offices on district cooling or a building chiller", "FCU coil, filter, drain line, valve and thermostat"],
          ["Air handling unit (AHU)", "Larger buildings, halls and offices", "Coils, filters, belts, motors and drains"],
          ["Chiller plant", "The building's plant room or roof", "Covered by our chiller maintenance service"],
        ],
      },
      {
        type: "cards",
        heading: "Common central AC and FCU faults",
        intro: "These are the faults we are called to most often, and what usually causes them.",
        items: [
          { icon: "fa-droplet", title: "Water dripping from a ceiling FCU", text: "Usually a blocked or poorly sloped drain line or a full drain pan. We clear the drain, check the pan and fix the cause." },
          { icon: "fa-wind", title: "Weak or uneven airflow", text: "A dirty filter, a clogged coil or a failing fan motor cuts airflow. We clean the coil and filter and test the fan." },
          { icon: "fa-gauge-high", title: "A room that will not cool", text: "On an FCU it can be a stuck valve or a faulty thermostat. On a ducted system it can be a damper, a sensor or a zone control." },
          { icon: "fa-triangle-exclamation", title: "Noise or vibration", text: "Worn bearings, loose fan parts or debris in the blower. We find the source before it damages the motor." },
          { icon: "fa-bolt", title: "Thermostat not responding", text: "We test the thermostat, sensors and wiring and replace the part that has failed." },
          { icon: "fa-wrench", title: "Musty smell from the vents", text: "A dirty coil or standing water in the drain pan. We clean the coil and drain and flush the line." },
        ],
      },
      {
        type: "steps",
        heading: "How a central AC or FCU visit works",
        items: [
          { title: "Tell us the system", text: "Call or WhatsApp with the type of system, the number of units and your area. A photo of the unit helps." },
          { title: "Inspection", text: "The technician checks the coil, filter, drain, valve, thermostat and airflow, and explains what needs doing." },
          { title: "A clear price before work starts", text: "You approve the scope and the price before anything is done." },
          { title: "Cleaning and repair", text: "Coils, filters and drains are cleaned and faulty parts are repaired or replaced." },
          { title: "Test and advice", text: "We run the system to confirm even cooling and a clear drain, and advise on a service schedule." },
        ],
      },
      {
        type: "text",
        heading: "Central AC repair or maintenance, and what about the chiller?",
        body: [
          "Choose central AC repair when a room is not cooling, water is dripping from the unit or the system will not start. Choose maintenance to keep a working system clean and efficient before the summer peak.",
          "The fan coil units in your rooms are what we maintain in apartments and offices. The chiller plant that cools the building's water is a separate system: see our chiller maintenance service. For a building-wide schedule, ask about an annual maintenance contract.",
        ],
      },
      {
        type: "text",
        heading: "Central AC replacement: when repair no longer makes sense",
        body: [
          "A ducted unit, AHU or fan coil unit that keeps breaking down, or needs a major part such as a compressor or coil late in its life, can cost more to keep repairing than to replace. After inspecting the system we give you the repair price and, where replacement is the better option, a quote for the new equipment and its installation, so you can compare the two.",
          "For offices, shops and other commercial buildings, we agree the order of the work with you before it starts, so the disruption to the people using the space is kept as low as the layout allows. In apartments on district cooling, replacing a fan coil unit is work inside the apartment; the building's chilled-water supply is not affected.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is an FCU in an apartment?",
        a: "A fan coil unit is the indoor unit, usually in the ceiling, that cools a room using chilled water from the building's chiller or district cooling. It has a coil, a fan, a filter, a drain line and a thermostat, and these are the parts we clean and repair.",
      },
      {
        q: "Why is water dripping from my FCU?",
        a: "The usual cause is a blocked or poorly sloped drain line, or a full drain pan. A dirty filter or coil that makes the coil freeze can also cause drips. Tell us what you see and we clear the drain and fix the cause.",
      },
      {
        q: "Why is one room not cooling in my ducted AC?",
        a: "It can be a dirty filter or coil, a closed or faulty damper, a sensor or thermostat fault, or a duct problem. We check the whole system, including the controls, because the cause is often not in the room that feels warm.",
      },
      {
        q: "What is the difference between FCU maintenance and chiller maintenance?",
        a: "FCU maintenance covers the indoor fan coil units in each room. Chiller maintenance covers the plant that cools the water those units use, which is usually the building's responsibility. See our chiller maintenance service for the plant.",
      },
      {
        q: "Do you service central AC in villas?",
        a: "Yes. Many villas in Dubai use ducted central systems. We service the indoor units, ducts, diffusers and outdoor units together.",
      },
      {
        q: "Can you maintain fan coil units in apartments with district cooling?",
        a: "Yes. We clean and repair FCUs, thermostats, valves and drain lines in apartments and offices connected to chilled-water systems.",
      },
      {
        q: "Do you replace central AC units and fan coil units?",
        a: "Yes. When a ducted unit, AHU or FCU is beyond economical repair, we quote for the replacement and install it. We show you the repair price alongside the replacement price, so you can choose.",
      },
      {
        q: "Do you offer maintenance contracts for buildings?",
        a: "Yes. We offer annual maintenance contracts with scheduled visits for villas, buildings and commercial properties.",
      },
    ],
    related: ["ac-duct-cleaning-dubai", "hvac-services-dubai", "ac-annual-maintenance-contract-dubai"],
  },
  {
    slug: "chiller-maintenance-dubai",
    name: "Chiller Maintenance",
    h1: "Chiller Maintenance & Service in Dubai",
    metaTitle: "Chiller Maintenance Dubai | Chiller Service & AMC Contracts",
    metaDescription:
      "Chiller maintenance in Dubai for commercial and residential buildings: inspections, preventive servicing, FCU and AHU upkeep and maintenance contracts.",
    keywords: [
      "chiller maintenance dubai",
      "chiller service dubai",
      "chiller maintenance contract in dubai",
      "commercial chiller maintenance dubai",
      "chiller maintenance company in dubai",
      "chilled water pump maintenance dubai",
    ],
    icon: "feature_card_1.svg",
    image: { ...img.hero3, alt: "AC technician servicing an indoor unit" },
    cardText: "Preventive maintenance and service for building chillers and the FCUs and AHUs they supply.",
    intro: [
      "Buildings that cool with chilled water depend on their chillers running reliably through Dubai's long summer. When a chiller is neglected it uses more energy, cools unevenly and is more likely to fail when it is needed most.",
      "We provide chiller maintenance in Dubai for commercial and residential buildings, with scheduled inspections, preventive servicing and upkeep of the fan coil units and air handling units the chiller supplies.",
    ],
    includesTitle: "Chiller maintenance services",
    includes: [
      "Chiller inspection and preventive maintenance",
      "Operating pressure and temperature checks",
      "Condenser and evaporator condition checks",
      "Pump, valve and drain repairs",
      "AHU and FCU servicing on the chilled-water system",
      "Controls and thermostat troubleshooting",
      "Scheduled maintenance contracts for buildings",
    ],
    sections: [
      {
        heading: "Why chillers need regular maintenance",
        body: [
          "A chiller is the heart of a chilled-water system: it cools the water that the AHUs and fan coil units around the building use to cool the air. Dust, heat and continuous running in summer wear components and foul heat-exchange surfaces, which raises energy use and reduces cooling capacity.",
          "Preventive maintenance finds this wear early. We inspect the equipment, check operating pressures and temperatures against normal values, and service the connected units, so cooling stays consistent across every floor and small faults are fixed before they cause downtime.",
        ],
      },
      {
        heading: "Chiller maintenance contracts for buildings",
        body: [
          "For property managers and building owners, a maintenance contract puts chiller servicing on a fixed schedule, with visits planned around the cooling season. We agree the scope and visit frequency with you before the contract starts.",
          "A chiller maintenance contract usually sets out which equipment is covered (the chiller, the chilled-water pumps, valves and strainers, and the AHUs and FCUs on the system), how many visits there are and when, what is checked on each visit, and how repairs found during a visit are quoted. Ask for that scope in writing so you can compare contracts fairly.",
        ],
      },
      {
        heading: "Chilled water pump maintenance",
        body: [
          "The chilled-water pumps move cooled water from the chiller to the AHUs and fan coil units around the building. If a pump loses flow, the floors furthest from the plant are usually the first to feel warm, even when the chiller itself is running normally.",
          "During maintenance we check each pump's running current, listen for bearing noise and vibration, look for leaks at the seals and joints, and clean the strainers that protect the pump from debris. We also check that the valves on the circuit open and close as they should, because a stuck valve can look like a pump fault.",
        ],
      },
    ],
    extras: [
      {
        type: "table",
        heading: "Typical chiller maintenance checks",
        caption: "Checks carried out during preventive chiller maintenance",
        columns: ["Area", "What we check"],
        rows: [
          [
            "Operating readings",
            "Pressures and temperatures compared with normal values for the unit",
          ],
          [
            "Condenser",
            "Coil condition on air-cooled units; tube condition on water-cooled units",
          ],
          ["Compressor", "Noise, vibration and running current"],
          ["Electrical panel", "Connections, contactors and starters"],
          [
            "Pumps, valves and strainers",
            "Flow, leaks and blockages on the chilled-water circuit",
          ],
          ["Controls", "Sensors, set points and alarms"],
        ],
      },
      {
        type: "text",
        heading: "Air-cooled and water-cooled chillers",
        body: [
          "Air-cooled chillers reject heat to the outside air through large condenser coils, usually on the roof. In Dubai's dust those coils foul quickly, so keeping them clean is one of the most important parts of the maintenance.",
          "Water-cooled chillers reject heat through a condenser that is connected to a cooling tower. They depend on clean tubes and well-treated water, so checks on the water side matter as much as the chiller itself.",
        ],
      },
      {
        type: "cards",
        heading: "Signs a chiller needs attention",
        items: [
          {
            icon: "fa-gauge-high",
            title: "Rising energy use",
            text: "The plant runs longer and uses more power for the same cooling.",
          },
          {
            icon: "fa-temperature-low",
            title: "Uneven cooling",
            text: "Some floors or rooms stay warm while others are fine.",
          },
          {
            icon: "fa-triangle-exclamation",
            title: "Alarms or trips",
            text: "High or low pressure alarms, or the chiller shutting itself down.",
          },
          {
            icon: "fa-fan",
            title: "Noise and vibration",
            text: "New or louder sounds from the compressor, fans or pumps.",
          },
        ],
      },
      {
        type: "steps",
        heading: "How a chiller maintenance contract runs",
        items: [
          {
            title: "Site survey",
            text: "We record the equipment, its condition and how the building uses it.",
          },
          {
            title: "Schedule",
            text: "Visits are planned around the cooling season, with checks before the summer peak.",
          },
          {
            title: "Visits",
            text: "Each visit follows a checklist for the chiller and the connected AHUs and FCUs.",
          },
          {
            title: "Report and quote",
            text: "You get a summary of what we found, and any repairs are quoted before work starts.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How often should a chiller be serviced?",
        a: "Most buildings in Dubai schedule chiller maintenance at regular intervals through the year, with more frequent checks before and during summer. We agree a schedule that suits your building's system and usage.",
      },
      {
        q: "Do you offer chiller maintenance contracts?",
        a: "Yes. We offer maintenance contracts with scheduled visits for commercial and residential buildings, covering the chiller and the AHUs and FCUs it supplies.",
      },
      {
        q: "Do you maintain fan coil units on chilled-water systems?",
        a: "Yes. We clean and repair FCUs, valves, thermostats and drain lines in apartments and offices on chilled-water systems. See our central AC and FCU maintenance service for room-level work.",
      },
      {
        q: "What are the signs a chiller needs servicing?",
        a: "Rising energy bills, uneven cooling between floors, pressure alarms or trips, and new noises or vibration are the usual signs. Scheduled maintenance aims to catch these early.",
      },
      {
        q: "What does a chiller maintenance contract include?",
        a: "It normally covers scheduled inspections of the chiller, the chilled-water pumps, valves and strainers, and the AHUs and FCUs on the system, with a report after each visit. Repairs found during a visit are quoted before any work starts. We agree the equipment, the number of visits and the checklist with you before the contract begins.",
      },
      {
        q: "Do you maintain chilled water pumps?",
        a: "Yes, as part of chiller maintenance. We check running current, noise and vibration, seal leaks and strainers, and repair pumps, valves and strainers on the chilled-water circuit.",
      },
      {
        q: "Do you maintain district cooling plants?",
        a: "No. District cooling plants are run by the cooling provider. We maintain the equipment inside your building, such as the AHUs, fan coil units, valves and controls.",
      },
    ],
    related: ["central-ac-chiller-services-dubai", "hvac-services-dubai", "ac-annual-maintenance-contract-dubai"],
  },
  {
    slug: "hvac-services-dubai",
    name: "HVAC Services",
    h1: "HVAC Services in Dubai",
    metaTitle: "HVAC Services Dubai | HVAC Company & Technicians",
    metaDescription:
      "HVAC company in Dubai providing HVAC repair, maintenance and installation for homes and businesses. Experienced HVAC technicians. Get a free quote.",
    keywords: [
      "hvac services dubai",
      "hvac company in dubai",
      "hvac repair",
      "hvac technicians near me",
      "hvac service companies",
      "hvac technician uae",
      "air hvac services",
    ],
    icon: "why_feature_1.svg",
    image: { ...img.hero3, alt: "HVAC technicians working on an air conditioning system in Dubai" },
    cardText: "Complete heating, ventilation and air conditioning services for homes and businesses.",
    intro: [
      "Heating, ventilation and air conditioning (HVAC) systems control the comfort and air quality of your home or business. As an HVAC company in Dubai, we install, repair and maintain the full range of systems, from single split units to ducted and central plant.",
      "Our HVAC technicians are trained to diagnose problems across the whole system, including cooling, airflow, ventilation and controls, so you get one reliable team for everything.",
    ],
    includesTitle: "Our HVAC services",
    includes: [
      "HVAC repair and troubleshooting",
      "Preventive HVAC maintenance",
      "HVAC installation and upgrades",
      "Ventilation and fresh air system servicing",
      "Ductwork inspection and cleaning",
      "Thermostat and control system setup",
      "Commercial and residential HVAC contracts",
    ],
    sections: [
      {
        heading: "Residential and commercial HVAC",
        body: [
          "We work in villas, apartments, offices, shops, restaurants and warehouses, servicing everything from split units to central air conditioning and chillers. Commercial clients benefit from annual maintenance contracts that keep systems efficient and running during business hours.",
        ],
      },
      {
        heading: "Why choose our HVAC service company",
        body: [
          "We combine trained HVAC technicians with clear pricing. We explain every recommendation clearly, so you only pay for work that's actually needed.",
        ],
      },
    ],
    extras: [
      {
        type: "subsections",
        heading: "What HVAC services cover",
        items: [
          {
            title: "Cooling equipment",
            text: "In Dubai, the H in HVAC matters far less than the AC. We service and repair split units, ducted systems, VRF systems, fan coil units and the chillers that supply them.",
            href: "/services/central-ac-chiller-services-dubai",
            linkText: "Central AC and FCU services.",
          },
          {
            title: "Ventilation and fresh air",
            text: "Buildings need fresh air brought in and stale air removed. We service fresh air units and exhaust fans so rooms do not feel stuffy or humid.",
          },
          {
            title: "Air distribution and ductwork",
            text: "Ducts carry cooled air to each room. Leaks, blockages and dust inside them cause weak airflow and uneven cooling.",
            href: "/services/ac-duct-cleaning-dubai",
            linkText: "AC duct cleaning.",
          },
          {
            title: "Controls and thermostats",
            text: "Thermostats, sensors and control panels decide when the system runs. A wrong setting or a faulty sensor can look like a cooling fault, so we check the controls on every job.",
          },
        ],
      },
      {
        type: "table",
        heading: "HVAC systems we work on by property",
        caption: "Common HVAC systems in different types of property in Dubai",
        columns: ["Property", "Systems you will often find"],
        rows: [
          ["Apartment", "Split units, or fan coil units on district cooling"],
          ["Villa", "Ducted split systems, VRF systems and split units"],
          [
            "Office",
            "Fan coil units, air handling units, VRF and cassette units",
          ],
          [
            "Shop or restaurant",
            "Cassette or ducted units, fresh air and kitchen exhaust",
          ],
          [
            "Warehouse",
            "Packaged units, ducted systems and ventilation fans",
          ],
        ],
      },
      {
        type: "steps",
        heading: "How we handle an HVAC job",
        items: [
          {
            title: "Survey",
            text: "We look at the whole system: equipment, ducts, ventilation and controls.",
          },
          {
            title: "Diagnosis",
            text: "We find the cause of the problem, not just the symptom you noticed.",
          },
          {
            title: "Quote",
            text: "You get a clear price and an explanation of the work before we start.",
          },
          {
            title: "Work and test",
            text: "We carry out the repair or service and test the system under normal running.",
          },
          {
            title: "Advice",
            text: "We tell you what we found and what to watch for, and suggest a maintenance schedule if it would help.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between AC and HVAC services?",
        a: "AC services focus on cooling equipment. HVAC services cover the wider system, including ventilation, air distribution, ductwork and controls, as well as cooling.",
      },
      {
        q: "Do you provide HVAC services for businesses?",
        a: "Yes. We provide HVAC repair, maintenance and installation for offices, retail, hospitality and other commercial properties.",
      },
      {
        q: "Are your HVAC technicians experienced?",
        a: "Yes. Our HVAC technicians are trained on residential and commercial systems, from split units to central plant.",
      },
      {
        q: "Do you service ventilation and fresh air units?",
        a: "Yes. We service fresh air units, exhaust fans and the ductwork that connects them, as well as the cooling equipment.",
      },
      {
        q: "Can you take over HVAC maintenance from another company?",
        a: "Yes. We start with a survey of the system and its condition, then agree a maintenance plan and schedule with you.",
      },
    ],
    related: ["central-ac-chiller-services-dubai", "ac-installation-dubai", "ac-annual-maintenance-contract-dubai"],
  },
  {
    slug: "ac-annual-maintenance-contract-dubai",
    name: "AC Maintenance Contract",
    h1: "AC Annual Maintenance Contract in Dubai",
    metaTitle: "AC Annual Maintenance Contract Dubai | AMC Plans",
    metaDescription:
      "AC annual maintenance contract in Dubai for villas, apartments and communities. Scheduled servicing, priority repairs and fixed yearly costs.",
    keywords: [
      "ac annual maintenance contract dubai",
      "annual ac maintenance contract dubai",
      "community home maintenance ac maintenance and repair",
      "ac maintenance company",
      "ac amc dubai",
    ],
    icon: "about_feature_2.svg",
    image: { ...img.about, alt: "AC technician carrying out a scheduled maintenance visit" },
    cardText: "Scheduled yearly servicing with priority repairs and predictable costs.",
    intro: [
      "An AC annual maintenance contract (AMC) takes the hassle out of keeping your air conditioning in good shape. We schedule your services throughout the year, remind you before each visit, and prioritise your calls if something goes wrong.",
      "Our annual AC maintenance contracts suit villas, apartments, offices and entire communities, and we tailor each plan to the number and type of units you have.",
    ],
    includesTitle: "What an AMC typically includes",
    includes: [
      "Scheduled preventive services through the year",
      "Filter, coil and drain line cleaning",
      "Gas pressure and electrical checks",
      "Priority response for breakdowns",
      "Service records for every unit",
      "Plans for single homes, buildings and communities",
    ],
    sections: [
      {
        heading: "Benefits of an annual maintenance contract",
        body: [
          "Regular servicing extends the life of your equipment, keeps energy bills down and greatly reduces the chance of a breakdown in mid-summer. With a contract, you also get predictable yearly costs and don't have to remember when the next service is due.",
        ],
      },
      {
        heading: "Community and home maintenance",
        body: [
          "For property managers and community associations, we provide AC maintenance and repair across multiple homes or buildings, with clear reporting so you always know the status of every unit.",
        ],
      },
    ],
    extras: [
      {
        type: "table",
        heading: "Annual contract or one-off servicing?",
        caption: "Comparison of an AC annual maintenance contract and one-off servicing",
        columns: ["", "One-off servicing", "Annual maintenance contract"],
        rows: [
          [
            "Scheduling",
            "You remember and book each service",
            "We plan the visits and remind you before each one",
          ],
          [
            "Breakdowns",
            "Booked like any new job",
            "Priority response for contract customers",
          ],
          [
            "Records",
            "No history kept between visits",
            "Service records for every unit",
          ],
          ["Cost", "Paid visit by visit", "An agreed yearly cost"],
        ],
      },
      {
        type: "steps",
        heading: "How an AMC starts",
        items: [
          {
            title: "Survey",
            text: "We list your units, their type and condition, so the plan fits your system.",
          },
          {
            title: "Agree the plan",
            text: "You choose the number of visits and what the contract covers, and we explain it in writing before you sign.",
          },
          {
            title: "Schedule",
            text: "Visits are planned across the year, with the heaviest work before summer.",
          },
          {
            title: "Service visits",
            text: "Each visit covers filters, coils, drains, gas and electrics, and we tell you what we found.",
          },
          {
            title: "Review",
            text: "At renewal we look at the year's records and adjust the plan if your needs have changed.",
          },
        ],
      },
      {
        type: "cards",
        heading: "Who an AMC suits",
        items: [
          {
            icon: "fa-house",
            title: "Villa owners",
            text: "Many units across several floors, all kept on one schedule.",
          },
          {
            icon: "fa-server",
            title: "Apartment owners and tenants",
            text: "Regular servicing without having to book each visit.",
          },
          {
            icon: "fa-wrench",
            title: "Landlords and property managers",
            text: "One contract and clear records across several properties.",
          },
          {
            icon: "fa-snowflake",
            title: "Offices and shops",
            text: "Cooling kept reliable during business hours.",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "How many visits are included in an AC maintenance contract?",
        a: "Most plans include three or four scheduled services a year, which suits Dubai's climate. We can adjust the frequency to your needs.",
      },
      {
        q: "Are repairs included in the AMC?",
        a: "Plans include priority response for breakdowns. What's covered for parts and labour depends on the plan you choose, and we explain it clearly before you sign.",
      },
      {
        q: "Do you offer contracts for buildings and communities?",
        a: "Yes. We create maintenance plans for multiple units, buildings and residential communities.",
      },
      {
        q: "Can tenants take out an AC maintenance contract?",
        a: "Yes. Tenants and landlords can both take out a contract. Check your tenancy contract first to see who is responsible for AC maintenance in your home.",
      },
      {
        q: "What happens if a part needs replacing during the contract?",
        a: "We tell you what failed and the cost of the part before we replace it, unless your plan already covers that part.",
      },
    ],
    related: ["ac-maintenance-dubai", "central-ac-chiller-services-dubai", "ac-cleaning-dubai"],
  },
  {
    slug: "emergency-ac-repair-dubai",
    name: "Emergency AC Repair",
    h1: "Emergency AC Repair in Dubai",
    metaTitle: "Emergency AC Repair & Service Dubai | 8 AM to 8 PM, 7 Days",
    metaDescription:
      "Emergency AC repair in Dubai, 8 AM to 8 PM, seven days a week. AC stopped, leaking or tripping? Call or WhatsApp +971 52 440 9422 for a technician.",
    keywords: [
      "emergency ac repair dubai",
      "emergency ac service",
      "emergency ac maintenance",
      "emergency ac fix",
      "emergency ac unit repair",
      "emergency home ac repair",
      "emergency ac repair near me",
      "urgent ac repair dubai",
      "ac breakdown dubai",
      "ac emergency",
    ],
    icon: "service_box_4.svg",
    image: { ...img.hero1, alt: "Emergency AC technician arriving to repair a broken air conditioner" },
    cardText: "Urgent help from 8 AM to 8 PM every day when your AC breaks down and you can't wait for cooling.",
    intro: [
      "An AC breakdown in Dubai's summer isn't just uncomfortable, it can be a real risk for children, elderly family members, pets and sensitive equipment. Our emergency AC repair service is built for exactly these moments, and our line is open from 8 AM to 8 PM, seven days a week.",
      "Call or WhatsApp us for emergency air conditioner repair and an emergency AC technician will be arranged as quickly as possible, equipped to diagnose and fix the most common breakdowns on the first visit.",
    ],
    quickAnswer:
      "For emergency AC repair in Dubai, call or WhatsApp +971 52 440 9422 between 8 AM and 8 PM, any day of the week. Tell us what the AC is doing, and switch it off at the isolator if it smells of burning or keeps tripping the breaker. An emergency AC technician is arranged, and we explain the fault and the price before any repair starts.",
    includesTitle: "Emergencies we handle",
    includes: [
      "AC completely stopped working",
      "Unit tripping the electrics or burning smell",
      "Major water leaks from the indoor unit",
      "Compressor or fan motor failure",
      "AC running but blowing warm air",
      "Server rooms and businesses without cooling",
      "Breakdowns in homes with babies or elderly residents",
    ],
    sections: [
      {
        heading: "What to do while you wait",
        body: [
          "If you smell burning or the unit keeps tripping the breaker, switch it off at the isolator and don't restart it. For water leaks, turn the unit off and place a towel or bucket underneath. Keep curtains closed and use fans to keep rooms cooler until the technician arrives.",
        ],
      },
      {
        heading: "Fast, honest emergency service",
        body: [
          "Even in an emergency, we explain the problem and the price before starting work. If a part can't be replaced immediately, we'll do everything possible to get you some cooling while the part is sourced.",
        ],
      },
    ],
    extras: [
      {
        type: "cards",
        heading: "Emergency AC service for homes and businesses",
        intro: "These are the breakdowns people call us about most often:",
        items: [
          { icon: "fa-snowflake", title: "No cooling at all", text: "The AC runs but only blows warm air, or the compressor is not starting." },
          { icon: "fa-bolt", title: "Tripping or burning smell", text: "A tripping breaker, sparks or a burning smell are safety faults. Switch off and call." },
          { icon: "fa-droplet", title: "Water pouring from the unit", text: "A blocked drain or frozen coil can leak onto floors, furniture and electrics." },
          { icon: "fa-fan", title: "Fan or compressor failure", text: "Fan motors, capacitors and compressors are the usual causes of a sudden stop." },
          { icon: "fa-house", title: "Homes with children or elderly residents", text: "When cooling can't wait, we treat the call as urgent." },
          { icon: "fa-server", title: "Offices, shops and server rooms", text: "Businesses and equipment rooms that can't run without cooling." },
        ],
      },
      {
        type: "table",
        heading: "AC emergency: what to do now",
        intro: "A quick guide while you wait for the technician:",
        caption: "AC emergency symptoms, what to do now and what the technician checks",
        columns: ["Emergency", "What to do now", "What the technician checks"],
        rows: [
          ["AC stopped completely", "Check the breaker and isolator once, then call us", "Power supply, capacitor, control board and compressor"],
          ["Burning smell, sparks or buzzing", "Switch off at the isolator and don't restart", "Fan motor, wiring, terminals and capacitor"],
          ["Breaker keeps tripping", "Leave it off instead of resetting it again and again", "Compressor, wiring and electrical protection"],
          ["Water pouring from the indoor unit", "Switch the unit off and place a towel or bucket under it", "Drain line, drain pan, coil icing and pipe insulation"],
          ["Running but blowing warm air", "Check the filter and thermostat setting, then call us", "Gas level and leaks, compressor and outdoor unit"],
          ["Ice on the unit or pipes", "Switch off and let it thaw", "Filter, airflow, refrigerant and coil"],
        ],
      },
      {
        type: "steps",
        heading: "How our emergency AC service works",
        items: [
          { title: "Call or WhatsApp", text: "Tell us your area, the type of AC and what is happening, and send a photo if you can." },
          { title: "We arrange a technician", text: "An emergency AC technician is arranged for your area, and we confirm how we will proceed." },
          { title: "Diagnosis and a clear price", text: "The technician finds the fault, explains it and tells you the price before any repair starts." },
          { title: "Repair on site where possible", text: "Technicians carry common spare parts, so many faults are fixed on the first visit." },
          { title: "Test and advice", text: "We run the unit to confirm cooling and advise how to stop the fault returning." },
        ],
      },
      {
        type: "text",
        heading: "Emergency AC repair near me in Dubai",
        body: [
          "We provide emergency AC repair across Dubai, including Palm Jumeirah, Dubai Marina, JLT, JVC, Downtown Dubai, Dubai Hills, Damac Hills, Arabian Ranches and The Greens. Tell us your area when you call so we can arrange the nearest available technician.",
          "For a fault that is not an emergency, such as weak cooling or noise that has built up over time, our regular AC repair service covers it, and AC maintenance keeps small faults from becoming emergencies.",
        ],
      },
      {
        type: "text",
        heading: "Emergency AC maintenance, installation and cost",
        body: [
          "Emergency AC maintenance means urgent servicing when a blocked drain, a dirty coil or a heavy leak can't wait for a routine visit. Tell us what you are seeing and we will advise whether it needs an urgent repair or a service.",
          "If a unit has failed beyond repair, we can quote for a replacement and AC installation. The price of an emergency AC repair depends on the fault, the type of AC and any parts needed, and we always give you the price before starting.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is emergency AC repair?",
        a: "Emergency AC repair is an urgent callout when your air conditioner stops working, leaks heavily, trips the electrics or smells of burning, and you can't wait for a routine appointment. A technician diagnoses the fault, explains it and repairs it, usually on the first visit.",
      },
      {
        q: "Do you offer emergency AC service in Dubai?",
        a: "Yes. Our line is open from 8 AM to 8 PM, seven days a week. Call or WhatsApp +971 52 440 9422 in those hours and we will arrange an emergency AC technician.",
      },
      {
        q: "How fast can an emergency AC technician arrive?",
        a: "We prioritise emergency calls and dispatch the nearest available technician. Call us directly for the fastest response.",
      },
      {
        q: "Is emergency AC repair more expensive?",
        a: "We always give you the price before starting. Contact us and we'll explain the cost for your specific situation.",
      },
      {
        q: "How much does emergency AC repair cost in Dubai?",
        a: "It depends on the fault, the type of AC and whether parts are needed. The technician diagnoses the unit first and tells you the price before starting any work.",
      },
      {
        q: "What should I do when my AC stops working in an emergency?",
        a: "Check that the breaker and isolator are on, and check the thermostat. If the AC smells of burning or keeps tripping, switch it off at the isolator and don't restart it. Then call us and describe what is happening.",
      },
      {
        q: "Should I keep running my AC if it smells like burning?",
        a: "No. Switch it off at the isolator immediately and call a technician. A burning smell can indicate an electrical fault, such as a failing fan motor or capacitor.",
      },
      {
        q: "Can you do an emergency AC fix at the weekend?",
        a: "Yes. We work from 8 AM to 8 PM, seven days a week, including weekends. Call or WhatsApp us and tell us your area.",
      },
      {
        q: "Do you offer emergency AC repair near me?",
        a: "We cover Dubai, including Palm Jumeirah, Dubai Marina, JLT, JVC, Downtown Dubai, Dubai Hills, Damac Hills, Arabian Ranches and The Greens. Tell us your area and we arrange the nearest available technician.",
      },
      {
        q: "Can you replace my AC in an emergency?",
        a: "If your unit can't be repaired, we can quote for a replacement and install it. Send a photo of the unit and the room size and we will advise on the type and the price.",
      },
    ],
    related: ["ac-repair-dubai", "ac-water-leak-repair-dubai", "ac-motor-portable-ac-repair-dubai"],
  },
  {
    slug: "ac-water-leak-repair-dubai",
    name: "AC Water Leak Repair",
    h1: "AC Water Leak Repair in Dubai",
    metaTitle: "AC Water Leak Repair Dubai | Fix Leaking AC Fast",
    metaDescription:
      "AC leaking water in Dubai? We fix blocked drains, faulty pumps and frozen coils to stop leaks and protect your walls and ceilings. Book a technician.",
    keywords: [
      "ac water leak repair dubai",
      "ac leaking water dubai",
      "ac dripping water fix",
      "ac drain line cleaning dubai",
    ],
    icon: "about_feature_1.svg",
    image: { ...img.hero2, alt: "Technician fixing a water leak from an AC indoor unit" },
    cardText: "Stop dripping and leaking AC units before they damage walls and ceilings.",
    intro: [
      "Water dripping from your air conditioner can stain walls, damage ceilings and furniture, and encourage mould. Dubai's humidity means AC units produce a lot of condensation, so a small blockage quickly turns into a leak.",
      "Our AC water leak repair service finds the cause, fixes it properly and cleans the drainage system so the leak doesn't come back.",
    ],
    includesTitle: "Causes of AC leaks we fix",
    includes: [
      "Blocked or algae-clogged drain lines",
      "Cracked or overflowing drain pans",
      "Faulty condensate pumps",
      "Frozen evaporator coils from low gas or dirty filters",
      "Incorrectly sloped or disconnected drain pipes",
      "Damaged insulation causing pipe sweating",
    ],
    sections: [
      {
        heading: "Why AC leaks are common in Dubai",
        body: [
          "High humidity, especially near the coast, means your AC removes a lot of moisture from the air. Dust and algae build up in the drain line over time until the water has nowhere to go but out of the indoor unit. Regular drain cleaning as part of routine AC maintenance is the best prevention, especially in waterfront areas like Dubai Marina and Palm Jumeirah.",
        ],
      },
    ],
    extras: [
      {
        type: "table",
        heading: "Where is the water coming from?",
        caption: "Common AC leak locations and their usual causes",
        columns: ["What you see", "Usual cause"],
        rows: [
          [
            "Water dripping from the front or bottom of a wall unit",
            "Blocked drain line or a full drain pan",
          ],
          [
            "Water stain on the ceiling under a ducted unit",
            "Overflowing drain tray, blocked line or a failed condensate pump",
          ],
          [
            "Damp patches along the pipes on the wall",
            "Pipes sweating because the insulation is damaged",
          ],
          [
            "Ice on the pipes or coil, then dripping",
            "Low gas or a very dirty filter freezing the coil",
          ],
          [
            "Water from the drain pipe outside",
            "Normal: this is where the condensation is meant to go",
          ],
        ],
      },
      {
        type: "steps",
        heading: "How we fix a leaking AC",
        items: [
          {
            title: "Make it safe",
            text: "We switch off the unit, protect the floor and check that no water has reached the electrics.",
          },
          {
            title: "Find the source",
            text: "We trace the water back to the drain, the pan, the pump, the coil or the pipework.",
          },
          {
            title: "Clear and flush",
            text: "Blocked drain lines and pans are cleaned and flushed.",
          },
          {
            title: "Fix the cause",
            text: "We replace a cracked pan or failed pump, correct the drain slope, repair insulation, or deal with low gas or a dirty filter if the coil was freezing.",
          },
          {
            title: "Test",
            text: "We run the unit and watch the drain to make sure the water flows away.",
          },
        ],
      },
      {
        type: "text",
        heading: "What to do before the technician arrives",
        body: [
          "Switch the AC off at the remote, put a towel or bowl under the drip and move anything valuable out of the way. If water is running near a socket, light fitting or the unit's wiring, switch the AC off at the breaker as well.",
          "Avoid opening ceiling panels or forcing the drain yourself, because a pipe that is pulled loose inside the ceiling can turn a drip into a much bigger leak.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is a leaking AC dangerous?",
        a: "The water itself isn't usually dangerous, but it can damage walls, ceilings and electrics and lead to mould. Switch the unit off and book a repair as soon as possible.",
      },
      {
        q: "Can I unblock the AC drain myself?",
        a: "Some light blockages can be cleared, but the drain line often runs inside walls or ceilings. A technician can flush it properly and check for other causes such as a frozen coil or low gas.",
      },
      {
        q: "How long does an AC leak repair take?",
        a: "Most leak repairs, such as clearing a blocked drain, take under an hour.",
      },
      {
        q: "Is water dripping from the outdoor side normal?",
        a: "Water coming out of the drain pipe outside is normal, because that is where the condensation is meant to go. Water inside the room, on the wall or through the ceiling is not.",
      },
      {
        q: "Can an AC leak come back after it is fixed?",
        a: "It can if dust and algae build up in the drain again. Cleaning the drain at every service, every 3 to 4 months, is the best way to stop leaks returning.",
      },
    ],
    related: ["ac-cleaning-dubai", "split-ac-services-dubai", "ac-repair-dubai"],
  },
  {
    slug: "ac-motor-portable-ac-repair-dubai",
    name: "AC Motor & Portable AC Repair",
    h1: "Portable Air Conditioner Repair & AC Motor Repair in Dubai",
    metaTitle: "Portable Air Conditioner Repair & AC Motor Repair Dubai",
    metaDescription:
      "Portable air conditioner repair and AC fan motor or compressor repair in Dubai. Clear diagnosis, price before work. Call or WhatsApp +971 52 440 9422.",
    keywords: [
      "ac motor repair near me",
      "portable ac fixing",
      "portable air conditioner repair",
      "portable air conditioner repair service",
      "ac fan motor repair dubai",
      "ac compressor repair dubai",
      "ac fixing",
    ],
    icon: "feature_card_2.svg",
    image: { ...img.about, alt: "Technician repairing an air conditioner fan motor" },
    cardText: "Fan motor, compressor and portable AC repairs with quality replacement parts.",
    intro: [
      "We repair portable air conditioners in Dubai homes and offices: units that stop cooling, leak water, fill their tank too fast, rattle or will not switch on. Many people rely on a portable AC in a rented apartment, a home office or a room the main system does not reach, so we aim to get it cooling again quickly.",
      "We also repair AC motors in split, window and portable units. When an indoor blower motor, outdoor fan motor or compressor fails, cooling stops. Our technicians diagnose motor faults accurately and repair or replace them with quality parts.",
    ],
    quickAnswer:
      "Portable air conditioner repair in Dubai: we diagnose why the unit is not cooling, leaking or noisy, from a blocked filter or exhaust hose to a failed fan motor, capacitor or float switch, and tell you the price before any repair. If replacing the unit makes more sense, we say so.",
    includesTitle: "What we repair",
    includes: [
      "Indoor blower and fan motor repair",
      "Outdoor condenser fan motor replacement",
      "Compressor diagnosis and replacement",
      "Capacitor and relay faults",
      "Portable AC fixing and servicing",
      "Window AC motor and fan repairs",
    ],
    sections: [
      {
        heading: "Signs of an AC motor problem",
        body: [
          "A humming noise without the fan spinning, a fan that starts slowly or stops, grinding or squealing sounds, or an outdoor unit that runs hot are all common signs. Faulty capacitors often cause these symptoms and are a quick, low-cost fix.",
        ],
      },
    ],
    extras: [
      {
        type: "table",
        heading: "Portable AC problems and what usually causes them",
        intro: "Portable units fail in a few predictable ways. This table shows the usual cause and the repair.",
        caption: "Portable AC symptoms, likely causes and the repair",
        columns: ["Symptom", "Likely cause", "What the repair involves"],
        rows: [
          ["Not cooling", "Blocked filter, a kinked or disconnected exhaust hose, a room too large for the unit or low refrigerant", "Clean the filter, check the hose and airflow, then test the system and gas pressure"],
          ["Water leaking or a full-tank warning", "A full condensate tank or a blocked drain outlet", "Drain and clean the tank and outlet and check the float switch"],
          ["Noisy or rattling", "A loose fan, a worn motor or a unit that is not level", "Tighten or rebalance the fan, or replace the fan motor"],
          ["Will not start", "A power, control board or thermostat fault", "Test the electrics and replace the faulty part"],
          ["Freezing up", "A dirty filter or coil restricting airflow", "Clean the coil and filter and restore the airflow"],
        ],
      },
      {
        type: "text",
        heading: "Repair or replace a portable AC?",
        body: [
          "Portable units cost less than split ACs, so ask for a diagnosis before you decide. Repair makes sense for a single part such as a capacitor, a fan motor or a float switch. A unit with a failed compressor can cost nearly as much to repair as to replace. We tell you honestly which is better, with the price, before any work starts.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why is my portable AC not cooling?",
        a: "Check that the filter is clean and that the exhaust hose is connected, straight and venting outside. If the unit still blows warm air, the cause may be a failed fan motor, a capacitor fault or low refrigerant, which a technician needs to test.",
      },
      {
        q: "Why is my portable AC leaking water?",
        a: "Most portable ACs collect moisture in a tank or drain it through an outlet. A full tank, a blocked outlet or a unit that is not level will make it overflow. If emptying the tank does not stop the leak, we check the drain and the float switch.",
      },
      {
        q: "How much does portable AC repair cost?",
        a: "It depends on the fault and whether a part is needed. We diagnose first and give you the price before repairing anything.",
      },
      {
        q: "How much does AC motor repair cost?",
        a: "It depends on which motor has failed and on the part. A capacitor fault costs much less than a new fan motor, and a compressor is the most expensive. We test the motor first and give you the price before any work starts.",
      },
      {
        q: "Do you repair portable ACs at home?",
        a: "Yes. A technician comes to your home or office, diagnoses the portable unit and repairs it on site where the part is available.",
      },
      {
        q: "Is it worth repairing an AC motor?",
        a: "Usually yes. Replacing a fan motor or capacitor costs far less than a new air conditioner. Our technician will tell you honestly if a new AC installation makes more sense.",
      },
      {
        q: "Do you repair portable air conditioners?",
        a: "Yes. We repair and service portable AC units, including cooling, drainage and fan problems.",
      },
      {
        q: "How long does a motor replacement take?",
        a: "Most fan motor replacements are completed in one visit once the correct part is available.",
      },
    ],
    related: ["ac-repair-dubai", "emergency-ac-repair-dubai", "split-ac-services-dubai"],
  },
  {
    slug: "ac-service-cost-dubai",
    name: "AC Service & Repair Cost",
    h1: "AC Service & Repair Cost in Dubai: What Affects the Price",
    metaTitle: "AC Service Cost Dubai | What Affects AC Repair Price",
    metaDescription:
      "AC service cost, AC repair cost and AC installation cost in Dubai: what decides the price, how to compare quotes and how to avoid surprises. Free quote.",
    keywords: [
      "ac service cost",
      "ac maintenance cost",
      "ac repair cost dubai",
      "ac service price dubai",
      "cost of aircon service",
      "home ac service cost",
      "ac full service cost",
      "ac unit service cost",
      "central ac maintenance cost",
      "emergency ac repair cost",
      "cheap air conditioning service",
      "cheapest ac repair near me",
    ],
    icon: "service_box_2.svg",
    image: { ...img.hero2, alt: "Technician explaining an AC service quote to a customer in Dubai" },
    cardText: "What decides the price of AC servicing, repair and installation, and how to get an accurate quote.",
    intro: [
      "There is no single price for AC servicing or AC repair in Dubai, because no two jobs are the same. The price depends on how many units you have, what type they are, what condition they are in and what the technician finds. This page explains what decides the cost, so you can compare quotes properly.",
      "We don't quote a flat figure that changes when the technician arrives. We ask a few questions, give you a free, no-obligation quote, and confirm the price before any work starts.",
    ],
    quickAnswer:
      "AC service cost in Dubai depends on the number of units, the type of AC, how dirty the system is and how much access is needed. AC repair cost depends on the fault and any parts. AC installation cost depends on the pipe run and wall type. Send photos and we quote before work starts.",
    includesTitle: "What decides the cost",
    includes: [
      "The number of AC units",
      "The type of system: split, ducted, window or central",
      "How long since the last service and how dirty the units are",
      "The fault, for a repair, and whether parts are needed",
      "Access to the indoor and outdoor units",
      "Extras such as gas, drain repairs or a deep clean",
      "How urgent the job is",
    ],
    sections: [
      {
        heading: "AC service cost: what affects the price",
        body: [
          "A routine AC service costs more or less depending on the number of units, the type of system and the level of cleaning. A well-kept split unit needs less work than one that has not been cleaned for years, and ducted and central systems take longer than a single split. Homes with several units can often be serviced in one visit.",
        ],
      },
      {
        heading: "AC repair cost: why the fault decides the price",
        body: [
          "AC repair cost depends on what has failed. A blocked drain or a dirty coil is a different job from a failed compressor or a refrigerant leak. The technician diagnoses the unit first, tells you what is wrong and gives you the price before starting.",
        ],
      },
      {
        heading: "Cheap AC service and cheapest AC repair near me",
        body: [
          "A low price only helps if the job is complete. When you compare quotes, check what each includes: whether the coils, drain line and gas pressure are covered, whether parts are priced separately, and whether the price is confirmed before work starts. A cheap AC service that skips the drain line or the outdoor unit usually costs more later.",
        ],
      },
    ],
    extras: [
      {
        type: "cards",
        heading: "What changes the price of an AC job",
        items: [
          { icon: "fa-fan", title: "Number and type of units", text: "More units, or ducted and central systems, mean more work." },
          { icon: "fa-broom", title: "Condition of the system", text: "A unit that has not been cleaned for a long time needs a deeper clean." },
          { icon: "fa-screwdriver-wrench", title: "The fault and the parts", text: "A repair is priced by what has failed and whether a part is needed." },
          { icon: "fa-ruler-combined", title: "Access and pipe run", text: "Installation depends on the pipe length, the wall type and where the outdoor unit goes." },
          { icon: "fa-triangle-exclamation", title: "Urgency", text: "An emergency AC repair is arranged on the spot, and we explain the cost before starting." },
          { icon: "fa-droplet", title: "Extras", text: "Gas, drain repairs or a deep clean are quoted before they are added." },
        ],
      },
      {
        type: "table",
        heading: "AC cost by job type: what to expect",
        intro: "We don't publish fixed prices, because each job differs. This is what decides the price of each:",
        caption: "AC job types and what decides their cost",
        columns: ["Job", "What decides the cost", "How we quote"],
        rows: [
          ["AC service and maintenance", "Number of units, system type, how dirty the units are", "Free quote after you tell us what you have"],
          ["AC repair", "The fault, the type of AC and any parts", "Price confirmed after diagnosis, before repair"],
          ["Emergency AC repair", "The fault, the type of AC and any parts", "Price explained before work starts"],
          ["AC gas refill and leak repair", "The type of gas, the leak and the system size", "Quoted after a gas pressure check"],
          ["AC installation", "AC type, pipe length, wall type, outdoor unit position", "Quote from a photo of the wall and outdoor unit position"],
          ["Central AC and FCU maintenance", "Number of FCUs or zones, system size, access", "Quote after a site check or photos"],
          ["Annual maintenance contract", "Number of units and number of visits a year", "Fixed yearly cost agreed in advance"],
        ],
      },
      {
        type: "steps",
        heading: "How to get an accurate AC quote",
        items: [
          { title: "Count your units", text: "Tell us how many AC units you have and where they are." },
          { title: "Send photos", text: "A photo of the unit, its label and, for installation, the wall and outdoor unit position." },
          { title: "Describe the problem", text: "For a repair, say what the AC is doing, including any noise, leak or error code." },
          { title: "Get a free quote", text: "We give a free, no-obligation quote and confirm the price before any work starts." },
        ],
      },
      {
        type: "text",
        heading: "How to avoid surprises on an AC bill",
        body: [
          "Ask for the scope in writing or on WhatsApp: what is included, what is not, and what happens if the technician finds a further fault. Ask that any extra work is explained and approved before it is done. A regular AC service reduces the chance of an expensive repair, and an annual maintenance contract fixes the yearly cost for homes and buildings with several units.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does AC service cost in Dubai?",
        a: "It depends on the number of units, the type of system and how much cleaning is needed. Tell us what you have and we give a free quote before work starts.",
      },
      {
        q: "How much does AC repair cost in Dubai?",
        a: "AC repair cost depends on the fault, the type of AC and whether parts are needed. The technician diagnoses the unit and tells you the price before starting.",
      },
      {
        q: "How much does emergency AC repair cost?",
        a: "The price depends on the fault and the parts, as with any repair. We explain the cost for your situation before any work starts.",
      },
      {
        q: "What is the cost of an AC full service?",
        a: "A full service covers filters, coils, drain line, gas pressure and electrics. The cost depends on the number of units and their condition, so we quote after you tell us what you have.",
      },
      {
        q: "How much does AC installation cost?",
        a: "It depends on the AC type, the number of units, the pipe length, the wall type and where the outdoor unit is fitted. Send a photo of the wall and the outdoor unit position for a quick quote.",
      },
      {
        q: "How much does central AC maintenance cost?",
        a: "It depends on the size of the system, the number of FCUs or zones and the access. We quote after a site check or photos. For several units, an annual maintenance contract fixes the yearly cost.",
      },
      {
        q: "Is the cheapest AC service the best choice?",
        a: "Not always. Check what the price includes: coils, drain line, gas pressure and the outdoor unit. A cheap service that skips these does not prevent breakdowns.",
      },
      {
        q: "Do you give a quote before starting work?",
        a: "Yes. We give a free, no-obligation quote and confirm the price before any work starts.",
      },
    ],
    related: ["ac-maintenance-dubai", "ac-repair-dubai", "ac-installation-dubai"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
