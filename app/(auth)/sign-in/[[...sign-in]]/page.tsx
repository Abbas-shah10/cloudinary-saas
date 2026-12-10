import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";

export default function Page() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#111113]">
      <Suspense
        fallback={
          <div className="text-zinc-400 text-sm animate-pulse">
            Loading signup form...
          </div>
        }
      >
        <SignIn
          appearance={{
            // 1. Target CSS Global variables (Design Tokens)
            variables: {
              colorPrimary: "#3b82f6", // Your brand color
              colorBackground: "#18181b",
              borderRadius: "0.5rem",
              colorForeground: "#ffffff",
            },
            // 2. Pass exact Tailwind classes directly into internal components
            elements: {
              formButtonPrimary:
                "bg-blue-600 hover:bg-blue-700 text-sm normal-case dynamic-shadow",
              card: "border border-zinc-800 bg-zinc-900 shadow-xl",
              headerTitle: "text-2xl font-bold tracking-tight",
            },
          }}
        />
      </Suspense>
    </div>
  );
}
