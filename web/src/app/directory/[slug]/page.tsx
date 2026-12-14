import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryDetailClient } from "@/app/directory/[slug]/DirectoryDetailClient";
import rawDirectoryDetails from "@/data/directoryDetails.json";
import { getCatalogItemBySlug } from "@/lib/catalogSearch";

const DIRECTORY_DETAILS = rawDirectoryDetails as Record<
  string,
  { benefits?: string; documents?: string }
>;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getCatalogItemBySlug(slug);
  if (!item) {
    return { title: "Scheme Not Found — EligiBharat" };
  }
  return {
    title: `${item.name} — EligiBharat Directory`,
    description:
      item.summary ||
      `Official MyScheme directory listing for ${item.name}. Not an official government page.`,
  };
}

export default async function DirectoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getCatalogItemBySlug(slug);
  if (!item) {
    notFound();
  }
  const detail = DIRECTORY_DETAILS[item.slug];
  return (
    <DirectoryDetailClient
      item={item}
      benefits={detail?.benefits}
      documents={detail?.documents}
    />
  );
}
