import type { Metadata } from "next";
import SchemesDirectoryClient from "@/app/schemes/SchemesDirectoryClient";
import { SCHEMES_DATA } from "@/lib/schemesData";

export const metadata: Metadata = {
  title: `${SCHEMES_DATA.length} Verified Schemes & 2,066 Directory — EligiBharat`,
  description: `Browse ${SCHEMES_DATA.length} rule-verified Indian government schemes and search all 2,066 official MyScheme listings in English and Hindi.`,
};

export default function SchemesDirectoryPage() {
  return <SchemesDirectoryClient />;
}
