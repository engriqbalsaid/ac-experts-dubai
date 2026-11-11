import { getService, services } from "@/lib/services";
import { getArea, areas } from "@/lib/areas";
import { site, faqs } from "@/lib/site";
import { areaList, contactInfo, serviceList } from "@/lib/agent-content";

// A small, read-only MCP server (Streamable HTTP transport, stateless, JSON
// responses) that lets AI agents look up our AC services, areas, contact details
// and FAQs. It is served at /api/mcp and described by the Server Card at
// /.well-known/mcp/server-card.json. It never writes anything: bookings still go
// through the enquiry form, WhatsApp or a phone call.

export const MCP_SERVER_NAME = "acexpertsdubai";
export const MCP_SERVER_TITLE = site.name;
export const MCP_SERVER_VERSION = "1.0.0";
export const MCP_ENDPOINT = `${site.url}/api/mcp`;
export const SUPPORTED_PROTOCOL_VERSIONS = ["2025-11-25", "2025-06-18", "2025-03-26", "2024-11-05"];
export const MCP_INSTRUCTIONS =
  "Look up the AC repair, maintenance, installation and cleaning services offered by AC Experts Dubai, the Dubai areas it covers, its contact details and FAQs. To book or get a quote, send the customer to the contact page, WhatsApp or the phone number from get_contact_info.";

const readOnly = { readOnlyHint: true, openWorldHint: false };
const noInput = { type: "object", properties: {}, additionalProperties: false };

export const mcpTools = [
  {
    name: "list_services",
    title: "List services",
    description: "List every AC service offered in Dubai, with a short description and page URL.",
    inputSchema: noInput,
    annotations: readOnly,
  },
  {
    name: "get_service",
    title: "Get service details",
    description: "Get the details of one AC service: overview, what is included, how the work is done and its FAQs.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", enum: services.map((s) => s.slug), description: "Service slug, as returned by list_services." },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: readOnly,
  },
  {
    name: "list_areas",
    title: "List areas",
    description: "List the Dubai areas covered, with a short description and page URL.",
    inputSchema: noInput,
    annotations: readOnly,
  },
  {
    name: "get_area",
    title: "Get area details",
    description: "Get local details for one Dubai area: what is covered there and the most requested services.",
    inputSchema: {
      type: "object",
      properties: {
        slug: { type: "string", enum: areas.map((a) => a.slug), description: "Area slug, as returned by list_areas." },
      },
      required: ["slug"],
      additionalProperties: false,
    },
    annotations: readOnly,
  },
  {
    name: "get_contact_info",
    title: "Get contact details",
    description: "Get the phone number, WhatsApp link, email, location and opening hours.",
    inputSchema: noInput,
    annotations: readOnly,
  },
  {
    name: "get_faqs",
    title: "Get FAQs",
    description: "Get answers to common questions about AC services, servicing frequency, cost and booking.",
    inputSchema: noInput,
    annotations: readOnly,
  },
] as const;

type JsonRpcId = string | number | null;
interface JsonRpcRequest {
  jsonrpc?: string;
  id?: JsonRpcId;
  method?: string;
  params?: Record<string, unknown>;
}

const ok = (id: JsonRpcId, result: unknown) => ({ jsonrpc: "2.0", id, result });
const fail = (id: JsonRpcId, code: number, message: string) => ({ jsonrpc: "2.0", id, error: { code, message } });

function toolResult(data: unknown) {
  return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }], structuredContent: data, isError: false };
}

const toolError = (text: string) => ({ content: [{ type: "text", text }], isError: true });

function callTool(name: string, args: Record<string, unknown>) {
  switch (name) {
    case "list_services":
      return toolResult({ services: serviceList() });
    case "get_service": {
      const s = typeof args.slug === "string" ? getService(args.slug) : undefined;
      if (!s) return toolError("Unknown service slug. Call list_services for valid slugs.");
      return toolResult({
        slug: s.slug,
        name: s.h1,
        description: s.metaDescription,
        intro: s.intro,
        includes: s.includes,
        sections: s.sections,
        faqs: s.faqs,
        url: `${site.url}/services/${s.slug}`,
      });
    }
    case "list_areas":
      return toolResult({ areas: areaList() });
    case "get_area": {
      const a = typeof args.slug === "string" ? getArea(args.slug) : undefined;
      if (!a) return toolError("Unknown area slug. Call list_areas for valid slugs.");
      return toolResult({
        slug: a.slug,
        name: a.name,
        description: a.metaDescription,
        intro: a.intro,
        local: a.local,
        popularServices: a.popular.map((slug) => getService(slug)?.h1 ?? slug),
        faqs: a.faqs,
        url: `${site.url}/areas/${a.slug}`,
      });
    }
    case "get_contact_info":
      return toolResult(contactInfo());
    case "get_faqs":
      return toolResult({ faqs });
    default:
      return null;
  }
}

// Handles one JSON-RPC message. Returns undefined for notifications (no reply).
export function handleMcpMessage(message: JsonRpcRequest) {
  const isNotification = message.id === undefined;
  const id = message.id ?? null;
  if (message.jsonrpc !== "2.0" || typeof message.method !== "string") {
    return isNotification ? undefined : fail(id, -32600, "Invalid Request");
  }
  if (isNotification) return undefined;

  const params = message.params ?? {};
  switch (message.method) {
    case "initialize": {
      const requested = typeof params.protocolVersion === "string" ? params.protocolVersion : "";
      return ok(id, {
        protocolVersion: SUPPORTED_PROTOCOL_VERSIONS.includes(requested) ? requested : SUPPORTED_PROTOCOL_VERSIONS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: { name: MCP_SERVER_NAME, title: MCP_SERVER_TITLE, version: MCP_SERVER_VERSION, websiteUrl: site.url },
        instructions: MCP_INSTRUCTIONS,
      });
    }
    case "ping":
      return ok(id, {});
    case "tools/list":
      return ok(id, { tools: mcpTools });
    case "tools/call": {
      const name = typeof params.name === "string" ? params.name : "";
      const args = (params.arguments ?? {}) as Record<string, unknown>;
      const result = callTool(name, args);
      return result ? ok(id, result) : fail(id, -32602, `Unknown tool: ${name}`);
    }
    default:
      return fail(id, -32601, `Method not found: ${message.method}`);
  }
}
