import { LuxuryLink } from "@/components/ui/LuxuryButton";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] items-center bg-espresso pt-28 pb-20">
      <div className="container-site">
        <p className="eyebrow text-champagne">Page not found</p>
        <h1 className="display-xl mt-6 max-w-[14ch] text-ivory">This door leads nowhere</h1>
        <p className="body-copy mt-6 max-w-md text-ivory/70">
          The page you were looking for doesn&apos;t exist. Let us take you back
          somewhere quieter.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <LuxuryLink href="/" variant="solid" arrow>
            Return home
          </LuxuryLink>
          <LuxuryLink href="/rooms">Rooms &amp; Suites</LuxuryLink>
        </div>
      </div>
    </section>
  );
}
