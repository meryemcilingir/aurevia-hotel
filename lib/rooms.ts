import { photos, videos, type Photo, type ScrubVideo } from "@/lib/media";

/**
 * Room categories for the AUREVIA concept. Aurevia is a fictional hotel:
 * every figure under `illustrative` is a demo value for presentation only —
 * not a verified size, capacity or rate.
 */
export interface Room {
  slug: "deluxe-room" | "ocean-suite" | "presidential-suite";
  name: string;
  /** "Room" or "Suite" — used in calls to action. */
  kind: string;
  tagline: string;
  summary: string;
  story: string[];
  hero: Photo;
  /** Detail photographs shown after the introduction. */
  gallery: Photo[];
  video?: ScrubVideo;
  amenities: string[];
  highlights: { title: string; body: string }[];
  illustrative: {
    size: string;
    bed: string;
    view: string;
    maxAdults: number;
    maxChildren: number;
    maxGuests: number;
    /** Nightly demo rate in euros — not an actual hotel rate. */
    nightlyRate: number;
  };
}

export const rooms: Room[] = [
  {
    slug: "deluxe-room",
    name: "Deluxe Room",
    kind: "Room",
    tagline: "Walnut, linen and late afternoon light",
    summary:
      "A calm, intimate room wrapped in walnut and travertine, where the day ends in warm lamplight and crisp linen.",
    story: [
      "The Deluxe Room is Aurevia at its most intimate. A full wall of walnut frames the bed, brass lanterns soften the evening, and travertine underfoot keeps the room cool through the warmest hours.",
      "Linen, wool and stone were chosen to age gracefully and feel better to the touch each day — a room designed for long, unhurried sleep.",
    ],
    hero: photos.roomDeluxe,
    gallery: [photos.roomLinenDetail, photos.suiteTravertineBath],
    amenities: [
      "Walnut headboard wall with brass lanterns",
      "Pure linen bedding and wool throws",
      "Travertine bathroom",
      "Blackout and sheer curtains",
      "Curated minibar of regional producers",
      "Evening turndown",
    ],
    highlights: [
      {
        title: "Made for rest",
        body: "Layered lighting and heavy curtains let the room move from bright morning to near darkness with a touch.",
      },
      {
        title: "Natural materials",
        body: "Walnut, stone, linen and wool: a palette that feels warm in winter and cool in high summer.",
      },
      {
        title: "Quietly considered",
        body: "Every surface is within reach of the bed — a room that asks nothing of you.",
      },
    ],
    illustrative: {
      size: "approx. 45 m²",
      bed: "King bed",
      view: "Garden",
      maxAdults: 2,
      maxChildren: 1,
      maxGuests: 3,
      nightlyRate: 640,
    },
  },
  {
    slug: "ocean-suite",
    name: "Ocean Suite",
    kind: "Suite",
    tagline: "A private terrace where the day turns gold",
    summary:
      "A generous suite opening onto its own terrace, where sliding glass dissolves the line between room, garden and horizon.",
    story: [
      "The Ocean Suite is arranged around one moment: sunset. Floor-to-ceiling glass slides away to a private terrace among the olive trees, and the travertine floor carries straight out into the evening.",
      "Inside, a walnut headboard wall, bouclé armchairs and a jute rug keep the room grounded and soft. A separate reading corner and a stone-bathed bathroom complete a suite made for long stays.",
    ],
    hero: photos.suiteOceanSunset,
    gallery: [
      photos.suiteSunsetTerrace,
      photos.suiteReadingNook,
      photos.suiteTravertineBath,
      photos.roomLinenDetail,
    ],
    video: videos.oceanSuite,
    amenities: [
      "Private terrace with outdoor lounge",
      "Floor-to-ceiling sliding glass",
      "Reading corner with bouclé chaise",
      "Freestanding stone bathtub",
      "Walk-in rain shower",
      "Espresso and tea service",
      "Pure linen bedding",
      "In-suite treatments on request",
    ],
    highlights: [
      {
        title: "The terrace",
        body: "An outdoor room in its own right — for breakfast in the shade or a glass of wine at dusk.",
      },
      {
        title: "Glass that disappears",
        body: "Slide the full-height doors open and the suite becomes part of the garden.",
      },
      {
        title: "A bathroom in stone",
        body: "A carved tub, a marble rain shower and a window onto the olive trees.",
      },
    ],
    illustrative: {
      size: "approx. 80 m²",
      bed: "King bed",
      view: "Sea and sunset",
      maxAdults: 2,
      maxChildren: 2,
      maxGuests: 4,
      nightlyRate: 1180,
    },
  },
  {
    slug: "presidential-suite",
    name: "Presidential Suite",
    kind: "Suite",
    tagline: "The whole bay, framed in glass",
    summary:
      "Aurevia's most expansive suite: a sunlit residence with a wide terrace overlooking the bay and the wooded headland beyond.",
    story: [
      "Set at the resort's highest point, the Presidential Suite is defined by the view. A long wall of glass opens onto a wide terrace, and the bay unfolds from the bed, the lounge and the bath alike.",
      "The architecture stays restrained — travertine, walnut, linen and light — so that the sea remains the only ornament.",
    ],
    hero: photos.suiteSunlitSea,
    gallery: [
      photos.suiteCoastalView,
      photos.suiteTravertineBath,
      photos.suiteReadingNook,
    ],
    amenities: [
      "Wide terrace overlooking the bay",
      "Separate lounge and reading corner",
      "Freestanding stone bathtub",
      "Dressing room",
      "Dedicated host",
      "Private dining on the terrace",
      "Espresso and tea service",
      "Pure linen bedding",
    ],
    highlights: [
      {
        title: "The view",
        body: "The bay and headland are visible from almost every point in the suite.",
      },
      {
        title: "Space to gather",
        body: "A lounge, a terrace and room for a family to spread out — and still find quiet.",
      },
      {
        title: "Attentive, never intrusive",
        body: "A dedicated host arranges dinners, treatments and journeys along the coast.",
      },
    ],
    illustrative: {
      size: "approx. 160 m²",
      bed: "King bed",
      view: "Panoramic bay",
      maxAdults: 4,
      maxChildren: 2,
      maxGuests: 5,
      nightlyRate: 2900,
    },
  },
];

export function getRoom(slug: string) {
  return rooms.find((room) => room.slug === slug);
}

/** Previous and next rooms, wrapping around the collection. */
export function getAdjacentRooms(slug: string) {
  const index = rooms.findIndex((room) => room.slug === slug);
  return {
    previous: rooms[(index - 1 + rooms.length) % rooms.length],
    next: rooms[(index + 1) % rooms.length],
  };
}

export const formatEuro = (value: number) =>
  new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
