import Link from "next/link";
import { FramedImage } from "@/components/media/FramedImage";
import { Arrow, LuxuryLink } from "@/components/ui/LuxuryButton";
import { formatEuro, type Room } from "@/lib/rooms";

/** Compact preview card: the whole card is one link to the room. */
export function RoomCard({ room, index }: { room: Room; index: number }) {
  return (
    <article className="group">
      <Link href={`/rooms/${room.slug}`} className="block">
        <FramedImage
          photo={room.hero}
          sizes="(min-width: 1024px) 31vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/5]"
          mask
          hover
        />
        <div className="mt-6 flex items-start justify-between gap-6">
          <div>
            <p className="numeral text-bronze">0{index + 1}</p>
            <h3 className="display-sm mt-2">{room.name}</h3>
            <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-soft">{room.tagline}</p>
          </div>
          <span
            aria-hidden="true"
            className="mt-8 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/25 text-ink transition-colors duration-500 group-hover:border-ink group-hover:bg-ink group-hover:text-ivory"
          >
            <Arrow className="w-4" />
          </span>
        </div>
      </Link>
    </article>
  );
}

/** The large editorial panel used on the Rooms & Suites page. */
export function RoomPanel({ room, index }: { room: Room; index: number }) {
  const flipped = index % 2 === 1;
  const titleId = `room-${room.slug}`;
  return (
    <article
      aria-labelledby={titleId}
      className="grid items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-16"
    >
      <Link
        href={`/rooms/${room.slug}`}
        tabIndex={-1}
        aria-hidden="true"
        className={`block md:col-span-7 ${flipped ? "md:order-2 md:col-start-6" : ""}`}
      >
        <FramedImage
          photo={room.hero}
          sizes="(min-width: 768px) 58vw, 100vw"
          className="aspect-[4/3] md:aspect-[7/6]"
          mask
          parallax={6}
          hover
        />
      </Link>

      <div className={`md:col-span-5 ${flipped ? "md:order-1 md:col-start-1" : ""} lg:px-4`}>
        <p data-reveal className="eyebrow flex items-center gap-4 text-bronze">
          <span className="tracking-[0.2em]">0{index + 1}</span>
          <span aria-hidden="true" className="block h-px w-8 bg-bronze/50" />
          {room.kind === "Suite" ? "Suite" : "Room"}
        </p>
        <h2 id={titleId} data-split className="display-lg mt-6">
          {room.name}
        </h2>
        <p data-reveal className="body-copy mt-6 max-w-md text-ink-soft">
          {room.summary}
        </p>
        <ul data-reveal className="mt-8 grid gap-2.5 border-t border-ink/12 pt-6 text-[0.88rem] text-ink">
          {room.amenities.slice(0, 4).map((amenity) => (
            <li key={amenity} className="flex gap-3">
              <span aria-hidden="true" className="mt-[0.7em] block h-px w-3 shrink-0 bg-bronze" />
              {amenity}
            </li>
          ))}
        </ul>
        <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
          <LuxuryLink href={`/rooms/${room.slug}`} variant="solid" arrow>
            View {room.kind}
          </LuxuryLink>
          <p className="text-[0.8rem] text-ink-soft">
            From {formatEuro(room.illustrative.nightlyRate)} / night
            <span className="mt-1 block text-[0.62rem] tracking-[0.2em] text-bronze uppercase">
              Illustrative demo rate
            </span>
          </p>
        </div>
      </div>
    </article>
  );
}
