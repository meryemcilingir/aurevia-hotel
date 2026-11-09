import Link from "next/link";
import { FramedImage } from "@/components/media/FramedImage";
import { ScrollVideo } from "@/components/media/ScrollVideo";
import { BookingCta } from "@/components/sections/BookingCta";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { Arrow } from "@/components/ui/LuxuryButton";
import type { Photo } from "@/lib/media";
import { formatEuro, getAdjacentRooms, type Room } from "@/lib/rooms";

/**
 * The reusable room template. A room with footage opens with a pinned,
 * scroll-scrubbed walkthrough; the others open on photography. Everything
 * after the opening is shared.
 */
export function RoomDetail({ room }: { room: Room }) {
  const { previous, next } = getAdjacentRooms(room.slug);
  const [lead, ...rest] = room.gallery;

  return (
    <>
      {room.video ? (
        <ScrollVideo
          video={room.video}
          mode="pin"
          eager
          label={`A walkthrough of the ${room.name}`}
          skipLabel="Skip walkthrough"
          pinLength={{ desktop: "+=200%", mobile: "+=120%" }}
          className="h-svh min-h-[32rem]"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_top,rgb(26_18_14/0.75),rgb(26_18_14/0)_50%),linear-gradient(to_bottom,rgb(26_18_14/0.45),rgb(26_18_14/0)_25%)]"
          />
          <div data-sv-intro className="container-site absolute inset-x-0 bottom-0 pb-[max(4rem,11svh)]">
            <p data-reveal className="eyebrow flex items-center gap-4 text-champagne-soft">
              <span aria-hidden="true" className="block h-px w-10 bg-champagne/70" />
              {room.kind} · Walkthrough
            </p>
            <h1 data-split="0.15" className="display-xl mt-6 text-ivory">
              {room.name}
            </h1>
            <p data-reveal className="lede mt-6 max-w-lg text-ivory/80">
              {room.tagline}. Scroll to walk through the suite.
            </p>
          </div>
          <div data-sv-outro className="container-site absolute inset-x-0 bottom-0 pb-[max(4rem,11svh)]">
            <p className="eyebrow text-champagne-soft">The terrace at sunset</p>
            <p className="display-md mt-4 max-w-[16ch] text-ivory">
              The room opens, and the evening comes in.
            </p>
          </div>
        </ScrollVideo>
      ) : (
        <PageHero
          photo={room.hero}
          eyebrow={room.kind}
          title={room.name}
          intro={room.tagline}
        />
      )}

      {/* Introduction and illustrative facts */}
      <section aria-labelledby="room-intro-title" className="theme-light section-pad bg-ivory">
        <div className="container-site grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <SectionHeading
              number="01"
              eyebrow={`The ${room.kind}`}
              title={room.summary}
              id="room-intro-title"
              tone="light"
              size="md"
            />
          </div>
          <div className="md:col-span-5 md:col-start-8 md:pt-20">
            {room.story.map((paragraph) => (
              <p key={paragraph} data-reveal className="body-copy mt-6 text-ink-soft first:mt-0">
                {paragraph}
              </p>
            ))}

            <div data-reveal className="mt-12 border-t border-ink/15 pt-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="eyebrow text-ink">At a glance</h3>
                <span className="demo-tag text-bronze">Illustrative demo values</span>
              </div>
              <dl className="mt-6 grid grid-cols-2 gap-x-8 gap-y-5 text-[0.9rem]">
                <Fact term="Size" value={room.illustrative.size} />
                <Fact term="Bed" value={room.illustrative.bed} />
                <Fact term="View" value={room.illustrative.view} />
                <Fact term="Guests" value={`Up to ${room.illustrative.maxGuests}`} />
                <Fact
                  term="From"
                  value={`${formatEuro(room.illustrative.nightlyRate)} / night`}
                />
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Photography */}
      <section aria-label={`${room.name} photographs`} className="theme-light bg-ivory pb-[clamp(5rem,12vw,11rem)]">
        <div className="container-site">
          {room.video && <Figure photo={room.hero} sizes="(min-width: 1536px) 1400px, 100vw" className="aspect-[4/3] md:aspect-[16/8]" parallax={7} />}
          {lead && (
            <Figure
              photo={lead}
              sizes="(min-width: 1536px) 1400px, 100vw"
              className={`aspect-[4/3] md:aspect-[16/8] ${room.video ? "mt-16 md:mt-24" : ""}`}
              parallax={7}
            />
          )}
          {rest.length > 0 && (
            <div className="mt-16 grid gap-16 md:mt-24 md:grid-cols-12 md:gap-8">
              {rest.map((photo, index) => (
                <Figure
                  key={photo.id}
                  photo={photo}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="aspect-[4/5]"
                  wrapperClassName={
                    index % 2 === 0
                      ? "md:col-span-6"
                      : "md:col-span-5 md:col-start-8 md:mt-32"
                  }
                  parallax={5}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Highlights */}
      <section aria-labelledby="highlights-title" className="section-pad bg-espresso">
        <div className="container-site">
          <SectionHeading number="02" eyebrow="Highlights" title={`Why guests choose the ${room.name}`} id="highlights-title" size="md" className="max-w-3xl" />
          <ol className="mt-16 grid gap-12 border-t border-ivory/10 pt-12 md:grid-cols-3 md:gap-10">
            {room.highlights.map((highlight, index) => (
              <li key={highlight.title} data-reveal>
                <p className="numeral text-champagne">0{index + 1}</p>
                <h3 className="display-sm mt-4 text-ivory">{highlight.title}</h3>
                <p className="body-copy mt-4 text-ivory/65">{highlight.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Amenities */}
      <section aria-labelledby="amenities-title" className="theme-light section-pad bg-stone-soft">
        <div className="container-site grid gap-12 md:grid-cols-12">
          <SectionHeading number="03" eyebrow="In the room" title="Amenities" id="amenities-title" tone="light" size="md" className="md:col-span-4" />
          <div className="md:col-span-7 md:col-start-6">
            <ul className="grid gap-x-10 sm:grid-cols-2">
              {room.amenities.map((amenity) => (
                <li key={amenity} data-reveal className="flex gap-4 border-b border-ink/12 py-4 text-[0.95rem]">
                  <span aria-hidden="true" className="mt-[0.75em] block h-px w-3 shrink-0 bg-bronze" />
                  {amenity}
                </li>
              ))}
            </ul>
            <p data-reveal className="mt-6 text-[0.8rem] text-ink-soft">
              Representative amenities for this concept — not a verified list.
            </p>
          </div>
        </div>
      </section>

      <BookingCta
        title={`Reserve the ${room.name}`}
        body={`Choose dates and guests for the ${room.name} and see a sample stay summary. This is a demonstration — no reservation is made.`}
        href={`/book?room=${room.slug}`}
        label={`Book the ${room.kind}`}
      />

      {/* Previous / next */}
      <nav aria-label="More rooms" className="border-t border-ivory/8 bg-espresso">
        <div className="container-site grid sm:grid-cols-2">
          <AdjacentRoom room={previous} direction="previous" />
          <AdjacentRoom room={next} direction="next" />
        </div>
      </nav>
    </>
  );
}

function Fact({ term, value }: { term: string; value: string }) {
  return (
    <div>
      <dt className="text-[0.62rem] tracking-[0.22em] text-ink-soft uppercase">{term}</dt>
      <dd className="mt-1.5 font-serif text-xl">{value}</dd>
    </div>
  );
}

function Figure({
  photo,
  sizes,
  className,
  wrapperClassName = "",
  parallax,
}: {
  photo: Photo;
  sizes: string;
  className: string;
  wrapperClassName?: string;
  parallax?: number;
}) {
  return (
    <figure className={wrapperClassName}>
      <FramedImage photo={photo} sizes={sizes} className={className} mask parallax={parallax} />
      <figcaption data-reveal className="eyebrow mt-5 text-ink-soft">
        {photo.caption}
      </figcaption>
    </figure>
  );
}

function AdjacentRoom({ room, direction }: { room: Room; direction: "previous" | "next" }) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/rooms/${room.slug}`}
      rel={isNext ? "next" : "prev"}
      className={`group flex flex-col gap-3 py-12 md:py-16 ${isNext ? "border-t border-ivory/8 sm:items-end sm:border-t-0 sm:border-l sm:pl-10 sm:text-right" : "sm:pr-10"}`}
    >
      <span className="eyebrow text-champagne">{isNext ? "Next" : "Previous"}</span>
      <span className="flex items-center gap-4 font-serif text-[clamp(1.75rem,3vw,2.75rem)] font-light text-ivory transition-colors duration-500 group-hover:text-champagne-soft">
        {!isNext && <Arrow className="w-6 rotate-180 transition-transform duration-500 group-hover:-translate-x-1" />}
        {room.name}
        {isNext && <Arrow className="w-6 transition-transform duration-500 group-hover:translate-x-1" />}
      </span>
    </Link>
  );
}
