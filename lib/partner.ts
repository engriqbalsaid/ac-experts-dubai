// Links to the main Top Tier Technical Services website (same company).
// Each page links to a *complementary* service there (electrical, plumbing,
// property maintenance…), never to its AC pages, so the two sites don't
// compete for the same searches.

import { site } from "@/lib/site";

export const partnerUrl = (path = "") => `${site.operator.url.replace(/\/$/, "")}${path}`;

export type PartnerNote = { before: string; anchor: string; after: string; path: string };

export const servicePartnerNotes: Record<string, PartnerNote> = {
  "ac-repair-dubai": {
    before: "If an AC fault turns out to be caused by wiring or a tripping breaker, our team also handles ",
    anchor: "electrical repairs in Dubai",
    after: ".",
    path: "/services/electrical",
  },
  "ac-maintenance-dubai": {
    before: "Want the rest of your home looked after too? See our ",
    anchor: "villa maintenance services",
    after: " for plumbing, electrical and general upkeep.",
    path: "/services/villa-maintenance",
  },
  "ac-installation-dubai": {
    before: "If your new unit needs a dedicated power point or a wiring upgrade, we also provide ",
    anchor: "electrical works across Dubai",
    after: ".",
    path: "/services/electrical",
  },
  "central-ac-chiller-services-dubai": {
    before: "Ducted and concealed units usually sit above the ceiling. For new installations or access panels we also offer ",
    anchor: "gypsum false ceiling work",
    after: ".",
    path: "/services/gypsum-false-ceiling",
  },
  "chiller-maintenance-dubai": {
    before: "Looking after the whole building, not only the cooling? Our team also provides ",
    anchor: "commercial property maintenance",
    after: " for offices, shops and mixed-use buildings.",
    path: "/services/commercial-maintenance-dubai",
  },
  "hvac-services-dubai": {
    before: "For complete building upkeep beyond HVAC, explore our ",
    anchor: "commercial maintenance services",
    after: ".",
    path: "/services/commercial-maintenance-dubai",
  },
  "ac-annual-maintenance-contract-dubai": {
    before: "Want more than the AC covered? Compare our ",
    anchor: "villa and building maintenance contracts",
    after: ", which include plumbing, electrical and more.",
    path: "/maintenance-contracts",
  },
  "ac-water-leak-repair-dubai": {
    before: "If the water is coming from pipes rather than your air conditioner, our ",
    anchor: "plumbing team in Dubai",
    after: " can find and fix the leak.",
    path: "/services/plumbing",
  },
};

const villaNote: PartnerNote = {
  before: "Looking after a villa? Our ",
  anchor: "villa maintenance services in Dubai",
  after: " cover plumbing, electrical, painting and more alongside your AC.",
  path: "/services/villa-maintenance",
};

const apartmentNote: PartnerNote = {
  before: "Need more than AC work in your apartment? See our ",
  anchor: "apartment maintenance services",
  after: " for plumbing, electrical and handyman jobs.",
  path: "/services/apartment-maintenance",
};

export const areaPartnerNotes: Record<string, PartnerNote> = {
  "palm-jumeirah": villaNote,
  "arabian-ranches": villaNote,
  "damac-hills": villaNote,
  "dubai-hills": villaNote,
  "emirates-hills": villaNote,
  "downtown-dubai": apartmentNote,
  "dubai-marina": apartmentNote,
  jvc: apartmentNote,
  jlt: apartmentNote,
  "the-greens": apartmentNote,
};

// Complementary services shown on the services index page.
export const partnerServices = [
  { label: "Electrical Works", path: "/services/electrical", icon: "fa-bolt" },
  { label: "Plumbing Works", path: "/services/plumbing", icon: "fa-faucet-drip" },
  { label: "Painting Works", path: "/services/painting", icon: "fa-paint-roller" },
  { label: "Carpentry Works", path: "/services/carpentry", icon: "fa-hammer" },
  { label: "Villa Maintenance", path: "/services/villa-maintenance", icon: "fa-house" },
  { label: "Apartment Maintenance", path: "/services/apartment-maintenance", icon: "fa-building" },
  { label: "Commercial Maintenance", path: "/services/commercial-maintenance-dubai", icon: "fa-briefcase" },
  { label: "Maintenance Contracts", path: "/maintenance-contracts", icon: "fa-file-contract" },
];
