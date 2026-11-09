import type { Metadata } from "next";
import { HomeHero } from "@/components/home/HomeHero";
import { FramedImage } from "@/components/media/FramedImage";
import { RoomCard } from "@/components/rooms/RoomCard";
import { BookingCta } from "@/components/sections/BookingCta";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TextLink } from "@/components/ui/LuxuryButton";
import { photos } from "@/lib/media";
import { rooms } from "@/lib/rooms";

export const metadata: Metadata = {
  title: { absolute: "AUREVIA — Mediterranean Hotel & Resort (Concept Demo)" },
  description:
    "Enter Aurevia, a fictional Mediterranean resort in limestone, walnut and glass: suites above the bay, a thermal spa and an open-kitchen restaurant. A design demonstration.",
};

const rhythm = [
  {
    time: "Morning",
    title: "Sunlight on travertine",
    photo: photos.suiteCoastalView,
  },
  {
    time: "Afternoon",
    title: "A chair by the open glass",
    photo: photos.suiteReadingNook,
  },
  {
    time: "Evening",
    title: "Lanterns among the olives",
    photo: photos.entranceForecourt,
  },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      {/* 01 — Arrival: the lobby the entrance video ends in. */}
      <section id="introduction" aria-labelledby="intro-title" className="section-pad bg-espresso">
        <div className="container-site">
          <SectionHeading number="01" eyebrow="Arrival" title="A quiet arrival" id="intro-title" />
          <p data-reveal className="statement mt-12 max-w-5xl text-ivory/90">
            Beyond the walnut doors, the lobby opens like a held breath: warm
            travertine, olive trees under a high ceiling and a wall of glass
            onto the garden. The coast slows to the pace of the light.
          </p>

          <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-12 md:gap-8">
            <figure className="md:col-span-8">
              <FramedImage
                photo={photos.lobbyStaircase}
                sizes="(min-width: 768px) 66vw, 100vw"
                className="aspect-[4/3] md:aspect-[16/10]"
                mask
                parallax={6}
              />
              <figcaption data-reveal className="eyebrow mt-5 text-ivory/50">
                The stair hall
              </figcaption>
            </figure>
            <div className="flex flex-col md:col-span-4 md:pt-40">
              <FramedImage
                photo={photos.lobbyReception}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="aspect-[4/5]"
                mask
                parallax={5}
                position="70% 50%"
              />
              <p data-reveal className="body-copy mt-8 text-ivory/70">
                Reception is a single block of honed stone, softly lit from
                below. Check-in happens seated, with something cool to drink —
                and your suite is never more than a short garden walk away.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Rooms & Suites */}
      <section aria-labelledby="rooms-title" className="theme-light section-pad bg-ivory">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading
              number="02"
              eyebrow="Rooms & Suites"
              title="Rooms that open to the sea"
              id="rooms-title"
              tone="light"
              className="max-w-2xl"
            />
            <div data-reveal>
              <TextLink href="/rooms">All rooms &amp; suites</TextLink>
            </div>
          </div>
          <div className="mt-16 grid gap-14 sm:grid-cols-2 md:mt-20 lg:grid-cols-3 lg:gap-8">
            {rooms.map((room, index) => (
              <RoomCard key={room.slug} room={room} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 03 — Spa & Wellness */}
      <section aria-labelledby="spa-title" className="section-pad bg-espresso">
        <div className="container-site">
          <FramedImage
            photo={photos.spaPoolHall}
            sizes="(min-width: 1536px) 1400px, 100vw"
            className="aspect-[4/3] md:aspect-[21/9]"
            mask
            parallax={8}
            position="50% 60%"
          />
          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-12">
            <SectionHeading
              number="03"
              eyebrow="Spa & Wellness"
              title="Still water, warm stone"
              id="spa-title"
              className="md:col-span-6"
            />
            <div className="md:col-span-5 md:col-start-8 md:pt-16">
              <p data-reveal className="body-copy text-ivory/70">
                A long thermal pool beneath walnut beams, treatment rooms in
                travertine and a garden of olive trees beyond the glass. Days
                here are measured in swims, steam and unhurried silence.
              </p>
              <div data-reveal className="mt-8">
                <TextLink href="/experiences#spa">Discover the spa</TextLink>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04 — Dining */}
      <section aria-labelledby="dining-title" className="theme-light section-pad bg-stone-soft">
        <div className="container-site grid items-center gap-14 md:grid-cols-12 md:gap-10">
          <div className="relative md:col-span-6 lg:col-span-5">
            <FramedImage
              photo={photos.restaurantSeaside}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="aspect-[4/5]"
              mask
              parallax={6}
            />
            <FramedImage
              photo={photos.diningSeaBass}
              sizes="(min-width: 768px) 20vw, 45vw"
              className="absolute! -right-4 -bottom-10 aspect-[4/5] w-[42%] border-[6px] border-stone-soft md:-right-16 md:-bottom-16"
              mask
            />
          </div>
          <div className="mt-10 md:col-span-5 md:col-start-8 md:mt-0">
            <SectionHeading
              number="04"
              eyebrow="Dining"
              title="Fire, sea and garden"
              id="dining-title"
              tone="light"
            />
            <p data-reveal className="body-copy mt-8 max-w-md text-ink-soft">
              An open kitchen built around a wood-fired oven, a dining room open
              to the sunset and a menu shaped each day by the coast and the
              kitchen garden.
            </p>
            <div data-reveal className="mt-8">
              <TextLink href="/dining">Explore dining</TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* 05 — The rhythm of a day */}
      <section aria-labelledby="rhythm-title" className="section-pad bg-espresso">
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-12">
            <SectionHeading
              number="05"
              eyebrow="Resort life"
              title="Days shaped by light"
              id="rhythm-title"
              className="md:col-span-7"
            />
            <p data-reveal className="body-copy text-ivory/70 md:col-span-4 md:col-start-9 md:self-end">
              Mornings for the sea, afternoons in the shade, evenings by
              lantern-light. Aurevia was drawn around the movement of the sun.
            </p>
          </div>
          <ol className="mt-16 grid gap-12 md:mt-20 md:grid-cols-3 md:gap-8">
            {rhythm.map((moment, index) => (
              <li key={moment.time} className={index === 1 ? "md:mt-24" : ""}>
                <FramedImage
                  photo={moment.photo}
                  sizes="(min-width: 768px) 31vw, 100vw"
                  className="aspect-[4/5]"
                  mask
                  parallax={5}
                />
                <p data-reveal className="eyebrow mt-6 text-champagne">
                  {moment.time}
                </p>
                <h3 data-reveal className="display-sm mt-3 text-ivory">
                  {moment.title}
                </h3>
              </li>
            ))}
          </ol>
          <div data-reveal className="mt-16 flex flex-wrap gap-x-10 gap-y-4">
            <TextLink href="/experiences">Experiences</TextLink>
            <TextLink href="/gallery">The gallery</TextLink>
          </div>
        </div>
      </section>

      <BookingCta />
    </>
  );
}
