import { llmsTxt } from "@/lib/agent-content";

// llms.txt (https://llmstxt.org): a plain-text summary of the site and its key
// pages for AI agents.
export const dynamic = "force-static";

export function GET() {
  return new Response(llmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
