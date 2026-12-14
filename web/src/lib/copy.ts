import type { EligibilityStatus, Language, SchemeGroup } from "@/types/scheme";

export interface BiText {
  en: string;
  hi: string;
}

export function t(text: BiText, language: Language): string {
  return language === "hi" ? text.hi : text.en;
}

export const HERO_COPY = {
  eyebrow: {
    en: "Free helper · English and Hindi",
    hi: "मुफ्त मदद · अंग्रेज़ी और हिंदी",
  },
  headlineLine1: {
    en: "See which government schemes",
    hi: "देखें कि आपके लिए कौन-सी",
  },
  headlineLine2: {
    en: "may be for you",
    hi: "सरकारी योजनाएं हो सकती हैं",
  },
  subtitle: {
    en: "Answer a few questions. We show matching schemes, why they matched, and the official page to apply. We are not a government office.",
    hi: "कुछ सवालों के जवाब दें। हम मिलती-जुलती योजनाएं, कारण, और आवेदन की आधिकारिक साइट दिखाते हैं। हम सरकारी दफ्तर नहीं हैं।",
  },
  pillBilingual: {
    en: "English and Hindi",
    hi: "अंग्रेज़ी और हिंदी",
  },
  pillNoAadhaar: {
    en: "We do not take Aadhaar",
    hi: "आधार नंबर नहीं लेते",
  },
  pillOfficial: {
    en: "Check on myscheme.gov.in",
    hi: "myscheme.gov.in पर जाँचें",
  },
  cta: {
    en: "Start",
    hi: "शुरू करें",
  },
} as const;

export const HOW_TO_STEPS: Array<{
  num: string;
  title: BiText;
  body: BiText;
}> = [
  {
    num: "1",
    title: {
      en: "Tell us about you",
      hi: "अपने बारे में बताएं",
    },
    body: {
      en: "Add age, state, and income — or write one simple sentence in chat.",
      hi: "उम्र, राज्य और आय भरें — या चैट में एक आसान वाक्य लिखें।",
    },
  },
  {
    num: "2",
    title: {
      en: "See matching schemes",
      hi: "मिलती योजनाएं देखें",
    },
    body: {
      en: "Green = looks eligible, yellow = check extra conditions, blue = we need one more fact.",
      hi: "हरा = पात्र दिखते हैं, पीला = और शर्तें जाँचें, नीला = एक जानकारी और चाहिए।",
    },
  },
  {
    num: "3",
    title: {
      en: "Open the official page",
      hi: "आधिकारिक पेज खोलें",
    },
    body: {
      en: "Read the official myscheme.gov.in page and apply there. EligiBharat does not submit the form.",
      hi: "आधिकारिक myscheme.gov.in पेज पढ़ें और वहीं आवेदन करें। EligiBharat फ़ॉर्म जमा नहीं करता।",
    },
  },
];

export const STATUS_COPY: Record<
  EligibilityStatus,
  { label: BiText; meaning: BiText }
> = {
  eligible: {
    label: {
      en: "Looks eligible",
      hi: "पात्र दिखते हैं",
    },
    meaning: {
      en: "You match the rules we can check. Still confirm on the official site.",
      hi: "जो नियम हम जाँच सकते हैं, वे पूरे हैं। फिर भी आधिकारिक साइट पर पक्का करें।",
    },
  },
  possibly_eligible: {
    label: {
      en: "Check extra conditions",
      hi: "और शर्तें जाँचें",
    },
    meaning: {
      en: "Main rules match. Some conditions we cannot check here.",
      hi: "मुख्य नियम पूरे हैं। कुछ शर्तें यहाँ नहीं जाँच सकते।",
    },
  },
  need_more_info: {
    label: {
      en: "Need one more fact",
      hi: "एक जानकारी और चाहिए",
    },
    meaning: {
      en: "Fill the missing field. We do not guess.",
      hi: "खाली जगह भरें। हम अंदाज़ा नहीं लगाते।",
    },
  },
  not_eligible: {
    label: {
      en: "Does not match",
      hi: "मेल नहीं खाती",
    },
    meaning: {
      en: "At least one rule does not match.",
      hi: "कम से कम एक नियम नहीं मिला।",
    },
  },
};

export const GROUP_SUPPORT_COPY: Record<SchemeGroup, BiText> = {
  pension: {
    en: "Support type: Pension & insurance",
    hi: "सहायता प्रकार: पेंशन एवं बीमा",
  },
  scholarship: {
    en: "Support type: Scholarship",
    hi: "सहायता प्रकार: छात्रवृत्ति",
  },
  farmer: {
    en: "Support type: Farmer support",
    hi: "सहायता प्रकार: किसान सहायता",
  },
  women_family: {
    en: "Support type: Women and family",
    hi: "सहायता प्रकार: महिला एवं परिवार",
  },
  housing: {
    en: "Support type: Housing",
    hi: "सहायता प्रकार: आवास",
  },
  livelihood_loans: {
    en: "Support type: Livelihood, skills & loans",
    hi: "सहायता प्रकार: आजीविका, कौशल एवं ऋण",
  },
  disability: {
    en: "Support type: Disability support",
    hi: "सहायता प्रकार: दिव्यांग सहायता",
  },
};

export const TRUST_TIER_COPY = {
  benchmarked: {
    en: "Tested (90-case)",
    hi: "परीक्षित (90-केस)",
  },
  reviewed: {
    en: "Reviewed",
    hi: "समीक्षित",
  },
};

export const BROWSE_COPY = {
  myMatches: { en: "My matches", hi: "मेरी योजनाएं" },
  browseAll: { en: "Browse all 80", hi: "सभी 80 देखें" },
  notCheckedYet: { en: "Not checked yet", hi: "अभी जाँच नहीं हुई" },
  notCheckedBanner: {
    en: "Add age, state, and income to see which of these may be yours.",
    hi: "आयु, राज्य और आय डालें, फिर पता चलेगा इनमें से कौन-सी आपके काम की हो सकती है।",
  },
  notCheckedCardCallout: {
    en: "Fill age, state, and income to see if you match.",
    hi: "जाँचने के लिए आयु, राज्य और आय भरें।",
  },
  glossaryTitle: {
    en: "What these colours mean",
    hi: "ये रंग क्या मतलब रखते हैं",
  },
} as const;

export const CHAT_COPY = {
  emptyTitle: {
    en: "Ask in one sentence",
    hi: "एक वाक्य में पूछें",
  },
  exampleLine: {
    en: "Example: I am 68, a widow, live in Rajasthan, and my yearly income is about ₹36,000.",
    hi: "उदाहरण: मेरी उम्र 68 है, मैं विधवा हूँ, राजस्थान में रहती हूँ, साल की आय करीब 36,000 रुपये है।",
  },
} as const;

export const FOOTER_COPY = {
  noAadhaarLine: {
    en: "We do not collect Aadhaar. We do not file your application.",
    hi: "हम आधार नहीं लेते। हम आपका आवेदन नहीं भरते।",
  },
} as const;
