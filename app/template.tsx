"use client";

import { usePathname } from "next/navigation";
import { useRef } from "react";
import { usePageMotion } from "@/components/motion/usePageMotion";

/**
 * Wraps every page in its own motion scope.
 *
 * A root template only re-mounts when the top-level segment changes, so
 * /rooms → /rooms/ocean-suite (or one room → another) would otherwise keep
 * the previous page's GSAP context. Keying by pathname makes every
 * navigation unmount the old tree whole — React never has to reconcile
 * markup that SplitText or a ScrollTrigger pin has rearranged — and the
 * motion setup runs again for the new page.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  usePageMotion(ref, pathname);
  return (
    <div key={pathname} ref={ref}>
      {children}
    </div>
  );
}
