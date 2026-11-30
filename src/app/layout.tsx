import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Caveat,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { Footer } from "@/components/Footer";
import { JsonLdScript } from "@/components/JsonLdScript";
import { Navbar } from "@/components/Navbar";
import {
  baseMetadata,
  buildRestaurantJsonLd,
  buildWebSiteJsonLd,
} from "@/services/seo";
import { getSyncedBusinessInfo } from "@/services/unipage-sync";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = baseMetadata;

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const info = await getSyncedBusinessInfo();

  return (
    <html
      lang="nl-BE"
      className={`${jakarta.variable} ${barlowCondensed.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-cream text-forest selection:bg-amber selection:text-forest">
        <JsonLdScript
          data={[buildWebSiteJsonLd(), buildRestaurantJsonLd(info)]}
        />
        <Navbar schedule={info.schedule} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
