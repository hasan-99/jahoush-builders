import type { Metadata } from "next";
import SiteLoader from "@/components/site-loader";
import SiteFooter from "@/components/site-footer";
import { LocaleProvider } from "@/components/locale-provider";
import "./globals.css";
import "./enhancements.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://hasan-99.github.io/jahoush-builders").replace(/\/$/, "");
const socialImage = `${siteUrl}/source-assets/optimized/eleftheria-night-panorama-1600.webp`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Jahoush Builders | Construction and Development in Cyprus",
    template: "%s",
  },
  description:
    "Jahoush Builders delivers construction, development, and residential projects across Cyprus with engineering discipline and controlled delivery.",
  openGraph: {
    title: "Jahoush Builders",
    description:
      "Construction, development, and residential projects across Cyprus with engineering discipline and controlled delivery.",
    images: [socialImage],
  },
  icons: {
    icon: [
      { url: `${basePath}/icons/favicon-32.png`, sizes: "32x32", type: "image/png" },
      { url: `${basePath}/icons/icon-192.png`, sizes: "192x192", type: "image/png" },
    ],
    apple: `${basePath}/icons/apple-touch-icon.png`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <LocaleProvider>
          <SiteLoader />
          {children}
          <SiteFooter />
        </LocaleProvider>
      </body>
    </html>
  );
}
