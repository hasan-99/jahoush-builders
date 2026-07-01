import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Jahoush Builders Redesign",
  description:
    "A local bilingual redesign concept for Jahoush Builders projects, services, and company content.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
