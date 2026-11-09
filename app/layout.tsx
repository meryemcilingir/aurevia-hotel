import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { site } from "@/lib/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  weight: ["300", "400"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "AUREVIA — Mediterranean Hotel & Resort (Concept Demo)",
    template: "%s — AUREVIA (Concept Demo)",
  },
  description: site.description,
  applicationName: "AUREVIA concept demo",
  openGraph: {
    type: "website",
    siteName: "AUREVIA — concept demo",
    locale: "en_GB",
  },
  twitter: { card: "summary_large_image" },
  // A fictional property: keep the demo out of search results until a real
  // brand decides otherwise.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1a120e",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jost.variable} antialiased`}>
      <body className="flex min-h-svh flex-col">
        {/* Elements wait hidden for their reveal; without JavaScript, show them. */}
        <noscript>
          <style>
            {
              "[data-reveal],[data-split],[data-intro],[data-hero-end]>*,[data-sv-outro]>*{visibility:visible!important}"
            }
          </style>
        </noscript>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
