import type { Metadata } from "next";
import SiteLoader from "@/components/site-loader";
import SiteFooter from "@/components/site-footer";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = process.env.GITHUB_ACTIONS === "true" ? "https://hasanqualia.github.io/jahoush-builders" : "https://jahoushbuilders.com";
const socialImage = `${siteUrl}/source-assets/eleftheria-night-panorama.jpeg`;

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
    icon: `${basePath}/source-assets/jb-power-logo.png`,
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
        <SiteLoader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
