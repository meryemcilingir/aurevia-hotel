import type { Metadata } from "next";
import { BookingForm } from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Book Your Stay (Demo)",
  description:
    "A demonstration reservation flow for Aurevia, a fictional hotel concept. No reservation, availability check or payment takes place.",
};

export default function BookPage() {
  return (
    <>
      <section aria-labelledby="book-title" className="bg-espresso pt-36 pb-16 md:pt-44 md:pb-20">
        <div className="container-site grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p data-reveal className="eyebrow flex items-center gap-4 text-champagne-soft">
              <span aria-hidden="true" className="block h-px w-10 bg-champagne/70" />
              Book Your Stay
            </p>
            <h1 id="book-title" data-split="0.1" className="display-xl mt-6 text-ivory">
              Plan your stay
            </h1>
          </div>
          <p data-reveal className="body-copy text-ivory/70 md:col-span-4">
            Choose dates, guests and a room to preview a stay. This is a
            demonstration of the booking experience — no reservation is made
            and nothing is charged.
          </p>
        </div>
      </section>

      <section aria-label="Demo reservation form" className="theme-light bg-ivory py-16 md:py-24">
        <div className="container-site">
          <BookingForm />
        </div>
      </section>
    </>
  );
}
