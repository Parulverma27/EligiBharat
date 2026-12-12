import type { Metadata } from "next";
import ContactClient from "@/app/contact/ContactClient";

export const metadata: Metadata = {
  title: "Contact — EligiBharat",
};

export default function ContactPage() {
  return <ContactClient />;
}
