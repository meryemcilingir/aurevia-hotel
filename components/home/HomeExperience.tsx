"use client";

import { useRef, useState } from "react";
import { ArrivalSection } from "@/components/home/ArrivalSection";
import { HeroSection } from "@/components/home/HeroSection";
import {
  scrollPastIntro,
  scrollToSection,
  useHomeAnimations,
} from "@/components/home/useHomeAnimations";
import { SiteNav } from "@/components/SiteNav";
import { NoticeDialog, type Notice } from "@/components/ui/NoticeDialog";

export function HomeExperience() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  useHomeAnimations(rootRef);

  return (
    <div ref={rootRef} className="contents">
      {/* Fixed elements stay outside the ScrollSmoother content. */}
      <SiteNav
        onHome={() => scrollToSection(0)}
        onBookNow={() => setNotice("reservations")}
      />

      <div id="smooth-wrapper">
        <main id="smooth-content" className="bg-espresso">
          <HeroSection
            onScrollCue={scrollPastIntro}
            onExplore={() => scrollToSection("#arrival")}
            onViewSuites={() => setNotice("rooms")}
          />
          <ArrivalSection />
        </main>
      </div>

      {notice && (
        <NoticeDialog notice={notice} onClose={() => setNotice(null)} />
      )}
    </div>
  );
}
