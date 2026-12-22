import { NextResponse, type NextRequest } from "next/server";
import { getLiveSlugs } from "@/features/catalog/slugs";

/* Unknown university and program pages get a real 404 status.
   Pages stream with Cache Components, so once rendering starts the status is already 200;
   checking the slug here, before rendering, is the only way to send a true 404. */

export const config = {
  matcher: ["/universities/:slug", "/programs/:slug"],
};

export async function proxy(request: NextRequest) {
  const [, section, slug] = request.nextUrl.pathname.split("/");
  const slugs = await getLiveSlugs();
  if (!slugs) return NextResponse.next();
  const known = section === "universities" ? slugs.universities : slugs.programs;
  if (known.has(decodeURIComponent(slug))) return NextResponse.next();
  /* No page lives here, so Next.js renders app/not-found.tsx with a 404 status */
  return NextResponse.rewrite(new URL("/_not-found-page", request.url), { status: 404 });
}
