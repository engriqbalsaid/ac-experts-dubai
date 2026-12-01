import { services } from "@/lib/services";
import { areas } from "@/lib/areas";
import { site, faqs } from "@/lib/site";

// Plain-text / Markdown versions of the site for AI agents and answer engines.
// Shared by /llms.txt, the Markdown homepage (served for Accept: text/markdown)
// and the MCP server, so they all say the same thing.

export const businessSummary = () =>
  `${site.name} provides AC repair, maintenance, installation, cleaning and gas filling for homes and businesses across Dubai, available ${site.hours}. Phone: ${site.phone}. Operated by ${site.operator.name}.`;

export const serviceList = () =>
  services.map((s) => ({ slug: s.slug, name: s.h1, description: s.metaDescription, url: `${site.url}/services/${s.slug}` }));

export const areaList = () =>
  areas.map((a) => ({ slug: a.slug, name: a.name, description: a.metaDescription, url: `${site.url}/areas/${a.slug}` }));

export const contactInfo = () => ({
  name: site.name,
  phone: site.phone,
  whatsapp: site.whatsapp,
  email: site.email,
  city: `${site.city}, United Arab Emirates`,
  hours: site.hours,
  operator: site.operator.name,
  contactPage: `${site.url}/contact`,
});

const companyLinks = [
  `- [About us](${site.url}/about)`,
  `- [Contact](${site.url}/contact)`,
  `- [Terms & Conditions](${site.url}/terms)`,
  `- [Privacy Policy](${site.url}/privacy-policy)`,
];

// https://llmstxt.org
export function llmsTxt(): string {
  return [
    `# ${site.name}`,
    "",
    `> ${businessSummary()}`,
    "",
    "## Services",
    ...serviceList().map((s) => `- [${s.name}](${s.url}): ${s.description}`),
    "",
    "## Areas",
    ...areaList().map((a) => `- [AC services in ${a.name}](${a.url}): ${a.description}`),
    "",
    "## Company",
    ...companyLinks,
    "",
    "## Optional",
    `- [Homepage as Markdown](${site.url}/index.md)`,
    `- [MCP Server Card](${site.url}/.well-known/mcp/server-card.json)`,
    "",
  ].join("\n");
}

// Markdown version of the homepage.
export function homeMarkdown(): string {
  const contact = contactInfo();
  return [
    "# AC Repair & Maintenance in Dubai",
    "",
    `> ${businessSummary()}`,
    "",
    "## Services",
    "",
    ...serviceList().map((s) => `- [${s.name}](${s.url}): ${s.description}`),
    "",
    "## Areas We Serve",
    "",
    ...areaList().map((a) => `- [${a.name}](${a.url})`),
    "",
    "## Contact",
    "",
    `- Phone: ${contact.phone}`,
    `- WhatsApp: ${contact.whatsapp}`,
    `- Email: ${contact.email}`,
    `- Location: ${contact.city}`,
    `- Hours: ${contact.hours}`,
    "",
    "## Frequently Asked Questions",
    "",
    ...faqs.flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Company",
    "",
    ...companyLinks,
    "",
  ].join("\n");
}

export const markdownHeaders: HeadersInit = {
  "Content-Type": "text/markdown; charset=utf-8",
  "Content-Language": "en-AE",
  Vary: "Accept",
  Link: `<${site.url}/>; rel="canonical"; type="text/html"`,
};
