"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { LuxuryButton, LuxuryLink } from "@/components/ui/LuxuryButton";
import { addDays, formatDate, nightsBetween, useToday } from "@/lib/dates";
import { formatEuro, getRoom, rooms, type Room } from "@/lib/rooms";

const MAX_NIGHTS = 30;

interface Stay {
  checkIn: string;
  checkOut: string;
  adults: number;
  children: number;
  roomSlug: Room["slug"] | "";
}

type Field = "checkIn" | "checkOut" | "guests" | "room";
type Errors = Partial<Record<Field, string>>;

export function validateStay(stay: Stay, today: string): Errors {
  const errors: Errors = {};
  const room = stay.roomSlug ? getRoom(stay.roomSlug) : undefined;

  if (!stay.checkIn) errors.checkIn = "Please choose a check-in date.";
  else if (today && stay.checkIn < today) errors.checkIn = "Check-in cannot be in the past.";

  if (!stay.checkOut) errors.checkOut = "Please choose a check-out date.";
  else if (stay.checkIn && stay.checkOut <= stay.checkIn)
    errors.checkOut = "Check-out must be after check-in.";
  else if (stay.checkIn && nightsBetween(stay.checkIn, stay.checkOut) > MAX_NIGHTS)
    errors.checkOut = `Stays in this demo are limited to ${MAX_NIGHTS} nights.`;

  if (!room) errors.room = "Please choose a room or suite.";

  if (stay.adults < 1) errors.guests = "At least one adult is required.";
  else if (room) {
    const { maxAdults, maxChildren, maxGuests } = room.illustrative;
    if (stay.adults > maxAdults)
      errors.guests = `The ${room.name} welcomes up to ${maxAdults} adults.`;
    else if (stay.children > maxChildren)
      errors.guests = `The ${room.name} welcomes up to ${maxChildren} ${maxChildren === 1 ? "child" : "children"}.`;
    else if (stay.adults + stay.children > maxGuests)
      errors.guests = `The ${room.name} welcomes up to ${maxGuests} guests in total.`;
  }
  return errors;
}

/**
 * The demo reservation flow: dates, guests and room, a live summary and a
 * confirmation that is explicitly DEMO ONLY. Nothing is stored, sent or
 * charged, and no availability is implied.
 */
export function BookingForm() {
  const id = useId();
  const today = useToday();
  const [stay, setStay] = useState<Stay>({
    checkIn: "",
    checkOut: "",
    adults: 2,
    children: 0,
    roomSlug: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const confirmationRef = useRef<HTMLDivElement>(null);

  // Preselect a room linked from a room page (e.g. /book?room=ocean-suite).
  useEffect(() => {
    const linked = new URLSearchParams(window.location.search).get("room");
    const room = linked ? getRoom(linked) : undefined;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL
    if (room) setStay((current) => ({ ...current, roomSlug: room.slug }));
  }, []);

  const room = stay.roomSlug ? getRoom(stay.roomSlug) : undefined;
  const errors = validateStay(stay, today);
  const shownErrors = submitted ? errors : {};
  const datesValid = !errors.checkIn && !errors.checkOut;
  const nights = datesValid ? nightsBetween(stay.checkIn, stay.checkOut) : 0;
  const total = room && nights ? room.illustrative.nightlyRate * nights : 0;

  const update = (patch: Partial<Stay>) => setStay((current) => ({ ...current, ...patch }));

  function changeCheckIn(value: string) {
    // Keep check-out sensible: if it is now on or before check-in, move it on.
    const checkOut =
      value && (!stay.checkOut || stay.checkOut <= value) ? addDays(value, 2) : stay.checkOut;
    update({ checkIn: value, checkOut });
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const first = (["checkIn", "checkOut", "room", "guests"] as Field[]).find((field) => errors[field]);
    if (first) {
      event.currentTarget.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }
    setConfirmed(true);
    window.scrollTo({ top: 0, behavior: "auto" });
    requestAnimationFrame(() => confirmationRef.current?.focus());
  }

  function startAgain() {
    setConfirmed(false);
    setSubmitted(false);
    setStay({ checkIn: "", checkOut: "", adults: 2, children: 0, roomSlug: "" });
  }

  if (confirmed && room) {
    return (
      <div ref={confirmationRef} tabIndex={-1} role="status" className="outline-none">
        <div className="border border-bronze/50 bg-stone-soft/60 px-6 py-5 md:px-8">
          <p className="eyebrow text-bronze">Demo only</p>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-ink">
            <strong className="font-normal">No reservation has been made.</strong> Aurevia is a
            fictional hotel: nothing was sent to a hotel, no availability was checked and no
            payment was taken.
          </p>
        </div>

        <h2 className="display-lg mt-14">Your demo stay summary</h2>
        <p className="body-copy mt-5 max-w-xl text-ink-soft">
          This is how a stay request would look before being sent to a real reservations team.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden bg-charcoal md:col-span-5">
            <Image src={room.hero.image} alt={room.hero.alt} fill sizes="(min-width: 768px) 40vw, 100vw" placeholder="blur" className="object-cover" />
          </div>
          <div className="md:col-span-7">
            <SummaryList stay={stay} room={room} nights={nights} total={total} />
          </div>
        </div>

        <div className="mt-14 flex flex-wrap gap-4">
          <LuxuryButton variant="solid" onClick={startAgain}>
            Start again
          </LuxuryButton>
          <LuxuryLink href={`/rooms/${room.slug}`}>Back to the {room.kind}</LuxuryLink>
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
      <form noValidate onSubmit={handleSubmit} aria-describedby={`${id}-demo`} className="lg:col-span-7">
        <p id={`${id}-demo`} className="flex flex-wrap items-center gap-3 text-[0.85rem] text-ink-soft">
          <span className="demo-tag text-bronze">Demo reservation</span>
          No payment, no live availability, nothing is sent.
        </p>

        {/* Dates */}
        <fieldset className="mt-12">
          <legend className="display-sm">Dates</legend>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <label htmlFor={`${id}-in`} className="field-label">Check-in</label>
              <input
                id={`${id}-in`}
                data-field="checkIn"
                type="date"
                required
                min={today || undefined}
                value={stay.checkIn}
                onChange={(event) => changeCheckIn(event.target.value)}
                aria-invalid={shownErrors.checkIn ? true : undefined}
                aria-describedby={shownErrors.checkIn ? `${id}-in-error` : undefined}
                className="field-input"
              />
              {shownErrors.checkIn && <p id={`${id}-in-error`} className="field-error">{shownErrors.checkIn}</p>}
            </div>
            <div>
              <label htmlFor={`${id}-out`} className="field-label">Check-out</label>
              <input
                id={`${id}-out`}
                data-field="checkOut"
                type="date"
                required
                min={stay.checkIn ? addDays(stay.checkIn, 1) : today || undefined}
                value={stay.checkOut}
                onChange={(event) => update({ checkOut: event.target.value })}
                aria-invalid={shownErrors.checkOut ? true : undefined}
                aria-describedby={shownErrors.checkOut ? `${id}-out-error` : undefined}
                className="field-input"
              />
              {shownErrors.checkOut && <p id={`${id}-out-error`} className="field-error">{shownErrors.checkOut}</p>}
            </div>
          </div>
        </fieldset>

        {/* Room */}
        <fieldset className="mt-16" aria-describedby={shownErrors.room ? `${id}-room-error` : undefined}>
          <legend className="display-sm">Room</legend>
          <div className="mt-8 grid gap-4">
            {rooms.map((option, index) => {
              const checked = stay.roomSlug === option.slug;
              return (
                <label
                  key={option.slug}
                  className={`group flex cursor-pointer items-center gap-5 border p-3 pr-5 transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-bronze ${checked ? "border-ink bg-stone-soft/70" : "border-ink/15 hover:border-ink/40"}`}
                >
                  <input
                    type="radio"
                    name="room"
                    value={option.slug}
                    checked={checked}
                    data-field={index === 0 ? "room" : undefined}
                    onChange={() => update({ roomSlug: option.slug })}
                    className="sr-only"
                  />
                  <span className="relative aspect-[4/3] w-24 shrink-0 overflow-hidden bg-charcoal sm:w-32">
                    <Image src={option.hero.image} alt="" fill sizes="128px" className="object-cover" />
                  </span>
                  <span className="flex-1">
                    <span className="block font-serif text-[1.35rem] leading-tight">{option.name}</span>
                    <span className="mt-1 block text-[0.8rem] text-ink-soft">
                      Up to {option.illustrative.maxGuests} guests · from {formatEuro(option.illustrative.nightlyRate)} / night
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${checked ? "border-ink" : "border-ink/30"}`}
                  >
                    {checked && <span className="h-2.5 w-2.5 rounded-full bg-ink" />}
                  </span>
                </label>
              );
            })}
          </div>
          <p className="mt-3 text-[0.75rem] text-ink-soft">Rates and capacities are illustrative demo values.</p>
          {shownErrors.room && <p id={`${id}-room-error`} className="field-error">{shownErrors.room}</p>}
        </fieldset>

        {/* Guests */}
        <fieldset className="mt-16" aria-describedby={shownErrors.guests ? `${id}-guests-error` : undefined}>
          <legend className="display-sm">Guests</legend>
          <div className="mt-6 divide-y divide-ink/12 border-y border-ink/12">
            <Stepper
              label="Adults"
              hint="Ages 13 and over"
              value={stay.adults}
              min={1}
              max={6}
              field="guests"
              onChange={(adults) => update({ adults })}
            />
            <Stepper
              label="Children"
              hint="Ages 0–12"
              value={stay.children}
              min={0}
              max={4}
              onChange={(children) => update({ children })}
            />
          </div>
          {shownErrors.guests && <p id={`${id}-guests-error`} role="alert" className="field-error">{shownErrors.guests}</p>}
        </fieldset>

        <div className="mt-14 flex flex-wrap items-center gap-5">
          <LuxuryButton type="submit" variant="solid" arrow>
            Review demo booking
          </LuxuryButton>
          {submitted && Object.keys(errors).length > 0 && (
            <p className="text-[0.85rem] text-[#9b3b2a]" role="alert">
              Please check the highlighted details.
            </p>
          )}
        </div>
      </form>

      {/* Live summary */}
      <aside aria-labelledby={`${id}-summary`} className="lg:col-span-4 lg:col-start-9">
        <div className="border border-ink/15 bg-stone-soft/50 p-6 md:p-8 lg:sticky lg:top-28">
          <h2 id={`${id}-summary`} className="eyebrow text-bronze">Your stay</h2>
          {room ? (
            <div className="relative mt-6 aspect-[16/10] overflow-hidden bg-charcoal">
              <Image src={room.hero.image} alt="" fill sizes="(min-width: 1024px) 30vw, 100vw" className="object-cover" />
            </div>
          ) : null}
          <div aria-live="polite" className="mt-6">
            <SummaryList stay={stay} room={room} nights={nights} total={total} compact />
          </div>
        </div>
      </aside>
    </div>
  );
}

function SummaryList({
  stay,
  room,
  nights,
  total,
  compact = false,
}: {
  stay: Stay;
  room?: Room;
  nights: number;
  total: number;
  compact?: boolean;
}) {
  const guests = `${stay.adults} ${stay.adults === 1 ? "adult" : "adults"}${
    stay.children ? `, ${stay.children} ${stay.children === 1 ? "child" : "children"}` : ""
  }`;
  const rows: [string, string][] = [
    ["Room", room?.name ?? "—"],
    ["Check-in", stay.checkIn ? formatDate(stay.checkIn) : "—"],
    ["Check-out", stay.checkOut ? formatDate(stay.checkOut) : "—"],
    ["Nights", nights ? String(nights) : "—"],
    ["Guests", guests],
  ];
  return (
    <>
      <dl className={`divide-y divide-ink/12 ${compact ? "text-[0.9rem]" : "text-[1rem]"}`}>
        {rows.map(([term, value]) => (
          <div key={term} className="flex items-baseline justify-between gap-6 py-3">
            <dt className="text-[0.64rem] tracking-[0.22em] text-ink-soft uppercase">{term}</dt>
            <dd className="text-right">{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 border-t border-ink/25 pt-5">
        <div className="flex items-baseline justify-between gap-6">
          <p className="text-[0.64rem] tracking-[0.22em] text-ink-soft uppercase">Illustrative total</p>
          <p className="font-serif text-[1.75rem]">{total ? formatEuro(total) : "—"}</p>
        </div>
        {room && nights > 0 && (
          <p className="mt-1 text-right text-[0.78rem] text-ink-soft">
            {nights} × {formatEuro(room.illustrative.nightlyRate)}
          </p>
        )}
        <p className="mt-4 text-[0.75rem] leading-relaxed text-ink-soft">
          Illustrative demo values only — not actual hotel rates. No taxes,
          availability or payment are involved.
        </p>
      </div>
    </>
  );
}

function Stepper({
  label,
  hint,
  value,
  min,
  max,
  field,
  onChange,
}: {
  label: string;
  hint: string;
  value: number;
  min: number;
  max: number;
  field?: Field;
  onChange: (value: number) => void;
}) {
  const id = useId();
  return (
    <div className="flex items-center justify-between gap-6 py-5">
      <div>
        <p id={id} className="text-[1rem]">{label}</p>
        <p className="text-[0.78rem] text-ink-soft">{hint}</p>
      </div>
      <div
        role="group"
        aria-labelledby={id}
        data-field={field}
        tabIndex={field ? -1 : undefined}
        className="flex items-center gap-4 outline-offset-8"
      >
        <button
          type="button"
          className="stepper-button"
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={value <= min}
          aria-label={`Fewer ${label.toLowerCase()}`}
        >
          <span aria-hidden="true">−</span>
        </button>
        <output aria-live="polite" className="w-6 text-center font-serif text-xl">
          {value}
        </output>
        <button
          type="button"
          className="stepper-button"
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={value >= max}
          aria-label={`More ${label.toLowerCase()}`}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>
    </div>
  );
}
