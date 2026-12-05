import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { Menus } from "./app/(root)/App_Chunks/Components/Menus";

type MenuItem = { name: string; route: string };
type MenuGroup = { title: string; route: string; points: MenuItem[] };
type TopMenu = { route?: string; dropdown: boolean; points?: (MenuGroup | MenuItem)[] };

// Old query-param routes (e.g. /mainland?name=Dubai+Mainland) and the
// clean section each one maps to.
const LEGACY_SECTIONS: Record<string, string> = {
  "/mainland": "/business-formation/mainland",
  "/freezone": "/business-formation/freezone",
  "/offshore": "/business-formation/offshore",
  "/banking-assistance": "/banking-assistance",
  "/accounting": "/business-solutions/accounting",
  "/elite-services": "/business-solutions/elite-services",
  "/eliteservices": "/business-solutions/elite-services",
  "/otherservices": "/business-solutions/corporate-services",
};

// section path -> { lowercased service name -> clean path }
const SECTION_ITEMS: Record<string, Record<string, string>> = {};
for (const menu of Menus as TopMenu[]) {
  if (!menu.dropdown || !menu.route) continue;
  for (const point of menu.points ?? []) {
    if ("points" in point) {
      const section = `/${menu.route}/${point.route.toLowerCase()}`;
      SECTION_ITEMS[section] ??= {};
      for (const item of point.points) {
        SECTION_ITEMS[section][item.name.toLowerCase()] = `${section}/${item.route}`;
      }
    } else {
      const section = `/${menu.route}`;
      SECTION_ITEMS[section] ??= {};
      SECTION_ITEMS[section][point.name.toLowerCase()] = `${section}/${point.route}`;
    }
  }
}

function legacyRedirect(request: NextRequest): NextResponse | null {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname === "/About") {
    return NextResponse.redirect(new URL("/about", request.url), 301);
  }

  const section = LEGACY_SECTIONS[pathname.toLowerCase()];
  if (!section) return null;
  // /banking-assistance itself is only legacy when it carries ?name=
  if (pathname === "/banking-assistance" && !searchParams.has("name")) return null;

  const items = SECTION_ITEMS[section] ?? {};
  const name = searchParams.get("name")?.toLowerCase().trim() ?? "";
  const target = items[name] ?? Object.values(items)[0];
  if (!target) return null;

  const url = new URL(target, request.url);
  const anchor = searchParams.get("target");
  if (anchor) url.hash = anchor;
  return NextResponse.redirect(url, 301);
}

export function middleware(request: NextRequest) {
  const redirect = legacyRedirect(request);
  if (redirect) return redirect;

  if (request.nextUrl.pathname.startsWith("/dashboard")) {
    const token = request.cookies.get("admin-auth")?.value;
    if (!token) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/About",
    "/mainland",
    "/freezone",
    "/offshore",
    "/Banking-Assistance",
    "/banking-assistance",
    "/Accounting",
    "/accounting",
    "/elite-services",
    "/eliteServices",
    "/otherServices",
    "/otherservices",
  ],
};
