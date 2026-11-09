import Image from "next/image";

/** Temporary photograph: the only sharp frame of the supplied footage. */
const HOTEL_PHOTO = "/frames/entrance/frame_0001.jpg";

export function ArrivalSection() {
  return (
    <section
      id="arrival"
      data-arrival
      aria-labelledby="arrival-title"
      className="relative bg-espresso px-6 pt-20 pb-28 sm:px-10 md:px-16 md:pt-24 md:pb-40 lg:px-24"
    >
      <div className="mx-auto grid max-w-7xl gap-16 md:grid-cols-12 md:items-center md:gap-10">
        <div className="md:col-span-5">
          <p
            data-reveal
            className="eyebrow flex items-center gap-4 text-champagne"
          >
            <span className="tracking-[0.2em]">01</span>
            <span className="block h-px w-8 bg-champagne/60" />
            Arrival
          </p>
          <h2
            id="arrival-title"
            data-arrival-title
            className="section-headline mt-8 font-serif text-ivory"
          >
            The Art of Arrival
          </h2>
          <p
            data-reveal
            className="mt-8 max-w-md text-[0.95rem] leading-[1.9] font-light text-ivory/70"
          >
            Beneath the lantern-lit canopy, the city falls quiet. Warm stone,
            doors drawn open by attentive hands and the soft hush of the lobby
            beyond: at Aurevia, arrival is not a threshold to cross but a
            moment to savour.
          </p>
          <div className="mt-12 h-px w-full max-w-md bg-ivory/10">
            <span
              data-arrival-rule
              className="block h-px w-full origin-left bg-champagne/60"
            />
          </div>
        </div>

        <figure className="md:col-span-6 md:col-start-7">
          <div
            data-arrival-frame
            className="relative aspect-[4/5] overflow-hidden bg-charcoal"
          >
            <div
              data-arrival-media
              className="absolute inset-x-0 -top-[8%] h-[116%]"
            >
              <Image
                src={HOTEL_PHOTO}
                alt="The ornate doors of the grand entrance"
                fill
                sizes="(min-width: 768px) 45vw, 100vw"
                unoptimized
                className="photo-grade object-cover object-[50%_60%]"
              />
            </div>
          </div>
          <figcaption data-reveal className="eyebrow mt-5 text-ivory/45">
            The Grand Entrance
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
