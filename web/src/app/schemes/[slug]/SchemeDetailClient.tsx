"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  HelpCircle,
  Landmark,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSession } from "@/components/SessionProvider";
import { checkScheme } from "@/lib/checker";
import { getSchemeRuleItems } from "@/lib/schemeCopy";
import { SCHEMES_DATA } from "@/lib/schemesData";
import type {
  EligibilityStatus,
  SchemeGroup,
  SchemeRecord,
} from "@/types/scheme";

const GROUP_LABELS: Record<
  SchemeGroup,
  { en: string; hi: string; pillBg: string; pillText: string }
> = {
  pension: {
    en: "Pension",
    hi: "पेंशन",
    pillBg: "bg-[#E6E6FA]",
    pillText: "text-[#312E81]",
  },
  scholarship: {
    en: "Scholarship",
    hi: "छात्रवृत्ति",
    pillBg: "bg-[#DBEAFE]",
    pillText: "text-[#1E3A8A]",
  },
  farmer: {
    en: "Farmer",
    hi: "किसान",
    pillBg: "bg-[#DCFCE7]",
    pillText: "text-[#14532D]",
  },
  women_family: {
    en: "Women & Family",
    hi: "महिला एवं परिवार",
    pillBg: "bg-[#FCE7F3]",
    pillText: "text-[#831843]",
  },
};

const STATUS_META: Record<
  EligibilityStatus,
  {
    labelEn: string;
    labelHi: string;
    boxClass: string;
    pillClass: string;
  }
> = {
  eligible: {
    labelEn: "Eligible",
    labelHi: "पात्र",
    boxClass: "border-emerald-200 bg-emerald-50 text-emerald-950",
    pillClass: "border-[#9CE0AF] bg-[#D1F2D9] text-emerald-900",
  },
  possibly_eligible: {
    labelEn: "Possibly Eligible",
    labelHi: "संभावित पात्र",
    boxClass: "border-amber-200 bg-[#FFF8EB] text-amber-950",
    pillClass: "border-[#F7D38B] bg-[#FDECC8] text-amber-900",
  },
  need_more_info: {
    labelEn: "Need More Info",
    labelHi: "जानकारी अधूरी",
    boxClass: "border-blue-200 bg-blue-50 text-blue-950",
    pillClass: "border-[#B3D2F5] bg-[#DCEBFA] text-blue-900",
  },
  not_eligible: {
    labelEn: "Not Eligible",
    labelHi: "अपात्र",
    boxClass: "border-rose-200 bg-rose-50 text-rose-950",
    pillClass: "border-[#F4B8B1] bg-[#FADCD9] text-rose-900",
  },
};

export interface SchemeDetailClientProps {
  scheme: SchemeRecord;
}

export function SchemeDetailClient({ scheme }: SchemeDetailClientProps) {
  const { language, setLanguage, profile } = useSession();

  const ruleItems = useMemo(() => getSchemeRuleItems(scheme), [scheme]);
  const hasCoreProfile =
    profile.age !== null ||
    Boolean(profile.state) ||
    profile.annual_income_inr !== null;

  const evaluation = useMemo(() => {
    if (!hasCoreProfile) return null;
    return checkScheme(profile, scheme.rules, scheme.scope_state, true);
  }, [hasCoreProfile, profile, scheme]);

  const groupMeta = GROUP_LABELS[scheme.group] ?? GROUP_LABELS.pension;

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3F9]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        totalSchemes={SCHEMES_DATA.length}
      />

      <main
        id="workspace"
        className="mx-auto w-full max-w-[1000px] flex-1 space-y-6 px-4 py-8 sm:px-6"
      >
        {/* Back link */}
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#132F5B] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              {language === "hi"
                ? "सभी योजनाओं पर वापस जाएं"
                : "Back to Eligibility Checker"}
            </span>
          </Link>
        </div>

        {/* Header Card */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold ${groupMeta.pillBg} ${groupMeta.pillText}`}
            >
              {language === "hi" ? groupMeta.hi : groupMeta.en}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-700">
              <Landmark className="h-3.5 w-3.5 text-[#132F5B]" />
              <span>
                {scheme.scope_state
                  ? scheme.scope_state
                  : language === "hi"
                    ? "केंद्र सरकार"
                    : "Central Government"}
              </span>
            </span>
          </div>

          <h1 className="mt-4 font-serif text-2xl font-extrabold text-[#0F2749] sm:text-3xl">
            {scheme.scheme}
          </h1>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <a
              href={scheme.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#132F5B] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#0F2749] transition sm:text-sm"
            >
              <span>
                {language === "hi"
                  ? "myscheme.gov.in पर आधिकारिक विवरण देखें"
                  : "Verify on myscheme.gov.in"}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-[#0F2749] hover:bg-slate-50 transition sm:text-sm"
            >
              <span>
                {language === "hi" ? "प्रोफ़ाइल संपादित करें" : "Edit Your Profile"}
              </span>
            </Link>
          </div>
        </section>

        {/* Section 1: Who it is for */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#132F5B]" />
            <h2 className="font-serif text-xl font-extrabold text-[#0F2749]">
              {language === "hi" ? "यह योजना किसके लिए है" : "Who it is for"}
            </h2>
          </div>

          {ruleItems.length > 0 ? (
            <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ruleItems.map((item) => (
                <div
                  key={item.key}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                >
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                    {language === "hi" ? item.labelHi : item.labelEn}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[#0F2749]">
                    {language === "hi" ? item.valueHi : item.valueEn}
                  </dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 text-sm text-slate-600">
              {language === "hi"
                ? "इस योजना के लिए कोई विशिष्ट जनसांख्यिकीय सीमा दर्ज नहीं है। नीचे दी गई अतिरिक्त शर्तें और आधिकारिक पोर्टल देखें।"
                : "No specific demographic cutoffs are recorded in the structured rules. Review the additional conditions below and on myscheme.gov.in."}
            </p>
          )}

          {(scheme.rules.other_conditions.length > 0 ||
            scheme.rules.exclusions.length > 0) && (
            <div className="mt-5 space-y-3 rounded-xl border border-amber-200 bg-[#FFF8EB] p-4 text-xs sm:text-sm">
              {scheme.rules.other_conditions.length > 0 && (
                <div>
                  <h3 className="font-serif font-extrabold text-amber-950">
                    {language === "hi"
                      ? "अतिरिक्त शर्तें (आधिकारिक पोर्टल पर जांचें)"
                      : "Additional conditions to verify"}
                  </h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-amber-950">
                    {scheme.rules.other_conditions.map((cond, idx) => (
                      <li key={idx}>{cond}</li>
                    ))}
                  </ul>
                </div>
              )}

              {scheme.rules.exclusions.length > 0 && (
                <div>
                  <h3 className="font-serif font-extrabold text-rose-950">
                    {language === "hi" ? "अपात्रता शर्तें" : "Exclusions"}
                  </h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-rose-950">
                    {scheme.rules.exclusions.map((ex, idx) => (
                      <li key={idx}>{ex}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Section 2: Your Result */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl font-extrabold text-[#0F2749]">
            {language === "hi" ? "आपका परिणाम" : "Your result"}
          </h2>

          {!evaluation ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-700">
              <p className="font-bold text-[#0F2749]">
                {language === "hi"
                  ? "अपना व्यक्तिगत परिणाम देखने के लिए आयु, राज्य या आय जोड़ें।"
                  : "Add age, state, or income on the checker page to see your personalized result."}
              </p>
              <Link
                href="/"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#132F5B] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F2749] transition"
              >
                <span>
                  {language === "hi" ? "प्रोफ़ाइल भरें" : "Go to Checker"}
                </span>
              </Link>
            </div>
          ) : (
            <div
              className={`mt-4 space-y-3 rounded-xl border p-5 ${STATUS_META[evaluation.status].boxClass}`}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold ${STATUS_META[evaluation.status].pillClass}`}
                >
                  {evaluation.status === "eligible" && (
                    <CheckCircle2 className="h-4 w-4 fill-emerald-700 text-white" />
                  )}
                  {evaluation.status === "possibly_eligible" && (
                    <AlertCircle className="h-4 w-4 fill-amber-600 text-white" />
                  )}
                  {evaluation.status === "need_more_info" && (
                    <HelpCircle className="h-4 w-4 fill-blue-600 text-white" />
                  )}
                  {evaluation.status === "not_eligible" && (
                    <XCircle className="h-4 w-4 fill-rose-600 text-white" />
                  )}
                  <span>
                    {language === "hi"
                      ? STATUS_META[evaluation.status].labelHi
                      : STATUS_META[evaluation.status].labelEn}
                  </span>
                </span>
              </div>

              {evaluation.passed.length > 0 && (
                <div className="text-xs sm:text-sm">
                  <strong>{language === "hi" ? "पूर्ण नियम:" : "Passed:"}</strong>{" "}
                  {evaluation.passed.join(" • ")}
                </div>
              )}

              {evaluation.failed.length > 0 && (
                <div className="text-xs sm:text-sm text-rose-900">
                  <strong>
                    {language === "hi" ? "अपूर्ण नियम:" : "Failed:"}
                  </strong>{" "}
                  {evaluation.failed.join(" • ")}
                </div>
              )}

              {evaluation.missing.length > 0 && (
                <div className="text-xs sm:text-sm text-blue-900">
                  <strong>
                    {language === "hi"
                      ? "आवश्यक जानकारी:"
                      : "Missing profile facts:"}
                  </strong>{" "}
                  {evaluation.missing.join(", ")}
                </div>
              )}

              {evaluation.caveats.length > 0 && (
                <div className="text-xs sm:text-sm">
                  <strong>
                    {language === "hi"
                      ? "पोर्टल पर सत्यापित करने योग्य शर्तें:"
                      : "Caveats to verify on official portal:"}
                  </strong>
                  <ul className="mt-1 list-disc space-y-0.5 pl-5">
                    {evaluation.caveats.map((c, idx) => (
                      <li key={idx}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <Footer language={language} />
    </div>
  );
}
