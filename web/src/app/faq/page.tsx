import type { Metadata } from "next";
import FaqClient from "@/app/faq/FaqClient";

export const metadata: Metadata = {
  title: "FAQ — EligiBharat",
};

export default function FaqPage() {
  return <FaqClient />;
}
