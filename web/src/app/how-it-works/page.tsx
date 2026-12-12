import type { Metadata } from "next";
import HowItWorksClient from "@/app/how-it-works/HowItWorksClient";

export const metadata: Metadata = {
  title: "How It Works — EligiBharat",
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
