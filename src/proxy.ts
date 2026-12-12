import { NextResponse, type NextRequest } from "next/server";
import { siteConfig } from "@/lib/site-config";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/admin-token";

// One address for the whole site. The bare domain and Vercel's *.vercel.app
// address both serve the same pages, which search engines can treat as
// duplicates; send them permanently to www. Off until the real domain is
// live and connected in Vercel: set CANONICAL_REDIRECT=1 then, or the
// *.vercel.app preview would redirect to a domain that doesn't exist yet.
const CANONICAL_HOST = new URL(siteConfig.url).host;
const REDIRECT_ON = process.env.CANONICAL_REDIRECT === "1";

export async function proxy(request: NextRequest) {
  const host = request.headers.get("host") ?? "";
  const isDuplicate =
    REDIRECT_ON &&
    (host === CANONICAL_HOST.replace(/^www\./, "") ||
      (host.endsWith(".vercel.app") && host !== CANONICAL_HOST));

  if (isDuplicate) {
    const url = request.nextUrl.clone();
    url.protocol = "https";
    url.host = CANONICAL_HOST;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  // Admin panel: logged-out visitors go to the login page. Each admin page
  // and action checks the session again (see src/lib/admin-auth.ts).
  const { pathname } = request.nextUrl;
  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    const ok = await verifySessionToken(
      request.cookies.get(ADMIN_COOKIE)?.value,
    );
    if (!ok) return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  // Skip static assets and Next internals; no point redirecting those.
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
