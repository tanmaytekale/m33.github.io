import type { Metadata } from "next";
import Script from "next/script";
import { Bricolage_Grotesque, Instrument_Sans, IBM_Plex_Mono, Caveat } from "next/font/google";
import localFont from "next/font/local";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RedThread from "@/components/ui/RedThread";
import "./globals.css";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-label-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const caveat = Caveat({
  variable: "--font-marginalia-family",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

// São Torpes — free display font by Pedro Miguel Xarepe, used sparingly as an
// accent on single words inside otherwise-boring bold statement copy.
const saoTorpes = localFont({
  src: "./fonts/SaoTorpes.otf",
  variable: "--font-sao-torpes",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://m33hq.com"),
  title: "m33",
  description:
    "m33 is a private community for deeptech builders, open now. Point Seven ($5,000, a full camera kit and 90 days to build, ending on a demo day stage in Bengaluru) comes later for people already in the room.",
  icons: {
    icon: "/assets/logo.png",
    apple: "/assets/logo.png",
  },
  openGraph: {
    images: ["/assets/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrument.variable} ${plexMono.variable} ${caveat.variable} ${saoTorpes.variable} h-full`}
    >
      <body
        className="min-h-full flex flex-col bg-cream text-ink antialiased"
        suppressHydrationWarning
      >
        <Script src="https://tally.so/widgets/embed.js" strategy="afterInteractive" />
        <div className="grain-overlay" aria-hidden="true" />
        <RedThread />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
