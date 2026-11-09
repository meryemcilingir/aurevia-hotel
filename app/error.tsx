"use client";

import { LuxuryButton, LuxuryLink } from "@/components/ui/LuxuryButton";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="flex min-h-[80svh] items-center bg-espresso pt-28 pb-20">
      <div className="container-site">
        <p className="eyebrow text-champagne">Something went wrong</p>
        <h1 className="display-lg mt-6 max-w-[16ch] text-ivory">This page could not be shown</h1>
        <p className="body-copy mt-6 max-w-md text-ivory/70">
          Please try again — or return to the home page.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <LuxuryButton variant="solid" onClick={reset}>
            Try again
          </LuxuryButton>
          <LuxuryLink href="/">Return home</LuxuryLink>
        </div>
      </div>
    </section>
  );
}
