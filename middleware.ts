import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const privateUrl = ["/social-share", "/video-upload"];

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth();
  const currentUrl = new URL(req.url);
  const pathname = currentUrl.pathname;

  const isPrivate = privateUrl.some((route) => pathname.startsWith(route));

  // Performance/UX optimization: Redirect logged-in users away from auth pages
  const isAuthPage = pathname === "/sign-in" || pathname === "/sign-up";

  if (pathname === "/") {
    return NextResponse.redirect(new URL("/home", req.url));
  }

  if (userId && isAuthPage) {
    return NextResponse.redirect(new URL("/home", req.url));
  }

  if (!userId && isPrivate) {
    return NextResponse.redirect(new URL("/sign-in", req.url));
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)",
    "/(api|trpc)/(.*)",
    "/",
    "/social-share",
    "/video-upload",
  ],
};
