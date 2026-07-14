import type { Metadata } from "next";
import ContactPageClient from "./contact-page-client";

export const metadata: Metadata = {
  title: "Contact Jahoush Builders | Construction Enquiries in Cyprus",
  description:
    "Contact Jahoush Builders in Nicosia for construction, development, availability, and project specification enquiries.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
