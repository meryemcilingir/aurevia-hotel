import Link from "next/link";
import { Monogram } from "@/components/brand/Monogram";
import { rooms } from "@/lib/rooms";
import { bookingItem, navItems, site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-ivory/8 bg-espresso-deep text-ivory">
      <div className="container-site pt-20 pb-10 md:pt-28">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-4" aria-label="Aurevia — home">
              <Monogram className="h-12 w-11 text-champagne" />
              <span className="font-serif text-[2rem] tracking-[0.16em]">AUREVIA</span>
            </Link>
            <p className="mt-6 max-w-sm font-serif text-xl leading-snug font-light text-ivory/75 italic">
              Limestone, walnut and glass above a quiet Mediterranean bay.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:col-span-4 md:col-start-7">
            <div>
              <h2 className="eyebrow text-champagne">Explore</h2>
              <ul className="mt-6 space-y-3 text-sm">
                {[...navItems, bookingItem].map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-ivory/70 transition-colors hover:text-ivory">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="eyebrow text-champagne">Stay</h2>
              <ul className="mt-6 space-y-3 text-sm">
                {rooms.map((room) => (
                  <li key={room.slug}>
                    <Link
                      href={`/rooms/${room.slug}`}
                      className="text-ivory/70 transition-colors hover:text-ivory"
                    >
                      {room.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <address className="text-sm not-italic md:col-span-3">
            <h2 className="eyebrow text-champagne">Contact</h2>
            <p className="mt-6 text-ivory/70">{site.contact.address}</p>
            <p className="mt-3 text-ivory/70">{site.contact.phone}</p>
            <p className="mt-3 text-ivory/70">{site.contact.email}</p>
            <p className="mt-4 text-[0.7rem] tracking-[0.12em] text-ivory/50 uppercase">
              Placeholder details
            </p>
          </address>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-ivory/10 pt-8 text-[0.75rem] text-ivory/55 md:flex-row md:items-center md:justify-between">
          <p className="flex flex-wrap items-center gap-3">
            <span className="demo-tag text-champagne">Concept demo</span>
            <span className="max-w-2xl leading-relaxed">{site.demoNotice}</span>
          </p>
          <p className="shrink-0">© 2026 Aurevia concept</p>
        </div>
      </div>
    </footer>
  );
}
