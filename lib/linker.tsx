import { Fragment, type ReactNode } from "react";
import { areas } from "@/lib/areas";

// Contextual internal linking: turns mentions of other services and areas in
// body copy into links. Each target is linked once per page, never the page
// itself, and the total per page is capped so links stay natural.

type Rule = { pattern: RegExp; href: string };

const service = (slug: string) => `/services/${slug}`;

// Order matters: more specific phrases first (e.g. "gas leaks" before "leaks").
const RULES: Rule[] = [
  { pattern: /\bannual maintenance contracts?\b/i, href: service("ac-annual-maintenance-contract-dubai") },
  { pattern: /\b(?:AC service and repair costs?|AC service costs?|AC repair costs?|cost of AC servicing)\b/i, href: service("ac-service-cost-dubai") },
  { pattern: /\b(?:AC gas refills?|gas refills?|gas filling|refrigerant gas|low gas|gas leaks?)\b/i, href: service("ac-gas-refill-dubai") },
  { pattern: /\b(?:emergency AC repair|urgent repair|breakdowns? in mid-summer)\b/i, href: service("emergency-ac-repair-dubai") },
  { pattern: /\b(?:chillers?|chiller maintenance|chiller service|chilled-water systems?)\b/i, href: service("chiller-maintenance-dubai") },
  { pattern: /\b(?:fan coil units?|FCUs|ducted (?:split )?systems?|central (?:air conditioning|AC))\b/i, href: service("central-ac-chiller-services-dubai") },
  { pattern: /\b(?:AC cleaning|coil cleaning|deep clean(?:ing)?)\b/i, href: service("ac-cleaning-dubai") },
  { pattern: /\b(?:water leaks?|blocked drains?|drain lines?|leaking water)\b/i, href: service("ac-water-leak-repair-dubai") },
  { pattern: /\b(?:fan motors?|compressors?|capacitors?)\b/i, href: service("ac-motor-portable-ac-repair-dubai") },
  { pattern: /\b(?:AC installation|installing (?:a new )?air conditioning systems?|split AC install)\b/i, href: service("ac-installation-dubai") },
  { pattern: /\bsplit (?:AC|units?)\b/i, href: service("split-ac-services-dubai") },
  { pattern: /\bHVAC\b/, href: service("hvac-services-dubai") },
  { pattern: /\b(?:AC service|AC servicing|AC maintenance|routine maintenance|regular servicing|routine servicing)\b/i, href: service("ac-maintenance-dubai") },
  { pattern: /\b(?:AC repairs?|air conditioner repair)\b/i, href: service("ac-repair-dubai") },
  ...areas.map((a) => ({ pattern: new RegExp(`\\b${a.name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`), href: `/areas/${a.slug}` })),
];

const MAX_LINKS_PER_PAGE = 6;

export type Linker = (text: string) => ReactNode;

export function createLinker(currentPath: string, max = MAX_LINKS_PER_PAGE): Linker {
  const used = new Set<string>([currentPath]);
  let count = 0;

  return function link(text: string) {
    let parts: (string | { text: string; href: string })[] = [text];

    for (const rule of RULES) {
      if (count >= max) break;
      if (used.has(rule.href)) continue;

      for (let i = 0; i < parts.length; i++) {
        const part = parts[i];
        if (typeof part !== "string") continue;
        const m = rule.pattern.exec(part);
        if (!m) continue;
        parts = [
          ...parts.slice(0, i),
          part.slice(0, m.index),
          { text: m[0], href: rule.href },
          part.slice(m.index + m[0].length),
          ...parts.slice(i + 1),
        ];
        used.add(rule.href);
        count++;
        break;
      }
    }

    return parts.map((p, i) =>
      typeof p === "string" ? (
        <Fragment key={i}>{p}</Fragment>
      ) : (
        <a key={i} href={p.href} className="inline-link">
          {p.text}
        </a>
      ),
    );
  };
}
