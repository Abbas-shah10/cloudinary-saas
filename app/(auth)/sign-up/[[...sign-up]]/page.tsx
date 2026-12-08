import { SignUp } from "@clerk/nextjs";
import { Suspense } from "react";

export default function page() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <Suspense
        fallback={
          <div className="text-white text-sm animate-pulse">
            Loading signup form...
          </div>
        }
      >
        <SignUp
          appearance={{
            // 1. Core design tokens & typography variables
            variables: {
              colorPrimary: "#3b82f6", // Primary buttons and active border ring highlights
              colorBackground: "#18181b", // Deep dark background for the container
              colorForeground: "#ffffff", // Primary text: Header titles and field labels
              colorMutedForeground: "#a1a1aa", // Muted text: Placeholders, descriptions, and rules
              borderRadius: "0.5rem", // Unified border radius throughout the widget
            },
            // 2. Component structural targeting with Tailwind CSS
            elements: {
              // Main component shells
              card: "border border-zinc-800 bg-zinc-900 shadow-2xl",
              headerTitle: "text-2xl font-bold tracking-tight text-white",
              headerSubtitle: "text-sm text-zinc-400",

              // Sign-up inputs & layout rules
              formFieldLabel: "text-black font-medium text-xs mb-1",
              formInput:
                "border border-zinc-800 focus:ring-1 focus:ring-blue-500 rounded-md transition-all text-sm h-10",

              // 💡 Registration Specifics: Password indicators & security checks
              passwordStrengthMeter: "bg-zinc-800 rounded-full h-1 mt-2",
              passwordStrengthText: "text-xs font-medium text-zinc-400 mt-1",

              // Buttons and Interactive elements
              formButtonPrimary:
                "w-full bg-blue-600 hover:bg-blue-700 text-sm font-semibold normal-case h-10 shadow-md transition-all duration-150 active:scale-[0.98]",

              // OAuth/Social connections wrapper (Google, GitHub, etc.)
              socialButtonsBlockButton:
                "border border-zinc-800 bg-zinc-800/40 hover:bg-zinc-800 text-sm text-zinc-200 transition-colors h-10",
              socialButtonsBlockButtonText: "font-medium text-zinc-200",

              // Dividers ("or")
              dividerRow: "text-zinc-600",
              dividerText: "text-xs uppercase tracking-wider text-zinc-500",

              // Footer redirect links ("Already have an account? Sign in")
              footerActionText: "text-zinc-400 text-xs",
              footerActionLink:
                "text-blue-500 hover:text-blue-400 hover:underline font-medium transition-colors text-xs",
            },
          }}
        />
      </Suspense>
    </div>
  );
}
