import { Cormorant_Garamond, Inter, IBM_Plex_Mono } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import site from "@/content/site";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
});

// Utility face for phase numbers and technical annotations.
// latin-ext is required here too — annotations carry Romanian diacritics.
const plexMono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://cadarconsulting.ro"),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s — ${site.name}`,
  },
  description:
    "Servicii complete de consultanță și consiliere specializată în elaborarea proiectelor pentru fonduri nerambursabile.",
  openGraph: {
    type: "website",
    locale: "ro_RO",
    siteName: site.name,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="ro" className={`${cormorant.variable} ${inter.variable} ${plexMono.variable}`}>
      <body>
        <a
          href="#continut"
          className="bg-brand text-surface sr-only min-h-11 focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:flex focus:min-h-11 focus:items-center focus:rounded focus:px-4 focus:py-2"
        >
          Sari la conținut
        </a>
        <Header />
        <main id="continut">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
