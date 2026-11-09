export const site = {
  name: "AUREVIA",
  descriptor: "Mediterranean Hotel & Resort",
  description:
    "AUREVIA is a fictional Mediterranean boutique resort in limestone, walnut and glass — a design concept and demonstration website, not a bookable property.",
  demoNotice:
    "Aurevia is a fictional hotel concept. This website is a design demonstration: no reservations, payments or enquiries are processed.",
  contact: {
    email: "reservations@aurevia.example",
    phone: "+00 000 000 000",
    address: "Mediterranean coast — location to be confirmed",
  },
};

export interface NavItem {
  href: string;
  label: string;
}

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/rooms", label: "Rooms & Suites" },
  { href: "/experiences", label: "Experiences" },
  { href: "/dining", label: "Dining" },
  { href: "/gallery", label: "Gallery" },
];

export const bookingItem: NavItem = { href: "/book", label: "Book Your Stay" };
