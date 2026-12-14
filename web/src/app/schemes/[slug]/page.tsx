import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SchemeDetailClient } from "@/app/schemes/[slug]/SchemeDetailClient";
import rawExtras from "@/data/schemeExtras.json";
import { getSchemeSummarySentence } from "@/lib/schemeCopy";
import { SCHEMES_DATA } from "@/lib/schemesData";

const SCHEME_EXTRAS = rawExtras as Record<
  string,
  { benefits?: string; documents?: string }
>;

export function generateStaticParams(): Array<{ slug: string }> {
  return SCHEMES_DATA.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const scheme = SCHEMES_DATA.find((s) => s.slug === slug);
  if (!scheme) {
    return { title: "Scheme Not Found — EligiBharat" };
  }
  return {
    title: `${scheme.scheme} — EligiBharat`,
    description: getSchemeSummarySentence(scheme, "en"),
  };
}

export default async function SchemeDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const scheme = SCHEMES_DATA.find((s) => s.slug === slug);
  if (!scheme) {
    notFound();
  }
  const extra = SCHEME_EXTRAS[scheme.slug];
  return (
    <SchemeDetailClient
      scheme={scheme}
      benefits={extra?.benefits}
      documents={extra?.documents}
    />
  );
}
