import type { Metadata } from "next";
import AboutClient from "@/app/about/AboutClient";

export const metadata: Metadata = {
  title: "About — EligiBharat",
};

export default function AboutPage() {
  return <AboutClient />;
}
