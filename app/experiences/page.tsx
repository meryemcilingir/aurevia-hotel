import type { Metadata } from "next";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FramedImage } from "@/components/media/FramedImage";
import { ScrollVideo } from "@/components/media/ScrollVideo";
import { BookingCta } from "@/components/sections/BookingCta";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/sections/SectionHeading";
import { TextLink } from "@/components/ui/LuxuryButton";
import { photos, videos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Experiences",
  description:
    "Spa and wellness, the indoor thermal pool, sun terraces and private experiences at Aurevia, a fictional Mediterranean resort concept.",
  openGraph: { images: [{ url: photos.spaPoolHall.image.src, alt: photos.spaPoolHall.alt }] },
};

const chapters = [
  { href: "#spa", label: "Spa & Wellness" },
  { href: "#indoor-pool", label: "Indoor Pool" },
  { href: "#terrace", label: "Outdoor Pool & Sun Terrace" },
  { href: "#private", label: "Private Experiences" },
];

const rituals = [
  { name: "Olive & stone ritual", note: "Warm stones, olive oil and a long, slow massage" },
  { name: "Thermal circuit", note: "Steam, the warm pool and rest by the garden glass" },
  { name: "Sea-salt renewal", note: "A mineral scrub followed by a linen-wrapped rest" },
];

const privateExperiences = [
  {
    title: "The chef's counter",
    body: "A seat at the open kitchen for an evening of small courses cooked over fire, course by course.",
  },
  {
    title: "Treatments in your suite",
    body: "Spa therapists bring the ritual to you — on the terrace, as the light goes.",
  },
  {
    title: "Sunset on the terrace",
    body: "An aperitivo set out on your private terrace, timed to the moment the sun meets the sea.",
  },
];

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        photo={photos.spaPoolHall}
        eyebrow="Experiences"
        title="Time, slowed to the pace of light"
        intro="Water, warmth and quiet attention — the experiences at Aurevia are designed to be felt rather than scheduled."
        position="50% 60%"
      />

      <nav aria-label="Experiences" className="border-b border-ivory/8 bg-espresso">
        <ul className="container-site flex gap-x-10 gap-y-3 overflow-x-auto py-6 [scrollbar-width:none] md:flex-wrap">
          {chapters.map((chapter, index) => (
            <li key={chapter.href} className="shrink-0">
              <a href={chapter.href} className="nav-item flex items-baseline gap-3">
                <span className="numeral text-[0.8rem] text-champagne">0{index + 1}</span>
                {chapter.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* 01 — Spa & Wellness, with the spa footage */}
      <section id="spa" aria-labelledby="spa-title" className="section-pad scroll-mt-20 bg-espresso">
        <div className="container-site">
          <div className="grid gap-10 md:grid-cols-12">
            <SectionHeading number="01" eyebrow="Spa & Wellness" title="A thermal hall in travertine and walnut" id="spa-title" className="md:col-span-7" />
            <p data-reveal className="body-copy text-ivory/70 md:col-span-4 md:col-start-9 md:self-end">
              Light falls through tall glass onto still green water. Candles,
              warm stone and olive trees in clay pots set the tempo — slow,
              warm and almost silent.
            </p>
          </div>

          <ScrollVideo
            video={videos.spa}
            mode="pass"
            label="A slow glide along the indoor thermal pool"
            className="mt-16 aspect-[4/3] md:mt-20 md:aspect-[16/8]"
            sizes="(min-width: 1536px) 1400px, 100vw"
          />

          <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12">
            <div className="md:col-span-5">
              <h3 data-reveal className="eyebrow text-champagne">Signature rituals</h3>
              <p data-reveal className="mt-3 text-[0.75rem] text-ivory/50">
                Illustrative treatments for this concept.
              </p>
            </div>
            <ul className="md:col-span-7">
              {rituals.map((ritual) => (
                <li key={ritual.name} data-reveal className="flex flex-col gap-2 border-t border-ivory/10 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-10">
                  <span className="display-sm text-ivory">{ritual.name}</span>
                  <span className="text-[0.9rem] text-ivory/60 sm:text-right">{ritual.note}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 02 — Indoor pool */}
      <section id="indoor-pool" aria-labelledby="pool-title" className="theme-light section-pad scroll-mt-20 bg-ivory">
        <div className="container-site grid gap-14 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <FramedImage
              photo={photos.spaPoolEvening}
              sizes="(min-width: 768px) 58vw, 100vw"
              className="aspect-[4/3]"
              mask
              parallax={6}
            />
          </div>
          <div className="md:col-span-4 md:col-start-9 md:pt-24">
            <SectionHeading number="02" eyebrow="Indoor Pool" title="Lantern-lit water" id="pool-title" tone="light" size="md" />
            <p data-reveal className="body-copy mt-8 text-ink-soft">
              A long pool of green stone, warmed through the cooler months,
              with loungers set along travertine walls. By evening it is lit
              only by lanterns and the last light from the garden.
            </p>
          </div>
          <div className="md:col-span-5 md:col-start-2 md:-mt-24">
            <FramedImage
              photo={photos.spaPoolSteam}
              sizes="(min-width: 768px) 42vw, 100vw"
              className="aspect-[4/5]"
              mask
              parallax={5}
              position="40% 50%"
            />
          </div>
        </div>
      </section>

      {/* 03 — Outdoor pool & sun terrace */}
      <section id="terrace" aria-labelledby="terrace-title" className="section-pad scroll-mt-20 bg-espresso">
        <div className="container-site">
          <div className="grid gap-10 md:grid-cols-12">
            <SectionHeading number="03" eyebrow="Outdoor Pool & Sun Terrace" title="Afternoons facing the sea" id="terrace-title" className="md:col-span-7" />
            <p data-reveal className="body-copy text-ivory/70 md:col-span-4 md:col-start-9 md:self-end">
              Terraces step down through the olive groves towards the water,
              with shaded loungers, linen cushions and the coast spread out
              below. Afternoons here have no agenda.
            </p>
          </div>
          <div className="mt-16 grid gap-8 md:mt-20 md:grid-cols-12">
            <FramedImage
              photo={photos.suiteSunsetTerrace}
              sizes="(min-width: 768px) 66vw, 100vw"
              className="aspect-[4/3] md:col-span-8 md:aspect-[16/10]"
              mask
              parallax={6}
              position="70% 50%"
            />
            <FramedImage
              photo={photos.suiteCoastalView}
              sizes="(min-width: 768px) 33vw, 100vw"
              className="aspect-[4/5] md:col-span-4 md:mt-28 md:aspect-auto"
              mask
              parallax={5}
              position="30% 50%"
            />
          </div>
        </div>
      </section>

      {/* 04 — Private experiences */}
      <section id="private" aria-labelledby="private-title" className="theme-light section-pad scroll-mt-20 bg-stone-soft">
        <div className="container-site">
          <SectionHeading number="04" eyebrow="Private Experiences" title="Arranged quietly, around you" id="private-title" tone="light" className="max-w-3xl" />
          <div className="mt-16 grid gap-14 md:mt-20 md:grid-cols-12 md:gap-10">
            <FramedImage
              photo={photos.restaurantOpenKitchen}
              sizes="(min-width: 768px) 50vw, 100vw"
              className="aspect-[4/3] md:col-span-6 md:aspect-[4/5]"
              mask
              parallax={6}
              position="70% 50%"
            />
            <div className="md:col-span-5 md:col-start-8">
              <ol>
                {privateExperiences.map((experience, index) => (
                  <li key={experience.title} data-reveal className="border-t border-ink/15 py-8 first:pt-0 first:border-t-0">
                    <p className="numeral text-bronze">0{index + 1}</p>
                    <h3 className="display-sm mt-3">{experience.title}</h3>
                    <p className="body-copy mt-3 text-ink-soft">{experience.body}</p>
                  </li>
                ))}
              </ol>
              <p data-reveal className="mt-4 text-[0.8rem] text-ink-soft">
                Sample experiences — illustrative, not an offer.
              </p>
            </div>
          </div>

          <div className="mt-24 grid gap-12 border-t border-ink/15 pt-16 md:grid-cols-12 md:pt-20">
            <div className="md:col-span-4">
              <h3 data-reveal className="display-md">Plan an experience</h3>
              <p data-reveal className="body-copy mt-5 text-ink-soft">
                Tell us what you have in mind. This demo form shows the
                interaction only — nothing is sent.
              </p>
              <div data-reveal className="mt-6">
                <TextLink href="/book">Or book a stay</TextLink>
              </div>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              <EnquiryForm
                topicLabel="Experience"
                topics={["Spa ritual", "Thermal circuit", "Chef's counter", "Treatment in your suite", "Sunset on the terrace"]}
              />
            </div>
          </div>
        </div>
      </section>

      <BookingCta photo={photos.spaPoolSteam} />
    </>
  );
}
