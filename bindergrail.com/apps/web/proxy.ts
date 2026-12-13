import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

export async function proxy(request: NextRequest) {
  let response = NextResponse.next({ request });

  // Only run auth logic if Supabase is configured
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return response;
  }

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  // Refresh session
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const pathname = request.nextUrl.pathname;

  // Protect /account and /newsletter/[id] — redirect to /login if not authenticated
  // Note: /newsletter index is public; only sub-routes (individual issues) are protected
  const isProtected =
    pathname.startsWith("/account") ||
    (pathname.startsWith("/newsletter/") && pathname !== "/newsletter/");

  if (!user && isProtected) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    // An issue link keeps its id, so sign-in can carry on to the article.
    url.search = pathname.startsWith("/newsletter/")
      ? new URLSearchParams({ issue: pathname.split("/")[2] ?? "" }).toString()
      : "";
    return NextResponse.redirect(url);
  }

  return response;
}

export const config = {
  matcher: [
    // games/ is a static game: no auth or session work needed for its files.
    "/((?!_next/static|_next/image|favicon.ico|games/|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
