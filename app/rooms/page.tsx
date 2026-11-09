import type { Metadata } from "next";
import { RoomPanel } from "@/components/rooms/RoomCard";
import { BookingCta } from "@/components/sections/BookingCta";
import { PageHero } from "@/components/sections/PageHero";
import { photos } from "@/lib/media";
import { rooms } from "@/lib/rooms";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description:
    "The Deluxe Room, Ocean Suite and Presidential Suite of Aurevia — walnut, travertine and floor-to-ceiling glass above the Mediterranean. A fictional hotel concept.",
  openGraph: { images: [{ url: photos.suiteCoastalView.image.src, alt: photos.suiteCoastalView.alt }] },
};

export default function RoomsPage() {
  return (
    <>
      <PageHero
        photo={photos.suiteCoastalView}
        eyebrow="Rooms & Suites"
        title="Rooms drawn around the view"
        intro="Three ways to stay, each in travertine, walnut and linen — and each opening, in its own way, to the light of the coast."
        position="50% 55%"
      />

      <section aria-label="Room categories" className="theme-light section-pad bg-ivory">
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-12">
            <p data-reveal className="statement md:col-span-8">
              Every room shares the same quiet language — natural stone, rich
              wood and glass that disappears — so the only real choice is how
              much of the horizon you want.
            </p>
            <p
              data-reveal
              className="self-end text-[0.8rem] leading-relaxed text-ink-soft md:col-span-3 md:col-start-10"
            >
              Rates, sizes and capacities shown on this site are illustrative
              values for a fictional property.
            </p>
          </div>

          <div className="mt-24 space-y-28 md:mt-32 md:space-y-40">
            {rooms.map((room, index) => (
              <RoomPanel key={room.slug} room={room} index={index} />
            ))}
          </div>
        </div>
      </section>

      <BookingCta photo={photos.suiteSunsetTerrace} />
    </>
  );
}
