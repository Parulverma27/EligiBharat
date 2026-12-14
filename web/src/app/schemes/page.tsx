import type { Metadata } from "next";
import SchemesDirectoryClient from "@/app/schemes/SchemesDirectoryClient";

export const metadata: Metadata = {
  title: "All 30 Schemes — EligiBharat",
  description:
    "Browse all 30 verified Indian government schemes across pensions, scholarships, farmer support, and women & family in English and Hindi.",
};

export default function SchemesDirectoryPage() {
  return <SchemesDirectoryClient />;
}
