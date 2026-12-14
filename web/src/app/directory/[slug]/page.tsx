import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryDetailClient } from "@/app/directory/[slug]/DirectoryDetailClient";
import { getCatalogItemBySlug } from "@/lib/catalogSearch";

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
  return <DirectoryDetailClient item={item} />;
}
