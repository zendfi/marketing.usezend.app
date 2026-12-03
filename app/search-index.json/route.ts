import { searchIndex } from "@/lib/handbook";

// Written once at build time as a static file, fetched by the search box when it opens.
export const dynamic = "force-static";

export function GET() {
  return Response.json(searchIndex());
}
