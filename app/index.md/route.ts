import { homeMarkdown, markdownHeaders } from "@/lib/agent-content";

// Markdown version of the homepage. Also served at "/" when an agent sends
// Accept: text/markdown (see proxy.ts).
export const dynamic = "force-static";

export function GET() {
  return new Response(homeMarkdown(), { headers: markdownHeaders });
}
