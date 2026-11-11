"use client";
import { useEffect } from "react";

type Item = { slug: string; name: string };
type Props = {
  services: Item[];
  areas: Item[];
  contact: { phone: string; whatsapp: string; email: string; hours: string; contactPage: string };
};

type ToolResult = { content: { type: "text"; text: string }[] };
type WebMcpTool = {
  name: string;
  description: string;
  inputSchema: object;
  annotations?: { readOnlyHint?: boolean };
  execute: (args: Record<string, unknown>) => Promise<ToolResult> | ToolResult;
};
type ModelContext = { registerTool?: (tool: WebMcpTool) => void; unregisterTool?: (name: string) => void };

const text = (value: unknown): ToolResult => ({
  content: [{ type: "text", text: typeof value === "string" ? value : JSON.stringify(value, null, 2) }],
});

/**
 * Registers site tools with the browser's WebMCP API (navigator.modelContext) so in-browser AI agents
 * can look things up and open pages. The tools only read public information or navigate; sending an
 * enquiry stays in the enquiry form, which the visitor submits. Pages open with a full load (not
 * client-side navigation) because the theme's jQuery plugins initialise once per page load.
 */
export default function WebMcp({ services, areas, contact }: Props) {
  useEffect(() => {
    const mc = (navigator as Navigator & { modelContext?: ModelContext }).modelContext;
    if (!mc?.registerTool) return;

    const slugArg = (what: string) => ({
      type: "object",
      properties: { slug: { type: "string", description: `${what} slug from the list tool` } },
      required: ["slug"],
    });
    const noArgs = { type: "object", properties: {} };
    const open = (path: string) => {
      window.location.assign(path);
      return text(`Opening ${path}`);
    };
    const tools: WebMcpTool[] = [
      { name: "list_services", description: "List the AC services offered in Dubai.", inputSchema: noArgs, annotations: { readOnlyHint: true }, execute: () => text(services) },
      { name: "list_areas", description: "List the Dubai areas covered.", inputSchema: noArgs, annotations: { readOnlyHint: true }, execute: () => text(areas) },
      { name: "get_contact_options", description: "Phone, WhatsApp, email, opening hours and the contact page.", inputSchema: noArgs, annotations: { readOnlyHint: true }, execute: () => text(contact) },
      {
        name: "open_service_page",
        description: "Open the page for one AC service, which includes a form to request a technician.",
        inputSchema: slugArg("Service"),
        execute: (a) => {
          const slug = String(a.slug ?? "");
          return services.some((s) => s.slug === slug) ? open(`/services/${slug}`) : text("Unknown service slug. Call list_services first.");
        },
      },
      {
        name: "open_area_page",
        description: "Open the page for one Dubai area we serve.",
        inputSchema: slugArg("Area"),
        execute: (a) => {
          const slug = String(a.slug ?? "");
          return areas.some((x) => x.slug === slug) ? open(`/areas/${slug}`) : text("Unknown area slug. Call list_areas first.");
        },
      },
    ];

    for (const t of tools) {
      try {
        mc.registerTool?.(t);
      } catch {
        /* already registered or unsupported: ignore */
      }
    }
    return () => {
      for (const t of tools) {
        try {
          mc.unregisterTool?.(t.name);
        } catch {
          /* ignore */
        }
      }
    };
  }, [services, areas, contact]);

  return null;
}
