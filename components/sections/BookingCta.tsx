import { FramedImage } from "@/components/media/FramedImage";
import { LuxuryLink } from "@/components/ui/LuxuryButton";
import { photos, type Photo } from "@/lib/media";

interface BookingCtaProps {
  title?: string;
  body?: string;
  href?: string;
  label?: string;
  photo?: Photo;
}

/** The closing invitation shared by every page. */
export function BookingCta({
  title = "Your stay begins here",
  body = "Choose your dates and a room to see how a stay at Aurevia comes together. This is a demonstration — no reservation is made.",
  href = "/book",
  label = "Book Your Stay",
  photo = photos.entranceSignage,
}: BookingCtaProps) {
  return (
    <section aria-labelledby="booking-cta-title" className="section-pad bg-charcoal">
      <div className="container-site grid items-center gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <p data-reveal className="eyebrow flex items-center gap-4 text-champagne">
            <span aria-hidden="true" className="block h-px w-8 bg-champagne/60" />
            Reservations
          </p>
          <h2 id="booking-cta-title" data-split className="display-lg mt-7 text-ivory">
            {title}
          </h2>
          <p data-reveal className="body-copy mt-7 max-w-md text-ivory/70">
            {body}
          </p>
          <div data-reveal className="mt-10">
            <LuxuryLink href={href} variant="solid" arrow>
              {label}
            </LuxuryLink>
          </div>
        </div>
        <FramedImage
          photo={photo}
          sizes="(min-width: 768px) 55vw, 100vw"
          className="aspect-[4/3] md:col-span-6 md:col-start-7 md:aspect-[5/4]"
          mask
          parallax={5}
        />
      </div>
    </section>
  );
}
