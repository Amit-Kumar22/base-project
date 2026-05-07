import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

// ─── Route Definitions ────────────────────────────────────────────────────────

/** Routes accessible without any authentication */
const PUBLIC_ROUTES = ["/login"];

/**
 * Routes only accessible by ADMIN role.
 * Add any new admin-only pages here — startsWith matching is used,
 * so "/leads" covers "/leads/123" automatically.
 */
const ADMIN_ROUTES = [
  "/dashboard",
  "/report",
  "/leads",
  "/employee-manage",
  "/file-upload",
  "/lead-campaigns",
  "/profile",
];

/**
 * Routes only accessible by EMPLOYEE role.
 * All /employee/* sub-routes are automatically covered via startsWith.
 */
const EMPLOYEE_ROUTES = ["/employee"];

// ─── Middleware ───────────────────────────────────────────────────────────────

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Read the JWT access token stored as an httpOnly cookie (set during login)
  const token = request.cookies.get("accessToken")?.value;

  /**
   * Read the role cookie set alongside the token during login.
   * This is needed because your API returns role inside `data.role`
   * (not embedded in the JWT payload itself).
   * We normalise to uppercase so comparisons are always consistent.
   */
  const roleCookie = request.cookies.get("userRole")?.value?.toUpperCase();

  const isPublicRoute = PUBLIC_ROUTES.includes(pathname);
  const isAdminRoute = ADMIN_ROUTES.some((route) => pathname.startsWith(route));
  const isEmployeeRoute = EMPLOYEE_ROUTES.some((route) =>
    pathname.startsWith(route)
  );

  // ── 1. No token present ────────────────────────────────────────────────────
  if (!token) {
    // Unauthenticated user trying to open a protected page → send to /login
    if (isAdminRoute || isEmployeeRoute) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    // Public routes (e.g. /login) are always accessible without a token
    return NextResponse.next();
  }

  // ── 2. Token present → verify and decode ──────────────────────────────────
  try {
    /**
     * JWT_SECRET must match the secret your backend uses to sign tokens.
     * Set it in .env.local:  JWT_SECRET=your_super_secret_key
     * Never expose this value on the client side.
     */
    const secret = new TextEncoder().encode(process.env.JWT_SECRET);
    const { payload } = await jwtVerify(token, secret);

    /**
     * Role Resolution — Professional Best Practice (two-layer fallback):
     *
     * Priority 1 → role embedded inside JWT payload    (most secure, zero extra cookie)
     * Priority 2 → userRole cookie set at login time   (fallback for your current API)
     *
     * Your API currently returns role inside `data.role`, NOT inside the JWT
     * payload. The login handler (lib/auth.ts) stores it in the `userRole`
     * cookie so that middleware can perform role checks without an extra API call.
     *
     * If your backend ever starts embedding role inside the JWT token directly,
     * Priority 1 will take over automatically — no changes needed here.
     */
    const jwtRole = (payload.role as string | undefined)?.toUpperCase();
    const role = jwtRole || roleCookie || "";

    // ── 2a. Authenticated user visiting /login → redirect to their dashboard
    if (isPublicRoute) {
      const destination =
        role === "EMPLOYEE" ? "/employee/dashboard" : "/dashboard";
      return NextResponse.redirect(new URL(destination, request.url));
    }

    // ── 2b. EMPLOYEE trying to access ADMIN-only routes → send to employee area
    if (role === "EMPLOYEE" && isAdminRoute) {
      return NextResponse.redirect(
        new URL("/employee/dashboard", request.url)
      );
    }

    // ── 2c. ADMIN trying to access EMPLOYEE-only routes → send to admin area
    if (role === "ADMIN" && isEmployeeRoute) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // ── 2d. All checks passed → allow the request
    return NextResponse.next();
  } catch {
    /**
     * Token is present but invalid (expired, tampered, wrong secret).
     * Clear both auth cookies and send the user to login for a fresh session.
     */
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete("accessToken");
    response.cookies.delete("userRole");
    return response;
  }
}

// ─── Matcher ──────────────────────────────────────────────────────────────────

export const config = {
  /**
   * Run middleware on every route EXCEPT:
   *  - Next.js internals  (_next/static, _next/image)
   *  - API routes         (/api/*)
   *  - Static assets      (favicon, images, fonts, etc.)
   */
  matcher: [
    "/((?!api|_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
