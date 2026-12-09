"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useClerk, useUser } from "@clerk/nextjs";

import {
  LogOutIcon,
  LayoutDashboardIcon,
  UploadIcon,
  ImageIcon,
} from "lucide-react";
import { usePathname } from "next/navigation";

const sidebarItems = [
  {
    href: "/home",
    label: "Home",
    icon: LayoutDashboardIcon,
  },
  {
    href: "/social-share",
    label: "Social Share",
    icon: ImageIcon,
  },
  {
    href: "/video-upload",
    label: "Video Upload",
    icon: UploadIcon,
  },
];

export default function LayoutPage({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { signOut } = useClerk();
  const { user } = useUser();
  const initials =
    [user?.firstName?.[0], user?.lastName?.[0]].filter(Boolean).join("") ||
    user?.emailAddresses[0]?.emailAddress[0]?.toUpperCase() ||
    "WS";

  const handleSignOut = async () => {
    await signOut({ redirectUrl: "/sign-in" });
  };

  return (
    <div className="h-dvh overflow-hidden bg-[#09090b] text-zinc-100">
      <div
        className="pointer-events-none fixed inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -top-40 left-1/3 h-96 w-96 rounded-full bg-violet-600/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-cyan-500/5 blur-3xl" />
      </div>

      <div className="relative mx-auto flex h-full min-h-0 max-w-[1600px]">
        <aside className="hidden h-full w-64 shrink-0 border-r border-white/8 bg-zinc-950/60 p-5 backdrop-blur-xl md:flex md:flex-col">
          <Link
            href="/social-share"
            className="mb-10 flex items-center gap-3 px-2"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-950/40">
              <ImageIcon className="h-5 w-5" />
            </span>
            <span className="text-lg font-semibold tracking-tight">
              Cloudinary<span className="text-violet-400">+</span>
            </span>
          </Link>

          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Workspace
          </p>
          <nav aria-label="Main navigation" className="space-y-1">
            {sidebarItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-white/6 hover:text-white ${pathname === item.href ? "bg-white/8 text-white" : "text-zinc-400"}`}
              >
                <span
                  className={`transition group-hover:text-violet-300 ${pathname === item.href ? "text-violet-300" : "text-zinc-500"}`}
                >
                  <item.icon className="h-4 w-4" />
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl border border-white/8 bg-linear-to-br from-white/6 to-transparent p-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/6 text-xs font-semibold uppercase text-violet-200">
                {initials}
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-zinc-200">
                  {user?.fullName ?? "Workspace account"}
                </p>
                <p className="truncate text-xs text-zinc-500">
                  {user?.emailAddresses[0]?.emailAddress ?? "Manage your media"}
                </p>
              </div>
            </div>
          </div>
        </aside>

        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-10 border-b border-white/8 bg-zinc-950/70 px-5 py-4 backdrop-blur-xl sm:px-8">
            <div className="flex items-center justify-between gap-4">
              <Link
                href="/video-share"
                className="flex items-center gap-2 font-semibold tracking-tight md:hidden"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-violet-500 to-indigo-600 text-sm">
                  C
                </span>
                Cloudinary<span className="text-violet-400">+</span>
              </Link>
              <nav
                aria-label="Mobile navigation"
                className="flex items-center gap-1 md:hidden"
              >
                {sidebarItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`rounded-lg p-2 transition hover:bg-white/6 hover:text-white ${pathname === item.href ? "bg-white/8 text-violet-300" : "text-zinc-400"}`}
                  >
                    <item.icon className="h-5 w-5" />
                  </Link>
                ))}
              </nav>
              <div className="hidden min-w-0 md:block">
                <p className="text-sm font-medium text-zinc-200">
                  Media workspace
                </p>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Upload, share, and manage your media
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/6 text-xs font-semibold uppercase text-violet-200"
                  aria-label={user?.fullName ?? "Workspace account"}
                  title={
                    user?.fullName ??
                    user?.emailAddresses[0]?.emailAddress ??
                    "Workspace account"
                  }
                >
                  {initials}
                </div>
                {user ? (
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/6 hover:text-white"
                    aria-label="Sign out"
                  >
                    <LogOutIcon className="h-4 w-4" />
                    <span className="hidden sm:inline">Sign out</span>
                  </button>
                ) : (
                  <Link
                    href="/sign-in"
                    className="rounded-lg border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-200 transition hover:border-violet-300/40 hover:bg-violet-500/20 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
                  >
                    Sign in
                  </Link>
                )}
              </div>
            </div>
          </header>

          <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-8 sm:px-8 sm:py-10">
            <div className="mx-auto w-full max-w-6xl">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
