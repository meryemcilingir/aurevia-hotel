"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { LuxuryButton } from "@/components/ui/LuxuryButton";
import { formatDate, useToday } from "@/lib/dates";

interface EnquiryFormProps {
  topicLabel: string;
  topics: string[];
}

interface Errors {
  date?: string;
  guests?: string;
}

/**
 * A demonstration enquiry form (dining, spa, experiences). It validates and
 * summarises the request on screen — nothing is stored or sent, and no
 * personal details are asked for.
 */
export function EnquiryForm({ topicLabel, topics }: EnquiryFormProps) {
  const id = useId();
  const today = useToday();
  const [errors, setErrors] = useState<Errors>({});
  const [summary, setSummary] = useState<null | {
    topic: string;
    date: string;
    guests: number;
    notes: string;
  }>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const topic = String(data.get("topic") ?? topics[0]);
    const date = String(data.get("date") ?? "");
    const guests = Number(data.get("guests"));
    const notes = String(data.get("notes") ?? "").trim();

    const next: Errors = {};
    if (!date) next.date = "Please choose a preferred date.";
    else if (today && date < today) next.date = "Please choose a date from today onwards.";
    if (!Number.isInteger(guests) || guests < 1 || guests > 10)
      next.guests = "Please enter between 1 and 10 guests.";

    setErrors(next);
    if (Object.keys(next).length) {
      const firstInvalid = event.currentTarget.querySelector<HTMLElement>(
        next.date ? "[name=date]" : "[name=guests]",
      );
      firstInvalid?.focus();
      return;
    }

    setSummary({ topic, date, guests, notes });
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  if (summary) {
    return (
      <div
        ref={resultRef}
        tabIndex={-1}
        role="status"
        className="border border-ink/15 p-8 outline-none md:p-10"
      >
        <span className="demo-tag text-bronze">Demo only — nothing was sent</span>
        <h4 className="display-sm mt-6">Your enquiry, as it would be sent</h4>
        <dl className="mt-6 grid gap-4 text-[0.95rem] sm:grid-cols-3">
          <div>
            <dt className="field-label">{topicLabel}</dt>
            <dd>{summary.topic}</dd>
          </div>
          <div>
            <dt className="field-label">Date</dt>
            <dd>{formatDate(summary.date)}</dd>
          </div>
          <div>
            <dt className="field-label">Guests</dt>
            <dd>{summary.guests}</dd>
          </div>
        </dl>
        {summary.notes && (
          <p className="mt-5 text-[0.9rem] text-ink-soft italic">“{summary.notes}”</p>
        )}
        <p className="mt-6 text-[0.85rem] leading-relaxed text-ink-soft">
          Aurevia is a fictional hotel. In a live site, this request would go
          to the guest relations team, who would reply to confirm.
        </p>
        <LuxuryButton className="mt-8" onClick={() => setSummary(null)}>
          New enquiry
        </LuxuryButton>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="grid gap-8 sm:grid-cols-2">
      <div>
        <label htmlFor={`${id}-topic`} className="field-label">
          {topicLabel}
        </label>
        <select id={`${id}-topic`} name="topic" className="field-input">
          {topics.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor={`${id}-date`} className="field-label">
          Preferred date
        </label>
        <input
          id={`${id}-date`}
          name="date"
          type="date"
          min={today || undefined}
          required
          aria-invalid={errors.date ? true : undefined}
          aria-describedby={errors.date ? `${id}-date-error` : undefined}
          className="field-input"
        />
        {errors.date && (
          <p id={`${id}-date-error`} className="field-error">
            {errors.date}
          </p>
        )}
      </div>
      <div>
        <label htmlFor={`${id}-guests`} className="field-label">
          Guests
        </label>
        <input
          id={`${id}-guests`}
          name="guests"
          type="number"
          inputMode="numeric"
          min={1}
          max={10}
          defaultValue={2}
          required
          aria-invalid={errors.guests ? true : undefined}
          aria-describedby={errors.guests ? `${id}-guests-error` : undefined}
          className="field-input"
        />
        {errors.guests && (
          <p id={`${id}-guests-error`} className="field-error">
            {errors.guests}
          </p>
        )}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor={`${id}-notes`} className="field-label">
          Notes <span className="tracking-normal normal-case">(optional)</span>
        </label>
        <textarea
          id={`${id}-notes`}
          name="notes"
          rows={3}
          maxLength={400}
          className="field-input resize-none"
          placeholder="An occasion, a dietary need, a time of day…"
        />
      </div>
      <div className="flex flex-wrap items-center gap-5 sm:col-span-2">
        <LuxuryButton type="submit" variant="solid" arrow>
          Preview enquiry
        </LuxuryButton>
        <span className="text-[0.75rem] text-ink-soft">Demo — nothing is sent.</span>
      </div>
    </form>
  );
}
