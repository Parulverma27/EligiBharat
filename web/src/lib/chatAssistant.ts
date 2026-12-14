import {
  evaluateAllSchemes,
  extractProfileFromText,
  pickNextQuestion,
} from "@/lib/checker";
import { STATUS_COPY, t } from "@/lib/copy";
import { SCHEME_EXPLANATIONS } from "@/lib/schemeExplain";
import { SCHEMES_DATA } from "@/lib/schemesData";
import type {
  Category,
  ChatTurnResponse,
  Language,
  SchemeRecord,
  UserProfile,
} from "@/types/scheme";

export interface QuickReplyOption {
  label: string;
  value: string;
}

const STATE_ABBREVIATIONS: Array<{ pattern: RegExp; state: string }> = [
  { pattern: /\bup\b/i, state: "Uttar Pradesh" },
  { pattern: /\bmp\b/i, state: "Madhya Pradesh" },
  { pattern: /\bhp\b/i, state: "Himachal Pradesh" },
  { pattern: /\buk\b/i, state: "Uttarakhand" },
  { pattern: /\bap\b/i, state: "Andhra Pradesh" },
  { pattern: /\btn\b/i, state: "Tamil Nadu" },
  { pattern: /\bwb\b/i, state: "West Bengal" },
  { pattern: /\bmh\b/i, state: "Maharashtra" },
  { pattern: /\brj\b/i, state: "Rajasthan" },
  { pattern: /\bgj\b/i, state: "Gujarat" },
  { pattern: /\bpb\b/i, state: "Punjab" },
  { pattern: /\bhr\b/i, state: "Haryana" },
  { pattern: /\b(?:jk|j&k)\b/i, state: "Jammu and Kashmir" },
  { pattern: /\bdel\b/i, state: "Delhi" },
];

const SCHEME_ALIASES: Record<string, string[]> = {
  "pm-kisan": ["pm kisan", "pm-kisan", "kisan samman", "पीएम किसान"],
  pmuy: ["ujjwala", "lpg", "gas cylinder", "उज्ज्वला"],
  pmmvy: ["matru vandana", "maternity", "pregnant", "मातृ वंदना"],
  ssy: ["sukanya", "samriddhi", "girl child savings", "सुकन्या"],
  apy: ["atal pension", "apy", "अटल पेंशन"],
  pmfby: ["fasal bima", "crop insurance", "फसल बीमा"],
  kcc: ["kisan credit", "kcc", "किसान क्रेडिट"],
  "psgs-deg": ["pragati", "btech scholarship", "technical degree", "प्रगति"],
  msssgc: ["single girl child", "cbse merit", "सिंगल गर्ल"],
  "nps-tsep": ["trader pension", "shopkeeper pension", "vyapari pension", "व्यापारी पेंशन"],
  dpswdwp: ["delhi widow", "women in distress", "दिल्ली विधवा"],
  cmenspy: ["ekal nari", "एकल नारी"],
  ignwps: ["indira gandhi widow", "national widow pension"],
  igndps: ["disability pension", "divyang pension", "दिव्यांग पेंशन"],
  oap: ["old age pension", "वृद्धावस्था पेंशन"],
  oapsp: ["punjab old age", "punjab pension"],
  mvspy: ["vriddhjan", "वृद्धजन"],
  rgkny: ["kisan nyay", "किसान न्याय"],
  kpy: ["kisan pension", "किसान पेंशन"],
  cmkry: ["krishi rinn", "कृषि ऋण"],
};

const YES_PATTERN =
  /^(?:yes|yeah|yep|yup|true|haan|han|ha|ji|ji haan|हाँ|हां|जी|जी हाँ|हैं)[.!?\s]*$/i;
const NO_PATTERN =
  /^(?:no|nope|nah|false|none|nahi|nahin|na|नहीं|नही|ना)[.!?\s]*$/i;

const GREETING_PATTERN =
  /^(?:hi+|hello+|hey+|namaste|namaskar|hlo|helo|good\s*(?:morning|afternoon|evening)|नमस्ते|नमस्कार|प्रणाम|हैलो|हेलो)[!.\s]*$/i;

const HELP_PATTERN =
  /(?:what can you do|how does this work|how to use|help me|कैसे काम|मदद करें|क्या कर सकते)/i;

export function findMentionedScheme(message: string): SchemeRecord | null {
  const lower = message.trim().toLowerCase();
  if (lower.length < 3) return null;

  // 1. Check exact slug or alias match
  for (const scheme of SCHEMES_DATA) {
    if (new RegExp(`\\b${scheme.slug.replace("-", "[-\\s]?")}\\b`, "i").test(lower)) {
      return scheme;
    }
    const aliases = SCHEME_ALIASES[scheme.slug];
    if (aliases && aliases.some((a) => lower.includes(a))) {
      return scheme;
    }
  }

  // 2. Check significant scheme name words
  for (const scheme of SCHEMES_DATA) {
    const cleanName = scheme.scheme.toLowerCase();
    if (lower.includes(cleanName)) {
      return scheme;
    }
  }

  return null;
}

export function extractSmartProfile(
  message: string,
  currentProfile: UserProfile,
  lastAskedField: string | null
): { profile: UserProfile; changedFields: string[] } {
  const updated = extractProfileFromText(message, currentProfile);
  const trimmed = message.trim();
  const lower = trimmed.toLowerCase();

  // 1. Context-aware short replies to the last asked question
  if (lastAskedField === "is_disabled") {
    if (YES_PATTERN.test(trimmed)) updated.is_disabled = true;
    else if (NO_PATTERN.test(trimmed)) updated.is_disabled = false;
  } else if (lastAskedField === "is_bpl") {
    if (YES_PATTERN.test(trimmed)) updated.is_bpl = true;
    else if (NO_PATTERN.test(trimmed)) updated.is_bpl = false;
  } else if (lastAskedField === "age") {
    const bareAge = trimmed.match(/^(\d{1,2})$/);
    if (bareAge?.[1]) {
      const n = parseInt(bareAge[1], 10);
      if (n >= 0 && n <= 110) updated.age = n;
    }
  } else if (lastAskedField === "annual_income_inr") {
    const bareNum = trimmed.match(/^₹?\s*([\d,]{1,9})$/);
    if (bareNum?.[1]) {
      const n = parseInt(bareNum[1].replace(/,/g, ""), 10);
      if (!Number.isNaN(n)) updated.annual_income_inr = n;
    }
  }

  // 2. Explicit negations for BPL and Disability anywhere in the sentence
  if (
    /\b(?:not\s+disabled|no\s+disability|non[- ]?disabled)\b/i.test(lower) ||
    trimmed.includes("दिव्यांग नहीं") ||
    trimmed.includes("विकलांग नहीं")
  ) {
    updated.is_disabled = false;
  }
  if (
    /\b(?:not\s+bpl|no\s+bpl|non[- ]?bpl|apl)\b/i.test(lower) ||
    trimmed.includes("बीपीएल नहीं") ||
    trimmed.includes("bpl नहीं")
  ) {
    updated.is_bpl = false;
  }

  // 3. Everyday / Hinglish age patterns ("i am 25", "25 saal", "25f", "25m")
  if (updated.age === currentProfile.age) {
    const ageHinglish =
      lower.match(/\b(?:i\s*am|i'm|im|age)\s*(\d{1,2})\b/) ??
      lower.match(/\b(\d{1,2})\s*(?:saal|sal|yr|yrs)\b/) ??
      lower.match(/\b(\d{1,2})([mf])\b/);
    if (ageHinglish?.[1]) {
      const n = parseInt(ageHinglish[1], 10);
      if (n >= 0 && n <= 110) {
        updated.age = n;
        if (ageHinglish[2] === "f") updated.gender = "female";
        if (ageHinglish[2] === "m") updated.gender = "male";
      }
    }
  }

  // 4. Everyday / Hinglish income ("50k", "50 thousand", "zero income", "income 0")
  const kMatch = lower.match(/\b(\d+(?:\.\d+)?)\s*(?:k|thousand|hazar|hazaar|हज़ार|हजार)\b/);
  if (kMatch?.[1]) {
    updated.annual_income_inr = Math.round(parseFloat(kMatch[1]) * 1000);
  } else if (
    /\b(?:no\s+income|zero\s+income|income\s*(?:is\s*)?0|0\s*income)\b/i.test(lower) ||
    trimmed.includes("आय 0") ||
    trimmed.includes("कोई आय नहीं")
  ) {
    updated.annual_income_inr = 0;
  } else {
    const lShort = lower.match(/\b(\d+(?:\.\d+)?)\s*l\b/);
    if (lShort?.[1]) {
      updated.annual_income_inr = Math.round(parseFloat(lShort[1]) * 100000);
    }
  }

  // 5. State abbreviations (UP, MP, HP, UK, TN, WB, etc.)
  if (updated.state === currentProfile.state) {
    for (const item of STATE_ABBREVIATIONS) {
      if (item.pattern.test(trimmed)) {
        updated.state = item.state;
        break;
      }
    }
  }

  // 6. Short category aliases
  const addCat = (c: Category) => {
    if (!updated.categories.includes(c)) updated.categories.push(c);
  };
  if (/\bgen\b/i.test(lower)) addCat("General");

  // Track what changed
  const changedFields: string[] = [];
  if (updated.age !== currentProfile.age && updated.age !== null) changedFields.push("age");
  if (updated.gender !== currentProfile.gender && updated.gender !== null) changedFields.push("gender");
  if (updated.state !== currentProfile.state && updated.state !== null) changedFields.push("state");
  if (
    updated.annual_income_inr !== currentProfile.annual_income_inr &&
    updated.annual_income_inr !== null
  ) {
    changedFields.push("annual_income_inr");
  }
  if (
    updated.categories.length !== currentProfile.categories.length ||
    updated.categories.some((c) => !currentProfile.categories.includes(c))
  ) {
    changedFields.push("categories");
  }
  if (updated.occupation !== currentProfile.occupation && updated.occupation !== null) {
    changedFields.push("occupation");
  }
  if (updated.is_bpl !== currentProfile.is_bpl && updated.is_bpl !== null) {
    changedFields.push("is_bpl");
  }
  if (updated.is_disabled !== currentProfile.is_disabled && updated.is_disabled !== null) {
    changedFields.push("is_disabled");
  }

  return { profile: updated, changedFields };
}

function formatUpdatedSummary(
  profile: UserProfile,
  changedFields: string[],
  language: Language
): string {
  const parts: string[] = [];
  for (const f of changedFields) {
    if (f === "age" && profile.age !== null) {
      parts.push(language === "hi" ? `आयु ${profile.age}` : `Age ${profile.age}`);
    } else if (f === "gender" && profile.gender) {
      const gMap = {
        male: language === "hi" ? "पुरुष" : "Male",
        female: language === "hi" ? "महिला" : "Female",
        transgender: language === "hi" ? "ट्रांसजेंडर" : "Transgender",
      };
      parts.push(gMap[profile.gender]);
    } else if (f === "state" && profile.state) {
      parts.push(profile.state);
    } else if (f === "annual_income_inr" && profile.annual_income_inr !== null) {
      const inc = profile.annual_income_inr.toLocaleString("en-IN");
      parts.push(language === "hi" ? `आय ₹${inc}` : `Income ₹${inc}`);
    } else if (f === "categories" && profile.categories.length > 0) {
      parts.push(profile.categories.join(", "));
    } else if (f === "occupation" && profile.occupation) {
      parts.push(profile.occupation);
    } else if (f === "is_bpl" && profile.is_bpl !== null) {
      parts.push(
        profile.is_bpl
          ? language === "hi"
            ? "बीपीएल: हाँ"
            : "BPL: Yes"
          : language === "hi"
            ? "बीपीएल: नहीं"
            : "BPL: No"
      );
    } else if (f === "is_disabled" && profile.is_disabled !== null) {
      parts.push(
        profile.is_disabled
          ? language === "hi"
            ? "दिव्यांगता: हाँ"
            : "Disability: Yes"
          : language === "hi"
            ? "दिव्यांगता: नहीं"
            : "Disability: No"
      );
    }
  }
  if (parts.length === 0) return "";
  return language === "hi"
    ? `प्रोफ़ाइल अपडेट हुई: **${parts.join(" • ")}**`
    : `Updated your profile: **${parts.join(" • ")}**`;
}

export function getQuickRepliesForField(
  field: string | null,
  language: Language
): QuickReplyOption[] {
  if (!field) return [];
  if (field === "is_disabled" || field === "is_bpl") {
    return language === "hi"
      ? [
          { label: "हाँ", value: "हाँ" },
          { label: "नहीं", value: "नहीं" },
        ]
      : [
          { label: "Yes", value: "Yes" },
          { label: "No", value: "No" },
        ];
  }
  if (field === "gender") {
    return language === "hi"
      ? [
          { label: "महिला", value: "महिला" },
          { label: "पुरुष", value: "पुरुष" },
          { label: "ट्रांसजेंडर", value: "ट्रांसजेंडर" },
        ]
      : [
          { label: "Female", value: "Female" },
          { label: "Male", value: "Male" },
          { label: "Transgender", value: "Transgender" },
        ];
  }
  if (field === "categories") {
    return ["General", "OBC", "SC", "ST", "EWS", "Minority"].map((c) => ({
      label: c,
      value: c,
    }));
  }
  if (field === "occupation") {
    return language === "hi"
      ? [
          { label: "किसान", value: "किसान" },
          { label: "छात्र", value: "छात्र" },
          { label: "मजदूर", value: "मजदूर" },
          { label: "दुकानदार", value: "दुकानदार" },
        ]
      : [
          { label: "Farmer", value: "Farmer" },
          { label: "Student", value: "Student" },
          { label: "Worker", value: "Worker" },
          { label: "Shop owner", value: "Shop owner" },
        ];
  }
  return [];
}

export function runSmartChatTurn(
  message: string,
  currentProfile: UserProfile,
  askedFields: string[],
  turnCount: number,
  preferredLang: Language
): ChatTurnResponse {
  const trimmed = message.trim();
  const hasDevanagari = /[\u0900-\u097F]/.test(trimmed);
  const language: Language = hasDevanagari ? "hi" : preferredLang;

  // Determine the field that was most recently asked
  const lastAskedField =
    askedFields.length > 0 ? askedFields[askedFields.length - 1] ?? null : null;

  const { profile, changedFields } = extractSmartProfile(
    trimmed,
    currentProfile,
    lastAskedField
  );

  const { counts, results } = evaluateAllSchemes(profile);
  const hasCoreFields =
    profile.age !== null &&
    Boolean(profile.state) &&
    profile.annual_income_inr !== null;

  // Pick next follow-up question (do NOT mark as asked on pure greetings)
  const isGreeting =
    GREETING_PATTERN.test(trimmed) && changedFields.length === 0;
  const isHelp = HELP_PATTERN.test(trimmed) && changedFields.length === 0;
  const mentionedScheme = findMentionedScheme(trimmed);

  const newAsked = [...askedFields];
  let nextField: string | null = null;
  let nextText: string | null = null;

  if (turnCount < 8) {
    const picked = pickNextQuestion(results, askedFields, language);
    nextField = picked.field;
    nextText = picked.text;
    if (!isGreeting && !isHelp && nextField && !newAsked.includes(nextField)) {
      newAsked.push(nextField);
    }
  }

  const matched = results.filter(
    (r) => r.status === "eligible" || r.status === "possibly_eligible"
  );

  const lines: string[] = [];

  // 1. Greeting intent
  if (isGreeting) {
    if (hasCoreFields) {
      lines.push(
        language === "hi"
          ? `नमस्ते! आपकी प्रोफ़ाइल के अनुसार अभी **${matched.length} योजनाएं** मेल खाती दिख रही हैं।`
          : `Namaste! Based on your profile, **${matched.length} schemes** currently look like a match.`
      );
      lines.push(
        language === "hi"
          ? "आप किसी खास योजना के बारे में पूछ सकते हैं (जैसे \"PM-KISAN\" या \"उज्ज्वला\"), या नीचे दिए अगले सवाल का जवाब दे सकते हैं।"
          : "You can ask about any scheme (e.g. \"Tell me about PM-KISAN\" or \"Ujjwala\"), or answer the follow-up question below."
      );
    } else {
      lines.push(
        language === "hi"
          ? "नमस्ते! मैं आपकी सरकारी योजना पात्रता जांचने में मदद कर सकता हूँ।"
          : "Namaste! I can help you check which government schemes may match you."
      );
      lines.push(
        language === "hi"
          ? "बस एक वाक्य में अपनी **आयु, राज्य और सालाना आय** बताएं (जैसे: \"मैं 25 साल की दिल्ली की छात्रा हूँ, आय 0\")।"
          : "Just tell me your **age, state, and yearly income** in one sentence (e.g. \"I am 25, female, from Delhi, income 0\")."
      );
    }
  }
  // 2. Help intent
  else if (isHelp) {
    lines.push(
      language === "hi"
        ? "आप यहाँ तीन आसान काम कर सकते हैं:\n• एक वाक्य में अपने बारे में बताएं — प्रोफ़ाइल अपने-आप भर जाएगी।\n• किसी भी योजना का नाम लिखकर उसकी जानकारी और अपनी पात्रता पूछें।\n• नीचे दिए छोटे जवाबों से बाकी जानकारी जोड़ें।"
        : "Here is what you can do here:\n• Describe yourself in one sentence — your profile updates automatically.\n• Ask about any scheme by name (like PM-KISAN, Ujjwala, or Atal Pension).\n• Answer follow-up questions with short replies like Yes, No, or a number."
    );
  }
  // 3. Specific scheme question
  else if (mentionedScheme) {
    const ev = results.find((r) => r.slug === mentionedScheme.slug);
    const explain = SCHEME_EXPLANATIONS[mentionedScheme.slug];
    if (changedFields.length > 0) {
      lines.push(formatUpdatedSummary(profile, changedFields, language));
    }
    lines.push(`**${mentionedScheme.scheme}**`);
    if (explain) {
      lines.push(t(explain, language));
    }
    if (ev) {
      if (!hasCoreFields) {
        lines.push(
          language === "hi"
            ? "आपकी पात्रता जांचने के लिए कृपया अपनी **आयु, राज्य और सालाना आय** बताएं।"
            : "Share your **age, state, and yearly income** so I can check your eligibility for this scheme."
        );
      } else {
        const label = t(STATUS_COPY[ev.status].label, language);
        const meaning = t(STATUS_COPY[ev.status].meaning, language);
        lines.push(
          language === "hi"
            ? `आपका नतीजा: **${label}** — ${meaning}`
            : `Your result: **${label}** — ${meaning}`
        );
        if (ev.failed.length > 0) {
          lines.push(
            language === "hi"
              ? `मेल न खाने का कारण: ${ev.failed[0]}`
              : `Why it did not match: ${ev.failed[0]}`
          );
        } else if (ev.missing.length > 0) {
          lines.push(
            language === "hi"
              ? `अभी यह जानकारी चाहिए: ${ev.missing.join(", ")}`
              : `Still needed: ${ev.missing.join(", ")}`
          );
        } else if (ev.caveats.length > 0) {
          lines.push(
            language === "hi"
              ? `आधिकारिक पेज पर जाँचें: ${ev.caveats[0]}`
              : `Check on official site: ${ev.caveats[0]}`
          );
        }
      }
      lines.push(
        language === "hi"
          ? `[योजना पेज खोलें](/schemes/${ev.slug}) • [आधिकारिक साइट](${ev.url})`
          : `[Open scheme page](/schemes/${ev.slug}) • [Official site](${ev.url})`
      );
    }
  }
  // 4. Profile updated or general eligibility response
  else {
    const updatedLine = formatUpdatedSummary(profile, changedFields, language);
    if (updatedLine) {
      lines.push(updatedLine);
    } else if (changedFields.length === 0) {
      lines.push(
        language === "hi"
          ? "मैं इसमें से कोई नई जानकारी नहीं पढ़ पाया। आप सीधे अपनी **आयु, राज्य, आय** या किसी **योजना का नाम** लिख सकते हैं।"
          : "I couldn't pick up a new detail from that message. Try sharing your **age, state, income**, or ask about a **scheme name**."
      );
    }

    if (!hasCoreFields) {
      const missingCore: string[] = [];
      if (profile.age === null) missingCore.push(language === "hi" ? "आयु" : "age");
      if (!profile.state) missingCore.push(language === "hi" ? "राज्य" : "state");
      if (profile.annual_income_inr === null) {
        missingCore.push(language === "hi" ? "सालाना आय" : "yearly income");
      }
      lines.push(
        language === "hi"
          ? `सभी 30 योजनाएं जांचने के लिए अभी **${missingCore.join(", ")}** बताएं।`
          : `To check all 30 schemes, please share your **${missingCore.join(", ")}**.`
      );
    } else if (matched.length > 0) {
      lines.push(
        language === "hi"
          ? `अभी **${matched.length} योजनाएं** मेल खाती हैं (${counts.eligible} ${t(STATUS_COPY.eligible.label, "hi")}, ${counts.possibly_eligible} ${t(STATUS_COPY.possibly_eligible.label, "hi")}):`
          : `You have **${matched.length} matching schemes** (${counts.eligible} ${t(STATUS_COPY.eligible.label, "en")}, ${counts.possibly_eligible} ${t(STATUS_COPY.possibly_eligible.label, "en")}):`
      );

      for (const r of matched.slice(0, 3)) {
        const badge = t(STATUS_COPY[r.status].label, language);
        const detailLink =
          language === "hi"
            ? `[विवरण](/schemes/${r.slug}) • [आधिकारिक साइट](${r.url})`
            : `[Details](/schemes/${r.slug}) • [Official site](${r.url})`;
        lines.push(`• **${r.scheme}** — ${badge} (${detailLink})`);
      }

      if (matched.length > 3) {
        lines.push(
          language === "hi"
            ? `बाकी ${matched.length - 3} योजनाएं दाईं ओर **योजना परिणाम** में देखें।`
            : `See the remaining ${matched.length - 3} in **Scheme Results** on the right.`
        );
      }
    } else {
      lines.push(
        language === "hi"
          ? "इन 30 योजनाओं में से अभी कोई मेल नहीं खाती। दाईं ओर **सभी 30 देखें** आज़माएं, या आय/राज्य बदलें।"
          : "None of the 30 schemes match right now. Try **Browse all 30** on the right, or update your income or state."
      );
    }
  }

  return {
    reply: lines.join("\n\n"),
    language,
    profile,
    asked_fields: newAsked,
    turn_count: turnCount + 1,
    next_question_field: nextField,
    next_question_text: nextText,
    counts,
    results,
  };
}
