/**
 * AUREVIA central media configuration.
 *
 * Every photograph and video on the site is referenced from here — nowhere
 * else. Each entry records the ORIGINAL file it was derived from, so the
 * mapping between the supplied assets and the site stays auditable.
 *
 * Photographs: originals live untouched in `public/images/` (PNG, ~2.6 MB
 * each). The site imports web-optimised WebP masters from `assets/photos/`
 * (same pixels, re-encoded at q86, ~0.25 MB each). Static imports give
 * next/image intrinsic dimensions (no layout shift) and blur placeholders;
 * next/image then serves device-sized AVIF/WebP variants.
 *
 * Videos: originals live untouched in `public/videos/`. They have a single
 * keyframe each (every reverse seek would decode from frame 0), the index at
 * the end of the file, and an unused audio track — so the site uses
 * scrub-optimised copies in `public/media/video/` (all-intra H.264, index
 * first, no audio) at 1080p and 720p. Posters are frames from those videos.
 *
 * Deliberately NOT used:
 * - `public/images/Golden-Hour Mediterranean Resort Escape-3.png` is a
 *   12-panel collage / mood board, not a single photograph.
 * - `public/frames/**` is the outdated frame sequence of the deleted old
 *   entrance video.
 */
import type { StaticImageData } from "next/image";

import diningSeaBass from "@/assets/photos/dining-sea-bass.webp";
import entranceDusk from "@/assets/photos/entrance-dusk.webp";
import entranceForecourt from "@/assets/photos/entrance-forecourt.webp";
import entranceSignage from "@/assets/photos/entrance-signage.webp";
import lobbyLounge from "@/assets/photos/lobby-lounge.webp";
import lobbyReception from "@/assets/photos/lobby-reception.webp";
import lobbyStaircase from "@/assets/photos/lobby-staircase.webp";
import restaurantOpenKitchen from "@/assets/photos/restaurant-open-kitchen.webp";
import restaurantSeaside from "@/assets/photos/restaurant-seaside.webp";
import roomDeluxe from "@/assets/photos/room-deluxe.webp";
import roomLinenDetail from "@/assets/photos/room-linen-detail.webp";
import spaPoolEvening from "@/assets/photos/spa-pool-evening.webp";
import spaPoolHall from "@/assets/photos/spa-pool-hall.webp";
import spaPoolSteam from "@/assets/photos/spa-pool-steam.webp";
import suiteCoastalView from "@/assets/photos/suite-coastal-view.webp";
import suiteOceanSunset from "@/assets/photos/suite-ocean-sunset.webp";
import suiteReadingNook from "@/assets/photos/suite-reading-nook.webp";
import suiteSunlitSea from "@/assets/photos/suite-sunlit-sea.webp";
import suiteSunsetTerrace from "@/assets/photos/suite-sunset-terrace.webp";
import suiteTravertineBath from "@/assets/photos/suite-travertine-bath.webp";

import posterEntranceFirst from "@/assets/posters/entrance-first.webp";
import posterEntranceLast from "@/assets/posters/entrance-last.webp";
import posterOceanSuiteFirst from "@/assets/posters/ocean-suite-first.webp";
import posterSpaFirst from "@/assets/posters/spa-first.webp";

export type GalleryCategory =
  | "architecture"
  | "rooms"
  | "wellness"
  | "dining"
  | "resort";

export interface Photo {
  id: string;
  image: StaticImageData;
  alt: string;
  /** Short editorial caption for galleries and the lightbox. */
  caption: string;
  category: GalleryCategory;
  /** The original supplied file in `public/images/`. */
  source: string;
}

function photo(
  id: string,
  image: StaticImageData,
  category: GalleryCategory,
  caption: string,
  alt: string,
  source: string,
): Photo {
  return { id, image, category, caption, alt, source };
}

export const photos = {
  // Architecture & arrival
  entranceSignage: photo(
    "entrance-signage",
    entranceSignage,
    "architecture",
    "The entrance at golden hour",
    "The travertine entrance of Aurevia at golden hour, framed by an old olive tree, lavender and glass doors opening onto the lobby",
    "Aurevia Resort Entrance at Golden Hour-2.png",
  ),
  entranceDusk: photo(
    "entrance-dusk",
    entranceDusk,
    "resort",
    "The forecourt at dusk",
    "A limestone forecourt at dusk leading to a tall walnut door, with olive trees in terracotta pots and lit planters of lavender",
    "ChatGPT Image Nov 9, 2026, 09_27_19 PM.png",
  ),
  entranceForecourt: photo(
    "entrance-forecourt",
    entranceForecourt,
    "resort",
    "Olive gardens and the porte-cochère",
    "A wide porte-cochère in travertine and walnut glowing at blue hour, with olive and palm trees and lanterns on the stone forecourt",
    "Golden-Hour Resort Entrance-1.png",
  ),
  lobbyLounge: photo(
    "lobby-lounge",
    lobbyLounge,
    "architecture",
    "The lobby lounge",
    "A long travertine lobby with low ivory sofas, an indoor olive tree and floor-to-ceiling glass along the garden",
    "ChatGPT Image Nov 9, 2026, 09_27_33 PM.png",
  ),
  lobbyStaircase: photo(
    "lobby-staircase",
    lobbyStaircase,
    "architecture",
    "The stair hall",
    "A double-height lobby with a floating travertine staircase, walnut panelling and sunlight through a wall of glass",
    "Tranquil Luxury Resort Lobby-5.png",
  ),
  lobbyReception: photo(
    "lobby-reception",
    lobbyReception,
    "architecture",
    "Reception",
    "A softly lit travertine reception desk beneath pendant lamps, with olive trees and a lounge in the double-height hall",
    "Warm Minimalist Luxury Resort Lobby-4.png",
  ),

  // Rooms & suites
  roomDeluxe: photo(
    "room-deluxe",
    roomDeluxe,
    "rooms",
    "Deluxe Room",
    "A bed dressed in white linen and a textured throw against a walnut headboard wall with brass lanterns",
    "Warm Modern Luxury Bedroom-8.png",
  ),
  roomLinenDetail: photo(
    "room-linen-detail",
    roomLinenDetail,
    "rooms",
    "Linen and late light",
    "Late sunlight falling across crisp linen, a woven throw and a candle beside a walnut wall",
    "Golden Modern Bedroom Retreat-9.png",
  ),
  suiteOceanSunset: photo(
    "suite-ocean-sunset",
    suiteOceanSunset,
    "rooms",
    "Ocean Suite at sunset",
    "A spacious suite at sunset, with a jute rug, walnut headboard and sliding glass opening to a private terrace and distant hills",
    "Mediterranean Sunset Luxury Bedroom-1.png",
  ),
  suiteSunsetTerrace: photo(
    "suite-sunset-terrace",
    suiteSunsetTerrace,
    "rooms",
    "The bedroom and terrace",
    "A bed facing an open glass wall and a terrace with an olive tree, the sea and sunset beyond",
    "Golden Sunset Bedroom Retreat-2.png",
  ),
  suiteReadingNook: photo(
    "suite-reading-nook",
    suiteReadingNook,
    "rooms",
    "A reading corner by the sea",
    "A bouclé chaise and ottoman beside sheer curtains and a glass door opening to a view of the sea",
    "Coastal Luxe Bouclé Reading Nook-10.png",
  ),
  suiteTravertineBath: photo(
    "suite-travertine-bath",
    suiteTravertineBath,
    "rooms",
    "The travertine bathroom",
    "A carved stone bathtub, marble shower and travertine vanity in a bathroom opening onto an olive garden",
    "Serene Travertine Spa Bathroom-11.png",
  ),
  suiteCoastalView: photo(
    "suite-coastal-view",
    suiteCoastalView,
    "rooms",
    "Coastal suite",
    "A bright suite with a walnut headboard, bouclé armchairs and a wall of glass framing an olive tree and the blue sea",
    "Serene Coastal Resort Bedroom Retreat-6.png",
  ),
  suiteSunlitSea: photo(
    "suite-sunlit-sea",
    suiteSunlitSea,
    "rooms",
    "Presidential Suite",
    "A sunlit suite with sliding glass doors open to a terrace and a sweeping view of the bay and wooded headland",
    "Sunlit Coastal Luxury Bedroom-7.png",
  ),

  // Wellness
  spaPoolSteam: photo(
    "spa-pool-steam",
    spaPoolSteam,
    "wellness",
    "The thermal pool",
    "A long indoor pool of green stone beneath a walnut-beamed ceiling, with loungers, candles and olive trees",
    "ChatGPT Image Nov 9, 2026, 09_55_47 PM.png",
  ),
  spaPoolEvening: photo(
    "spa-pool-evening",
    spaPoolEvening,
    "wellness",
    "The pool in the evening",
    "An indoor pool in the evening lit by lanterns, with cushioned loungers along travertine walls and olive trees by the glass",
    "Golden Hour Indoor Spa Retreat-12.png",
  ),
  spaPoolHall: photo(
    "spa-pool-hall",
    spaPoolHall,
    "wellness",
    "The pool hall at golden hour",
    "A long indoor pool hall at golden hour, sunlight entering through tall glass onto loungers, candles and still water",
    "Luxurious Indoor Spa Pool Retreat-13.png",
  ),

  // Dining
  restaurantOpenKitchen: photo(
    "restaurant-open-kitchen",
    restaurantOpenKitchen,
    "dining",
    "The open kitchen",
    "A restaurant at sunset with an open kitchen and wood-fired oven behind a long travertine counter, tables set beneath woven pendant lamps",
    "ChatGPT Image Nov 9, 2026, 10_13_40 PM.png",
  ),
  restaurantSeaside: photo(
    "restaurant-seaside",
    restaurantSeaside,
    "dining",
    "The dining room by the sea",
    "Tables laid with linen in an open dining room at sunset, olive trees and woven lamps framing a view of the sea",
    "Golden Hour Seaside Dining Room-1.png",
  ),
  diningSeaBass: photo(
    "dining-sea-bass",
    diningSeaBass,
    "dining",
    "Sea bass by candlelight",
    "A plate of seared fish with a pale sauce and roasted vegetables beside a glass of white wine and a candle",
    "Gourmet Fish Dinner by Candlelight-2.png",
  ),
} satisfies Record<string, Photo>;

/** Gallery order: arrival first, then a walk through the resort. */
export const galleryPhotos: Photo[] = [
  photos.entranceSignage,
  photos.lobbyStaircase,
  photos.suiteOceanSunset,
  photos.restaurantSeaside,
  photos.spaPoolHall,
  photos.entranceForecourt,
  photos.lobbyReception,
  photos.suiteSunlitSea,
  photos.restaurantOpenKitchen,
  photos.spaPoolSteam,
  photos.suiteSunsetTerrace,
  photos.diningSeaBass,
  photos.lobbyLounge,
  photos.suiteTravertineBath,
  photos.entranceDusk,
  photos.roomDeluxe,
  photos.spaPoolEvening,
  photos.suiteReadingNook,
  photos.suiteCoastalView,
  photos.roomLinenDetail,
];

export const galleryCategories: { id: GalleryCategory; label: string }[] = [
  { id: "architecture", label: "Architecture" },
  { id: "rooms", label: "Rooms" },
  { id: "wellness", label: "Wellness" },
  { id: "dining", label: "Dining" },
  { id: "resort", label: "Resort" },
];

export interface ScrubVideo {
  /** 1080p all-intra copy for larger screens. */
  full: string;
  /** 720p all-intra copy for phones, small windows and slow connections. */
  compact: string;
  /** First frame — shown while the video loads and if it fails. */
  poster: StaticImageData;
  /** Last frame — the resting state for reduced motion. */
  posterEnd?: StaticImageData;
  /** The original supplied file in `public/videos/`. */
  source: string;
}

export const videos = {
  /** Exterior approach through the walnut doors into the lobby. */
  entrance: {
    full: "/media/video/entrance-scrub-1080.mp4",
    compact: "/media/video/entrance-scrub-720.mp4",
    poster: posterEntranceFirst,
    posterEnd: posterEntranceLast,
    source: "public/videos/entrance.mp4",
  },
  /** A slow walk through the suite towards the sunset terrace. */
  oceanSuite: {
    full: "/media/video/ocean-suite-scrub-1080.mp4",
    compact: "/media/video/ocean-suite-scrub-720.mp4",
    poster: posterOceanSuiteFirst,
    source: "public/videos/ocean-suite.mp4",
  },
  /** A slow glide along the indoor thermal pool. */
  spa: {
    full: "/media/video/spa-scrub-1080.mp4",
    compact: "/media/video/spa-scrub-720.mp4",
    poster: posterSpaFirst,
    source: "public/videos/spa.mp4",
  },
} satisfies Record<string, ScrubVideo>;
