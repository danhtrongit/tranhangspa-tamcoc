import { NextRequest, NextResponse } from "next/server";
import { defaultLocale, isLocale, locales, type Locale } from "@/i18n/config";

/** Best supported language from Accept-Language: highest q first, then the order in the header. */
function fromAcceptLanguage(header: string): Locale | undefined {
  return header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().toLowerCase().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      const weight = q ? Number(q.slice(2)) : 1;
      return { lang: tag.trim().split("-")[0], q: Number.isNaN(weight) ? 0 : weight };
    })
    .filter((x) => x.q > 0)
    .sort((a, b) => b.q - a.q) // stable: equal weights keep the header order
    .map((x) => x.lang)
    .find(isLocale);
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return NextResponse.next();

  const cookie = request.cookies.get("NEXT_LOCALE")?.value;
  const locale =
    cookie && isLocale(cookie)
      ? cookie
      : (fromAcceptLanguage(request.headers.get("accept-language") ?? "") ?? defaultLocale);

  // The query string stays as it is, so gclid and utm tags survive. The address is the one the visitor used: behind nginx,
  // with the server listening on 127.0.0.1, nextUrl would say "localhost:3001".
  const first = (name: string) => request.headers.get(name)?.split(",")[0].trim();
  const host = first("x-forwarded-host") || first("host") || request.nextUrl.host;
  const protocol = first("x-forwarded-proto") || request.nextUrl.protocol.replace(":", "");
  const path = `/${locale}${pathname === "/" ? "" : pathname}${request.nextUrl.search}`;
  const response = NextResponse.redirect(new URL(path, `${protocol}://${host}`));
  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  // Everything except Next internals, the API, the admin pages, /review (redirect in next.config.mjs)
  // and any path with a file extension. This is the only list; the code above does not repeat it.
  matcher: ["/((?!(?:_next|api|admin|review)(?:/|$)|.*\\.[^/]+$).*)"],
};
