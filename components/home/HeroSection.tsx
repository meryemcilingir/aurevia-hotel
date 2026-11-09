import { LuxuryButton } from "@/components/ui/LuxuryButton";

interface HeroSectionProps {
  onScrollCue: () => void;
  onExplore: () => void;
  onViewSuites: () => void;
}

/**
 * A pinned entrance whose video frame follows the scroll position. The video
 * source and every animation are attached by `useHomeAnimations`.
 */
export function HeroSection({
  onScrollCue,
  onExplore,
  onViewSuites,
}: HeroSectionProps) {
  return (
    <section
      data-hero
      data-video="loading"
      aria-label="Aurevia Grand Hotel & Resort"
      className="relative h-svh min-h-[30rem] overflow-hidden bg-espresso"
    >
      <video
        data-hero-video
        muted
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden="true"
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="hero-vignette absolute inset-0" />
      <div data-hero-end-shade className="hero-end-shade absolute inset-0" />
      <div data-hero-dim className="absolute inset-0 bg-espresso opacity-0" />

      <div
        data-hero-opening
        className="hero-opening absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <h1
          data-intro
          data-hero-wordmark
          className="hero-wordmark font-serif text-ivory"
        >
          AUREVIA
        </h1>
        <p
          data-intro
          data-intro-tagline
          className="mt-5 font-serif text-[clamp(1.2rem,2.2vw,1.75rem)] text-ivory italic sm:mt-7"
        >
          A Sanctuary Beyond the Ordinary
        </p>
      </div>

      <div
        data-hero-cue
        className="absolute inset-x-0 bottom-7 flex justify-center"
      >
        <button
          type="button"
          data-intro
          data-intro-cue
          onClick={onScrollCue}
          className="scroll-cue"
        >
          Scroll to explore
          <span aria-hidden="true" className="scroll-cue-line" />
        </button>
      </div>

      <div
        data-hero-end
        className="pointer-events-none relative flex h-full *:pointer-events-auto flex-col justify-end px-6 pb-[max(4rem,12svh)] sm:px-10 md:justify-center md:px-16 md:pt-16 md:pb-0 lg:px-24"
      >
        <p className="eyebrow flex items-center gap-4 text-champagne-soft">
          <span className="block h-px w-10 bg-champagne/70" />
          Grand Hotel &amp; Resort
        </p>
        <h2 className="hero-headline mt-7 max-w-[13ch] font-serif text-ivory">
          A Sanctuary Beyond the Ordinary
        </h2>
        <div className="mt-10 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:gap-4">
          <LuxuryButton variant="solid" arrow onClick={onExplore}>
            Explore the Hotel
          </LuxuryButton>
          <LuxuryButton onClick={onViewSuites}>View Suites</LuxuryButton>
        </div>
      </div>
    </section>
  );
}
