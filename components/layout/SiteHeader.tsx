"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { Monogram } from "@/components/brand/Monogram";
import { LuxuryLink } from "@/components/ui/LuxuryButton";
import { bookingItem, navItems } from "@/lib/site";

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/**
 * Transparent over each page's dark hero; gains a solid ground once the page
 * scrolls, slips away while reading downwards and returns on any upward
 * scroll. The mobile menu is a native modal <dialog> (focus trap + Escape).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 40);
      // Keep the bar while focus is inside it, so keyboard users never lose it.
      const focused = header.contains(document.activeElement);
      header.classList.toggle(
        "is-hidden",
        !focused && y > lastY + 2 && y > window.innerHeight * 0.7,
      );
      if (Math.abs(y - lastY) > 2) lastY = y;
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    const onFocus = () => header.classList.remove("is-hidden");

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("scroll", onScroll);
      header.removeEventListener("focusin", onFocus);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeMenu = () => menuRef.current?.close();
    desktop.addEventListener("change", closeMenu);
    return () => desktop.removeEventListener("change", closeMenu);
  }, []);

  // A completed navigation always closes the menu.
  useEffect(() => {
    menuRef.current?.close();
  }, [pathname]);

  return (
    <header ref={headerRef} data-nav className="site-nav fixed inset-x-0 top-0 z-40">
      <nav
        aria-label="Main"
        className="site-nav-bar container-site flex items-center justify-between gap-6"
      >
        <Link
          href="/"
          aria-label="Aurevia — home"
          className="group flex items-center gap-3"
        >
          <Monogram className="h-8 w-7 text-champagne transition-colors duration-500 group-hover:text-champagne-soft" />
          <span className="flex flex-col items-start leading-none">
            <span className="font-serif text-[1.3rem] tracking-[0.14em] text-ivory">
              AUREVIA
            </span>
            <span className="mt-1.5 text-[0.5rem] tracking-[0.3em] text-champagne/85 uppercase">
              Hotel &amp; Resort
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-10 lg:flex">
          <ul className="flex items-center gap-8 xl:gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="nav-item"
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <span aria-hidden="true" className="h-5 w-px bg-ivory/20" />
          <LuxuryLink
            href={bookingItem.href}
            variant="solid"
            size="small"
            aria-current={isActive(pathname, bookingItem.href) ? "page" : undefined}
          >
            {bookingItem.label}
          </LuxuryLink>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menuRef.current?.showModal()}
          className="group -mr-2 flex h-11 w-11 flex-col items-end justify-center gap-2 p-2 lg:hidden"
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
        <div className="flex min-h-full flex-col px-[var(--gutter)] pt-6 pb-10">
          <div className="flex items-center justify-between">
            <Monogram className="h-9 w-8 text-champagne" />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => menuRef.current?.close()}
              className="eyebrow -mr-2 p-3 text-ivory/75 transition-colors hover:text-champagne"
            >
              Close
            </button>
          </div>

          <ul className="mt-12 flex flex-1 flex-col justify-center gap-1">
            {[...navItems, bookingItem].map((item, index) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => menuRef.current?.close()}
                  aria-current={isActive(pathname, item.href) ? "page" : undefined}
                  style={{ "--i": index } as React.CSSProperties}
                  className="menu-link flex items-baseline gap-5 py-2.5 font-serif text-[clamp(2rem,9vw,2.75rem)] leading-tight font-light text-ivory/80 hover:text-champagne-soft aria-[current=page]:text-champagne"
                >
                  <span className="numeral w-6 text-[0.8rem] text-champagne/70">
                    0{index + 1}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-10 max-w-xs text-[0.75rem] leading-relaxed text-ivory/50">
            A fictional hotel concept. This website is a design demonstration.
          </p>
        </div>
      </dialog>
    </header>
  );
}
