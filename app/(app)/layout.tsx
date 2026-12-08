import Link from "next/link";
import type { ReactNode } from "react";

const navigation = [
  {
    href: "/home",
    label: "Home",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <path
          d="M3 9.75 12 3l9 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25H5.25A2.25 2.25 0 0 1 3 20.25V9.75Z"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M9 22.5v-6a3 3 0 0 1 6 0v6"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    href: "/video-upload",
    label: "Video Upload",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <rect
          x="3"
          y="5"
          width="13"
          height="14"
          rx="3"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="m16 10 5-3v10l-5-3v-4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    href: "/image-upload",
    label: "Image upload",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-5 w-5"
      >
        <rect
          x="3"
          y="3"
          width="18"
          height="18"
          rx="4"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <circle
          cx="8.5"
          cy="8.5"
          r="1.5"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="m21 15-5-5L5 21"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export default function LayoutPage({ children }: { children: ReactNode }) {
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
        <aside className="hidden h-full w-64 shrink-0 border-r border-white/[0.08] bg-zinc-950/60 p-5 backdrop-blur-xl md:flex md:flex-col">
          <Link
            href="/video-share"
            className="mb-10 flex items-center gap-3 px-2"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-950/40">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path
                  d="M4 7.5 12 3l8 4.5v9L12 21l-8-4.5v-9Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path d="m9 10 6 3-6 3v-6Z" fill="currentColor" />
              </svg>
            </span>
            <span className="text-lg font-semibold tracking-tight">
              Cloudinary<span className="text-violet-400">+</span>
            </span>
          </Link>

          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Workspace
          </p>
          <nav aria-label="Main navigation" className="space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.06] hover:text-white"
              >
                <span className="text-zinc-500 transition group-hover:text-violet-300">
                  {item.icon}
                </span>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto rounded-2xl border border-white/8 bg-linear-to-br from-white/6 to-transparent p-4">
            <div className="mb-2 flex items-center gap-2 text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
              Your workspace
            </div>
            <p className="text-xs leading-5 text-zinc-500">
              Your media tools, all in one place.
            </p>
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
                {navigation.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-label={item.label}
                    title={item.label}
                    className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/6 hover:text-white"
                  >
                    {item.icon}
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
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/6 text-xs font-semibold text-violet-200">
                WS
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
