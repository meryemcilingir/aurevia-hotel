import type { Metadata } from "next";
import { MediaGallery } from "@/components/gallery/MediaGallery";
import { BookingCta } from "@/components/sections/BookingCta";
import { galleryCategories, galleryPhotos, photos } from "@/lib/media";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Architecture, rooms, wellness, dining and resort photography of Aurevia, a fictional Mediterranean hotel concept.",
  openGraph: { images: [{ url: photos.lobbyStaircase.image.src, alt: photos.lobbyStaircase.alt }] },
};

export default function GalleryPage() {
  return (
    <>
      <section aria-labelledby="gallery-title" className="bg-espresso pt-36 pb-[clamp(5rem,12vw,10rem)] md:pt-44">
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p data-reveal className="eyebrow flex items-center gap-4 text-champagne-soft">
                <span aria-hidden="true" className="block h-px w-10 bg-champagne/70" />
                Gallery
              </p>
              <h1 id="gallery-title" data-split="0.1" className="display-xl mt-6 text-ivory">
                Stone, wood, water and light
              </h1>
            </div>
            <p data-reveal className="body-copy text-ivory/65 md:col-span-4">
              A walk through Aurevia in photographs. Filter by place, then open
              any image to view it whole.
            </p>
          </div>

          <div className="mt-16 md:mt-24">
            <MediaGallery photos={galleryPhotos} categories={galleryCategories} />
          </div>
        </div>
      </section>

      <BookingCta photo={photos.suiteOceanSunset} />
    </>
  );
}
