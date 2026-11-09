"use client";

import { useEffect, useRef } from "react";
import { Monogram } from "@/components/brand/Monogram";
import { LuxuryButton } from "@/components/ui/LuxuryButton";

const NAV_ITEMS = ["Rooms", "Experiences", "Dining", "Wellness", "Gallery"];

interface SiteNavProps {
  onHome: () => void;
  onBookNow: () => void;
}

/** Scroll state (`is-scrolled`, `is-hidden`) is applied by `useHomeAnimations`. */
export function SiteNav({ onHome, onBookNow }: SiteNavProps) {
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeMenu = () => menuRef.current?.close();
    desktop.addEventListener("change", closeMenu);
    return () => desktop.removeEventListener("change", closeMenu);
  }, []);

  return (
    <header data-nav className="site-nav fixed inset-x-0 top-0 z-40">
      <nav
        aria-label="Main"
        className="site-nav-bar flex items-center justify-between px-6 sm:px-10 md:px-16"
      >
        <button
          type="button"
          data-nav-item
          onClick={onHome}
          aria-label="Aurevia, back to top"
          className="group flex items-center gap-3"
        >
          <Monogram className="h-8 w-7 text-champagne transition-colors duration-500 group-hover:text-champagne-soft" />
          <span className="flex flex-col items-start leading-none">
            <span className="font-serif text-[1.3rem] tracking-[0.14em] text-ivory">
              AUREVIA
            </span>
            <span className="mt-1.5 text-[0.5rem] tracking-[0.34em] text-champagne/80 uppercase">
              Grand Hotel &amp; Resort
            </span>
          </span>
        </button>

        <div className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-9">
            {NAV_ITEMS.map((item) => (
              <li key={item} data-nav-item>
                <span role="link" aria-disabled="true" className="nav-item">
                  {item}
                  <span className="nav-item-note">Coming soon</span>
                </span>
              </li>
            ))}
          </ul>
          <span data-nav-item aria-hidden="true" className="h-5 w-px bg-ivory/20" />
          <LuxuryButton
            data-nav-item
            variant="solid"
            size="small"
            onClick={onBookNow}
          >
            Book Now
          </LuxuryButton>
        </div>

        <button
          type="button"
          data-nav-item
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menuRef.current?.showModal()}
          className="group flex h-10 w-10 flex-col items-end justify-center gap-2 lg:hidden"
        >
          <span className="block h-px w-7 bg-ivory transition-[width,background-color] duration-500 group-hover:w-5 group-hover:bg-champagne" />
          <span className="block h-px w-5 bg-ivory transition-[width,background-color] duration-500 group-hover:w-7 group-hover:bg-champagne" />
        </button>
      </nav>

      <dialog
        ref={menuRef}
        aria-label="Menu"
        className="luxury-dialog fixed inset-0 h-dvh max-h-none w-screen max-w-none bg-espresso text-ivory lg:hidden"
      >
        <div className="flex h-full flex-col items-center justify-center gap-10 overflow-y-auto px-6 py-20">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => menuRef.current?.close()}
            className="eyebrow absolute top-8 right-6 text-ivory/70 transition-colors hover:text-champagne"
          >
            Close
          </button>
          <Monogram className="h-10 w-9 text-champagne" />
          <ul className="flex flex-col items-center gap-5">
            {NAV_ITEMS.map((item) => (
              <li key={item} className="text-center">
                <span role="link" aria-disabled="true" className="block">
                  <span className="block font-serif text-[2rem] leading-tight font-light text-ivory/60">
                    {item}
                  </span>
                  <span className="mt-1 block text-[0.55rem] tracking-[0.3em] text-champagne/70 uppercase">
                    Coming soon
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <LuxuryButton
            variant="solid"
            onClick={() => {
              menuRef.current?.close();
              onBookNow();
            }}
          >
            Book Now
          </LuxuryButton>
        </div>
      </dialog>
    </header>
  );
}
