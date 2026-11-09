"use client";

import { useEffect, useRef } from "react";
import { LuxuryButton } from "@/components/ui/LuxuryButton";

export type Notice = "rooms" | "reservations";

const NOTICE_COPY: Record<Notice, { title: string; body: string }> = {
  rooms: {
    title: "Rooms & Suites",
    body: "Our rooms collection is still being prepared and will open here soon.",
  },
  reservations: {
    title: "Reservations",
    body: "Online booking is not available yet and will open here soon.",
  },
};

interface NoticeDialogProps {
  notice: Notice;
  onClose: () => void;
}

export function NoticeDialog({ notice, onClose }: NoticeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { title, body } = NOTICE_COPY[notice];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="notice-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="luxury-dialog m-auto w-[min(26rem,calc(100vw-2rem))] border border-walnut/70 bg-espresso p-0 text-center text-ivory"
    >
      <div className="px-7 py-10 sm:px-10 sm:py-12">
        <h2
          id="notice-title"
          className="font-serif text-3xl font-light tracking-wide"
        >
          {title}
        </h2>
        <span className="mx-auto mt-5 block h-px w-10 bg-champagne/70" />
        <p className="mt-5 text-sm leading-relaxed font-light text-ivory/75">
          {body}
        </p>
        <LuxuryButton
          className="mt-8"
          onClick={() => dialogRef.current?.close()}
        >
          Close
        </LuxuryButton>
      </div>
    </dialog>
  );
}
