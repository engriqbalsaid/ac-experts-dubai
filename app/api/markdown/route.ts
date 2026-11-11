import { homeMarkdown, markdownHeaders } from "@/lib/agent-content";

// The Markdown homepage served at "/" to agents that send Accept: text/markdown
// (proxy.ts rewrites those requests here). Kept out of shared caches so a cache
// that ignored Vary could never hand it to a browser; /index.md stays cacheable.
export const dynamic = "force-dynamic";

export function GET() {
  return new Response(homeMarkdown(), { headers: { ...markdownHeaders, "Cache-Control": "private, no-cache" } });
}
