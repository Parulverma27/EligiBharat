import rawCatalog from "@/data/fullCatalog.json";

export interface CatalogItem {
  slug: string;
  name: string;
  level: "Central" | "State";
  state: string;
  tags: string[];
  summary: string;
  url: string;
  verified: boolean;
}

const CATALOG = rawCatalog as CatalogItem[];

const ALL_STATES: string[] = Array.from(
  new Set(CATALOG.map((item) => item.state).filter(Boolean))
).sort((a, b) => {
  if (a === "Central") return -1;
  if (b === "Central") return 1;
  return a.localeCompare(b);
});

const STOP_WORDS = new Set([
  "tell",
  "me",
  "about",
  "what",
  "is",
  "are",
  "the",
  "for",
  "in",
  "of",
  "a",
  "an",
  "to",
  "any",
  "schemes",
  "scheme",
  "yojana",
  "yojna",
  "show",
  "find",
  "list",
  "please",
  "give",
  "my",
  "i",
  "am",
  "want",
  "looking",
  "searching",
  "check",
  "eligible",
  "eligibility",
  "के",
  "बारे",
  "में",
  "बताएं",
  "योजना",
  "योजनाएं",
]);

export interface CatalogSearchOptions {
  q?: string;
  state?: string;
  tag?: string;
  verifiedOnly?: boolean;
  page?: number;
  limit?: number;
}

export interface CatalogSearchResult {
  totalCatalogCount: number;
  verifiedCount: number;
  totalMatched: number;
  page: number;
  limit: number;
  states: string[];
  items: CatalogItem[];
}

export function getCatalogItemBySlug(slug: string): CatalogItem | null {
  return CATALOG.find((i) => i.slug === slug) ?? null;
}

export function getCatalogStats() {
  return {
    totalCatalogCount: CATALOG.length,
    verifiedCount: CATALOG.filter((i) => i.verified).length,
    states: ALL_STATES,
  };
}

export function searchCatalog(options: CatalogSearchOptions): CatalogSearchResult {
  const q = (options.q ?? "").trim().toLowerCase();
  const state = (options.state ?? "all").trim();
  const tag = (options.tag ?? "all").trim().toLowerCase();
  const verifiedOnly = Boolean(options.verifiedOnly);
  const page = Math.max(1, options.page ?? 1);
  const limit = Math.min(60, Math.max(1, options.limit ?? 24));

  const tokens = q
    .split(/[\s,/?!]+/)
    .map((t) => t.trim())
    .filter((t) => t.length >= 2 && !STOP_WORDS.has(t));

  const scored: Array<{ item: CatalogItem; score: number }> = [];

  for (const item of CATALOG) {
    if (verifiedOnly && !item.verified) continue;
    if (state !== "all" && item.state.toLowerCase() !== state.toLowerCase()) {
      continue;
    }
    if (tag !== "all") {
      const hay = `${item.name} ${item.tags.join(" ")} ${item.summary}`.toLowerCase();
      if (!hay.includes(tag)) continue;
    }

    if (tokens.length === 0) {
      scored.push({ item, score: item.verified ? 10 : 1 });
      continue;
    }

    const nameLower = item.name.toLowerCase();
    const slugLower = item.slug.toLowerCase();
    const stateLower = item.state.toLowerCase();
    const tagsLower = item.tags.join(" ").toLowerCase();
    const summaryLower = item.summary.toLowerCase();

    let score = 0;
    let matchedTokens = 0;

    if (q.length >= 3 && (nameLower.includes(q) || slugLower === q)) {
      score += 40;
    }

    for (const tok of tokens) {
      let tokenHit = false;
      if (slugLower === tok || slugLower.includes(tok)) {
        score += 18;
        tokenHit = true;
      }
      if (nameLower.includes(tok)) {
        score += 15;
        tokenHit = true;
      }
      if (stateLower.includes(tok)) {
        score += 10;
        tokenHit = true;
      }
      if (tagsLower.includes(tok)) {
        score += 8;
        tokenHit = true;
      }
      if (summaryLower.includes(tok)) {
        score += 4;
        tokenHit = true;
      }
      if (tokenHit) matchedTokens += 1;
    }

    // Require all tokens to match when <= 2 tokens, or at least half for longer queries
    const minRequired =
      tokens.length <= 2 ? tokens.length : Math.ceil(tokens.length * 0.6);
    if (matchedTokens >= minRequired && score > 0) {
      if (item.verified) score += 3;
      scored.push({ item, score });
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return a.item.name.localeCompare(b.item.name);
  });

  const start = (page - 1) * limit;
  const items = scored.slice(start, start + limit).map((s) => s.item);

  return {
    totalCatalogCount: CATALOG.length,
    verifiedCount: CATALOG.filter((i) => i.verified).length,
    totalMatched: scored.length,
    page,
    limit,
    states: ALL_STATES,
    items,
  };
}
