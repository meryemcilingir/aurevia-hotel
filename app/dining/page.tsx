import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FramedImage } from "@/components/media/FramedImage";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TextLink } from "@/components/ui/LuxuryButton";
import { photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Dining",
  description:
    "An open kitchen around a wood-fired oven and a dining room open to the Mediterranean sunset — dining at Aurevia, a fictional resort concept.",
  openGraph: {
    images: [{ url: photos.restaurantOpenKitchen.image.src, alt: photos.restaurantOpenKitchen.alt }],
  },
};

const principles = [
  { title: "Sea", body: "Fish from the day's catch, cooked simply and served with what the coast offers." },
  { title: "Garden", body: "Herbs, citrus and vegetables from the kitchen garden, picked in the morning." },
  { title: "Fire", body: "A wood-fired oven at the heart of the kitchen, giving smoke, char and warmth." },
];

const sampleMenu = [
  { course: "To begin", dish: "Garden leaves, citrus and cold-pressed olive oil" },
  { course: "From the sea", dish: "Line-caught sea bass, saffron beurre blanc, charred spring vegetables" },
  { course: "From the fire", dish: "Lamb shoulder from the wood oven, herbs from the garden" },
  { course: "To finish", dish: "Honey, almond and orange blossom" },
];

/** Editorial crops of the three dining photographs for the gallery. */
const galleryTiles = [
  { photo: photos.restaurantSeaside, position: "50% 20%", span: "md:col-span-5", frame: "aspect-[4/5]", sizes: "(min-width: 768px) 40vw, 100vw" },
  { photo: photos.restaurantOpenKitchen, position: "88% 55%", span: "md:col-span-7", frame: "aspect-[4/3] md:aspect-auto md:flex-1", sizes: "(min-width: 768px) 58vw, 100vw", caption: "The wood-fired oven" },
  { photo: photos.diningSeaBass, position: "50% 75%", span: "md:col-span-4", frame: "aspect-square md:aspect-auto md:flex-1", sizes: "(min-width: 768px) 33vw, 100vw", caption: "Plated by candlelight" },
  { photo: photos.restaurantOpenKitchen, position: "15% 60%", span: "md:col-span-8", frame: "aspect-[16/10]", sizes: "(min-width: 768px) 66vw, 100vw", caption: "Tables at sunset" },
];

export default function DiningPage() {
  return (
    <>
      {/* 1 — Atmospheric hero */}
      <section aria-labelledby="dining-hero-title" className="relative overflow-hidden bg-espresso pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container-site grid items-end gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6 md:pb-10">
            <p data-reveal className="eyebrow flex items-center gap-4 text-champagne-soft">
              <span aria-hidden="true" className="block h-px w-10 bg-champagne/70" />
              Dining
            </p>
            <h1 id="dining-hero-title" data-split="0.15" className="display-xl mt-6 text-ivory">
              Dinner as the sun goes down
            </h1>
            <p data-reveal className="lede mt-7 max-w-md text-ivory/75">
              A dining room open to the sea, an open kitchen built around fire,
              and a table that changes with the coast each day.
            </p>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <FramedImage
              photo={photos.restaurantSeaside}
              sizes="(min-width: 768px) 42vw, 100vw"
              className="aspect-[4/5]"
              priority
              quality={85}
              hero
            />
          </div>
        </div>
      </section>

      {/* 2 — Philosophy */}
      <section aria-labelledby="philosophy-title" className="theme-light section-pad bg-ivory">
        <div className="container-site">
          <SectionHeading number="01" eyebrow="Philosophy" title="Simple food, cooked with care" id="philosophy-title" tone="light" className="max-w-3xl" />
          <p data-reveal className="statement mt-12 max-w-4xl">
            The kitchen follows three things — the sea, the garden and the
            fire. Everything else is restraint: fewer ingredients, chosen well,
            and served while the light is still warm.
          </p>
          <ol className="mt-20 grid gap-12 border-t border-ink/15 pt-12 md:grid-cols-3 md:gap-10">
            {principles.map((principle, index) => (
              <li key={principle.title} data-reveal>
                <p className="numeral text-bronze">0{index + 1}</p>
                <h3 className="display-sm mt-3">{principle.title}</h3>
                <p className="body-copy mt-3 text-ink-soft">{principle.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3 — Open kitchen */}
      <section aria-labelledby="kitchen-title" className="section-pad bg-espresso">
        <FramedImage
          photo={photos.restaurantOpenKitchen}
          sizes="100vw"
          className="h-[70svh] min-h-[24rem] md:h-[88svh]"
          mask
          parallax={8}
          position="65% 50%"
        />
        <div className="container-site mt-16 grid gap-10 md:mt-24 md:grid-cols-12">
          <SectionHeading number="02" eyebrow="The Open Kitchen" title="A seat at the chef's counter" id="kitchen-title" className="md:col-span-6" />
          <div className="md:col-span-5 md:col-start-8 md:pt-16">
            <p data-reveal className="body-copy text-ivory/70">
              The kitchen has no walls. A long counter of honed stone runs the
              length of the room, and at its end the wood-fired oven glows
              through service. A few seats at the counter put guests within
              arm&apos;s reach of the craft — the knife work, the plating, the fire.
            </p>
            <p data-reveal className="body-copy mt-5 text-ivory/70">
              Evenings at the counter are arranged on request and limited to a
              handful of guests, so the conversation can move as easily as the
              courses.
            </p>
          </div>
        </div>
      </section>

      {/* 4 — Signature cuisine */}
      <section aria-labelledby="cuisine-title" className="theme-light section-pad bg-stone-soft">
        <div className="container-site grid items-center gap-14 md:grid-cols-12 md:gap-10">
          <FramedImage
            photo={photos.diningSeaBass}
            sizes="(min-width: 768px) 45vw, 100vw"
            className="aspect-[4/5] md:col-span-5"
            mask
            parallax={6}
          />
          <div className="md:col-span-6 md:col-start-7">
            <SectionHeading number="03" eyebrow="Signature cuisine" title="From the sea, by candlelight" id="cuisine-title" tone="light" />
            <div data-reveal className="mt-12 flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
              <h3 className="eyebrow">A sample evening</h3>
              <span className="demo-tag text-bronze">Illustrative menu</span>
            </div>
            <dl>
              {sampleMenu.map((item) => (
                <div key={item.course} data-reveal className="grid gap-1 border-b border-ink/12 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="pt-1 text-[0.64rem] tracking-[0.22em] text-bronze uppercase">{item.course}</dt>
                  <dd className="font-serif text-[1.3rem] leading-snug">{item.dish}</dd>
                </div>
              ))}
            </dl>
            <p data-reveal className="mt-5 text-[0.8rem] text-ink-soft">
              Sample dishes for this concept. Not an actual menu, price list or
              statement of availability.
            </p>
          </div>
        </div>
      </section>

      {/* 5 — Gallery */}
      <section aria-labelledby="dining-gallery-title" className="section-pad bg-espresso">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <SectionHeading number="04" eyebrow="Gallery" title="An evening in pictures" id="dining-gallery-title" size="md" />
            <div data-reveal>
              <TextLink href="/gallery?category=dining">Full dining gallery</TextLink>
            </div>
          </div>
          <div className="mt-16 grid gap-6 md:mt-20 md:grid-cols-12 md:gap-6">
            {galleryTiles.map((tile, index) => (
              <figure key={index} className={`flex flex-col ${tile.span}`}>
                <FramedImage
                  photo={tile.photo}
                  sizes={tile.sizes}
                  position={tile.position}
                  className={tile.frame}
                  mask
                  hover
                />
                <figcaption data-reveal className="eyebrow mt-4 text-ivory/50">
                  {tile.caption ?? tile.photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — Enquiry */}
      <section aria-labelledby="dining-enquiry-title" className="theme-light section-pad bg-ivory">
        <div className="container-site grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <SectionHeading number="05" eyebrow="Reservations" title="Reserve a table" id="dining-enquiry-title" tone="light" size="md" />
            <p data-reveal className="body-copy mt-6 text-ink-soft">
              Preview a dining enquiry for the restaurant or the chef&apos;s
              counter. This is a demonstration — nothing is sent and no table is
              held.
            </p>
          </div>
          <div className="md:col-span-7 md:col-start-6">
            <EnquiryForm
              topicLabel="Table"
              topics={["Dinner in the dining room", "The chef's counter", "Lunch on the terrace", "A private celebration"]}
            />
          </div>
        </div>
      </section>
    </>
  );
}
