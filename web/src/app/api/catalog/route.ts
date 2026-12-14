import { NextResponse } from "next/server";
import { searchCatalog } from "@/lib/catalogSearch";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const state = searchParams.get("state") ?? "all";
  const tag = searchParams.get("tag") ?? "all";
  const verifiedOnly = searchParams.get("verified") === "true";
  const page = parseInt(searchParams.get("page") ?? "1", 10) || 1;
  const limit = parseInt(searchParams.get("limit") ?? "24", 10) || 24;

  const result = searchCatalog({ q, state, tag, verifiedOnly, page, limit });
  return NextResponse.json(result);
}
