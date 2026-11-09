"use client";

import { useSyncExternalStore } from "react";

/** A local calendar date as `YYYY-MM-DD` (the format of <input type="date">). */
export function toISODate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function addDays(iso: string, days: number) {
  const [y, m, d] = iso.split("-").map(Number);
  return toISODate(new Date(y, m - 1, d + days));
}

/** Whole nights between two ISO dates (calendar-based, DST-safe). */
export function nightsBetween(from: string, to: string) {
  const [y1, m1, d1] = from.split("-").map(Number);
  const [y2, m2, d2] = to.split("-").map(Number);
  return Math.round((Date.UTC(y2, m2 - 1, d2) - Date.UTC(y1, m1 - 1, d1)) / 86_400_000);
}

export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(y, m - 1, d));
}

const noop = () => () => {};

/**
 * Today's local date. Empty during server prerendering (the visitor's date
 * is unknown there), filled in on the client without a hydration mismatch.
 */
export function useToday() {
  return useSyncExternalStore(
    noop,
    () => toISODate(new Date()),
    () => "",
  );
}
