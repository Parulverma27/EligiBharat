import { NextResponse } from "next/server";
import { searchCatalog } from "@/lib/catalogSearch";
import { findMentionedScheme, runSmartChatTurn } from "@/lib/chatAssistant";
import { EMPTY_PROFILE } from "@/lib/checker";
import type { Language, UserProfile } from "@/types/scheme";

const SHORT_REPLY_OR_GREETING =
  /^(?:hi+|hello+|hey+|namaste|namaskar|yes|no|yeah|nope|haan|nahi|हाँ|नहीं|\d{1,7})[!.\s]*$/i;

export async function POST(request: Request) {
  const body = (await request.json()) as {
    message?: string;
    profile?: Partial<UserProfile>;
    asked_fields?: string[];
    turn_count?: number;
    language?: Language;
  };

  const message = (body.message ?? "").trim();
  const profile: UserProfile = {
    ...EMPTY_PROFILE,
    ...(body.profile ?? {}),
    categories: body.profile?.categories ?? [],
  };

  const response = runSmartChatTurn(
    message,
    profile,
    body.asked_fields ?? [],
    body.turn_count ?? 0,
    body.language ?? "en"
  );

  // If the user asked about a scheme/topic not in our 40 verified checker schemes,
  // search the full 2,066-scheme official MyScheme directory server-side.
  const isVerifiedSchemeQuery = Boolean(findMentionedScheme(message));
  if (
    message.length >= 3 &&
    !isVerifiedSchemeQuery &&
    !SHORT_REPLY_OR_GREETING.test(message)
  ) {
    const catalogHit = searchCatalog({ q: message, limit: 3 });
    const extraMatches = catalogHit.items.filter(
      (item) => !response.reply.includes(item.name)
    );

    if (extraMatches.length > 0) {
      const lang = response.language;
      const dirLines: string[] = [
        lang === "hi"
          ? `संपूर्ण ${catalogHit.totalCatalogCount.toLocaleString("en-IN")} योजनाओं की आधिकारिक सूची से मिलते परिणाम (पात्रता myscheme.gov.in पर जाँचें):`
          : `From the full ${catalogHit.totalCatalogCount.toLocaleString("en-IN")}-scheme MyScheme directory (confirm eligibility on myscheme.gov.in):`,
      ];

      for (const item of extraMatches) {
        const loc =
          item.state === "Central"
            ? lang === "hi"
              ? "केंद्र सरकार"
              : "Central"
            : item.state;
        const linkPart = item.verified
          ? lang === "hi"
            ? `[विवरण](/schemes/${item.slug}) • [आधिकारिक साइट](${item.url})`
            : `[Details](/schemes/${item.slug}) • [Official site](${item.url})`
          : lang === "hi"
            ? `[आधिकारिक साइट](${item.url})`
            : `[Official site](${item.url})`;
        const snippet = item.summary ? ` — ${item.summary.slice(0, 120)}` : "";
        dirLines.push(`• ${item.name} (${loc})${snippet} (${linkPart})`);
      }

      dirLines.push(
        lang === "hi"
          ? `[सभी ${catalogHit.totalCatalogCount.toLocaleString("en-IN")} योजनाएं खोजें](/schemes)`
          : `[Search all ${catalogHit.totalCatalogCount.toLocaleString("en-IN")} schemes](/schemes)`
      );

      const dirBlock = dirLines.join("\n\n");
      const wasUnrecognized =
        response.reply.includes("couldn't pick up a new detail") ||
        response.reply.includes("कोई नई जानकारी नहीं पढ़ पाया");

      response.reply = wasUnrecognized
        ? dirBlock
        : `${response.reply}\n\n${dirBlock}`;
    }
  }

  return NextResponse.json(response);
}
