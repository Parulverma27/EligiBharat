import type { Gender, Language, SchemeRecord } from "@/types/scheme";

export interface SchemeRuleItem {
  key: string;
  labelEn: string;
  labelHi: string;
  valueEn: string;
  valueHi: string;
}

const GENDER_LABELS: Record<Gender, { en: string; hi: string }> = {
  male: { en: "Male", hi: "पुरुष" },
  female: { en: "Female", hi: "महिला" },
  transgender: { en: "Transgender", hi: "ट्रांसजेंडर" },
};

export function getSchemeRuleItems(scheme: SchemeRecord): SchemeRuleItem[] {
  const { rules, scope_state } = scheme;
  const items: SchemeRuleItem[] = [];

  if (scope_state) {
    items.push({
      key: "state",
      labelEn: "State / UT",
      labelHi: "राज्य / केंद्र शासित प्रदेश",
      valueEn: scope_state,
      valueHi: scope_state,
    });
  }

  if (rules.min_age !== null || rules.max_age !== null) {
    let valueEn = "";
    let valueHi = "";
    if (rules.min_age !== null && rules.max_age !== null) {
      valueEn = `${rules.min_age}–${rules.max_age} years`;
      valueHi = `${rules.min_age}–${rules.max_age} वर्ष`;
    } else if (rules.min_age !== null) {
      valueEn = `${rules.min_age}+ years`;
      valueHi = `${rules.min_age}+ वर्ष`;
    } else if (rules.max_age !== null) {
      valueEn = `Up to ${rules.max_age} years`;
      valueHi = `अधिकतम ${rules.max_age} वर्ष`;
    }
    items.push({
      key: "age",
      labelEn: "Age",
      labelHi: "आयु",
      valueEn,
      valueHi,
    });
  }

  if (rules.max_annual_income_inr !== null) {
    const formatted = `₹${rules.max_annual_income_inr.toLocaleString("en-IN")}`;
    items.push({
      key: "income",
      labelEn: "Annual Income Limit",
      labelHi: "वार्षिक आय सीमा",
      valueEn: `Up to ${formatted}`,
      valueHi: `अधिकतम ${formatted}`,
    });
  }

  if (rules.genders.length > 0) {
    items.push({
      key: "gender",
      labelEn: "Gender",
      labelHi: "लिंग",
      valueEn: rules.genders.map((g) => GENDER_LABELS[g].en).join(", "),
      valueHi: rules.genders.map((g) => GENDER_LABELS[g].hi).join(", "),
    });
  }

  if (rules.excluded_genders && rules.excluded_genders.length > 0) {
    items.push({
      key: "excluded_genders",
      labelEn: "Excluded Gender",
      labelHi: "अपात्र लिंग",
      valueEn: rules.excluded_genders
        .map((g) => GENDER_LABELS[g].en)
        .join(", "),
      valueHi: rules.excluded_genders
        .map((g) => GENDER_LABELS[g].hi)
        .join(", "),
    });
  }

  if (rules.social_categories.length > 0) {
    const cats = rules.social_categories.join(", ");
    items.push({
      key: "categories",
      labelEn: "Social Category",
      labelHi: "सामाजिक वर्ग",
      valueEn: cats,
      valueHi: cats,
    });
  }

  if (rules.requires_student) {
    items.push({
      key: "student",
      labelEn: "Student Status",
      labelHi: "छात्र स्थिति",
      valueEn: "Must be a student",
      valueHi: "छात्र होना अनिवार्य",
    });
  }

  if (rules.occupations.length > 0) {
    const occs = rules.occupations.join(", ");
    items.push({
      key: "occupation",
      labelEn: "Occupation",
      labelHi: "व्यवसाय",
      valueEn: occs,
      valueHi: occs,
    });
  }

  if (rules.requires_disability) {
    const pct = rules.min_disability_percent;
    items.push({
      key: "disability",
      labelEn: "Disability Requirement",
      labelHi: "दिव्यांगता शर्त",
      valueEn:
        pct !== null && pct !== undefined
          ? `Certified disability (${pct}% or more)`
          : "Certified disability required",
      valueHi:
        pct !== null && pct !== undefined
          ? `प्रमाणित दिव्यांगता (${pct}% या अधिक)`
          : "प्रमाणित दिव्यांगता अनिवार्य",
    });
  }

  if (rules.requires_bpl) {
    items.push({
      key: "bpl",
      labelEn: "BPL Requirement",
      labelHi: "BPL शर्त",
      valueEn: "Below Poverty Line (BPL) household",
      valueHi: "गरीबी रेखा से नीचे (BPL) परिवार",
    });
  }

  if (rules.education_stages && rules.education_stages.length > 0) {
    const stages = rules.education_stages
      .map((s) => s.replace(/_/g, " "))
      .join(", ");
    items.push({
      key: "education_stages",
      labelEn: "Education Stage",
      labelHi: "शिक्षा स्तर",
      valueEn: stages,
      valueHi: stages,
    });
  }

  if (rules.marital_statuses && rules.marital_statuses.length > 0) {
    const statuses = rules.marital_statuses.join(", ");
    items.push({
      key: "marital_statuses",
      labelEn: "Marital Status",
      labelHi: "वैवाहिक स्थिति",
      valueEn: statuses,
      valueHi: statuses,
    });
  }

  if (
    rules.max_land_hectares !== null &&
    rules.max_land_hectares !== undefined
  ) {
    items.push({
      key: "land",
      labelEn: "Land Limit",
      labelHi: "भूमि सीमा",
      valueEn: `Up to ${rules.max_land_hectares} hectares`,
      valueHi: `अधिकतम ${rules.max_land_hectares} हेक्टेयर`,
    });
  }

  if (rules.excludes_govt_employee) {
    items.push({
      key: "excludes_govt_employee",
      labelEn: "Exclusion",
      labelHi: "अपात्रता",
      valueEn: "Government / PSU employees are excluded",
      valueHi: "सरकारी / PSU कर्मचारी पात्र नहीं हैं",
    });
  }

  if (rules.excludes_income_tax_payer) {
    items.push({
      key: "excludes_income_tax_payer",
      labelEn: "Exclusion",
      labelHi: "अपात्रता",
      valueEn: "Income tax payers are excluded",
      valueHi: "आयकर दाता पात्र नहीं हैं",
    });
  }

  return items;
}

export function getSchemeSummarySentence(
  scheme: SchemeRecord,
  language: Language = "en"
): string {
  const items = getSchemeRuleItems(scheme);
  const scope = scheme.scope_state
    ? scheme.scope_state
    : language === "hi"
      ? "संपूर्ण भारत"
      : "All India";

  if (items.length === 0) {
    return language === "hi"
      ? `${scheme.scheme} (${scope}) की पात्रता शर्तें और आधिकारिक myscheme.gov.in लिंक देखें।`
      : `Check eligibility rules and official myscheme.gov.in details for ${scheme.scheme} (${scope}).`;
  }

  const highlights = items
    .slice(0, 4)
    .map((item) =>
      language === "hi"
        ? `${item.labelHi}: ${item.valueHi}`
        : `${item.labelEn}: ${item.valueEn}`
    )
    .join(" • ");

  return language === "hi"
    ? `${scheme.scheme} — ${highlights}।`
    : `${scheme.scheme} — ${highlights}.`;
}
