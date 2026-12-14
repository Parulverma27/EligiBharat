"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ClipboardList,
  FileText,
  HelpCircle,
  Landmark,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSession } from "@/components/SessionProvider";
import { checkScheme } from "@/lib/checker";
import { BROWSE_COPY, STATUS_COPY, t } from "@/lib/copy";
import { getSchemeRuleItems } from "@/lib/schemeCopy";
import { getSchemeExplanation } from "@/lib/schemeExplain";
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
  housing: {
    en: "Housing",
    hi: "आवास",
    pillBg: "bg-[#FEF3C7]",
    pillText: "text-[#78350F]",
  },
  livelihood_loans: {
    en: "Livelihood & Loans",
    hi: "आजीविका एवं ऋण",
    pillBg: "bg-[#E0E7FF]",
    pillText: "text-[#3730A3]",
  },
  disability: {
    en: "Disability",
    hi: "दिव्यांग सहायता",
    pillBg: "bg-[#CCFBF1]",
    pillText: "text-[#115E59]",
  },
};

const STATUS_STYLE: Record<
  EligibilityStatus,
  {
    boxClass: string;
    pillClass: string;
  }
> = {
  eligible: {
    boxClass: "border-emerald-200 bg-emerald-50 text-emerald-950",
    pillClass: "border-[#9CE0AF] bg-[#D1F2D9] text-emerald-900",
  },
  possibly_eligible: {
    boxClass: "border-amber-200 bg-[#FFF8EB] text-amber-950",
    pillClass: "border-[#F7D38B] bg-[#FDECC8] text-amber-900",
  },
  need_more_info: {
    boxClass: "border-blue-200 bg-blue-50 text-blue-950",
    pillClass: "border-[#B3D2F5] bg-[#DCEBFA] text-blue-900",
  },
  not_eligible: {
    boxClass: "border-rose-200 bg-rose-50 text-rose-950",
    pillClass: "border-[#F4B8B1] bg-[#FADCD9] text-rose-900",
  },
};

export interface SchemeDetailClientProps {
  scheme: SchemeRecord;
  benefits?: string;
  documents?: string;
}

export function SchemeDetailClient({
  scheme,
  benefits,
  documents,
}: SchemeDetailClientProps) {
  const { language, setLanguage, profile } = useSession();

  const ruleItems = useMemo(() => getSchemeRuleItems(scheme), [scheme]);
  const explanation = useMemo(() => getSchemeExplanation(scheme), [scheme]);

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
        {/* Back links */}
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#132F5B] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>
              {language === "hi" ? "होम चेकर पर वापस जाएं" : "Back to Checker"}
            </span>
          </Link>
          <Link
            href="/schemes"
            className="text-xs font-bold text-slate-600 hover:text-[#132F5B] hover:underline"
          >
            {language === "hi" ? "सभी 30 योजनाएं देखें" : "Browse all 30 schemes"}
          </Link>
        </div>

        {/* 1. Name, Category, State or All India */}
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
                    ? "संपूर्ण भारत (केंद्र सरकार)"
                    : "All India (Central Government)"}
              </span>
            </span>
          </div>

          <h1 className="mt-4 font-serif text-2xl font-extrabold text-[#0F2749] sm:text-3xl">
            {scheme.scheme}
          </h1>

          {/* 2. In short / संक्षेप में */}
          <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#132F5B]">
              {language === "hi" ? "संक्षेप में" : "In short"}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-800 sm:text-base">
              {t(explanation, language)}
            </p>
          </div>
        </section>

        {/* 3. Who it is usually for / आम तौर पर किसके लिए */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-[#132F5B]" />
            <h2 className="font-serif text-xl font-extrabold text-[#0F2749]">
              {language === "hi"
                ? "आम तौर पर किसके लिए"
                : "Who it is usually for"}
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
                ? "नीचे दी गई शर्तें और आधिकारिक myscheme.gov.in पेज पढ़ें।"
                : "Check the additional conditions below and the official myscheme.gov.in page."}
            </p>
          )}

          {(scheme.rules.other_conditions.length > 0 ||
            scheme.rules.exclusions.length > 0) && (
            <div className="mt-5 space-y-3 rounded-xl border border-amber-200 bg-[#FFF8EB] p-4 text-xs sm:text-sm">
              {scheme.rules.other_conditions.length > 0 && (
                <div>
                  <h3 className="font-serif font-extrabold text-amber-950">
                    {language === "hi"
                      ? "अतिरिक्त शर्तें (आधिकारिक साइट पर जाँचें)"
                      : "Extra conditions to check on the official page"}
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
                    {language === "hi"
                      ? "कौन आवेदन नहीं कर सकता"
                      : "Who may not qualify"}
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

        {/* 4. Official Benefits & Documents from MyScheme CSV */}
        {(benefits || documents) && (
          <section className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {benefits && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-serif text-lg font-extrabold text-[#0F2749]">
                  {language === "hi"
                    ? "मुख्य लाभ (MyScheme से)"
                    : "Benefits (from MyScheme)"}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {benefits}
                </p>
              </div>
            )}
            {documents && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h2 className="font-serif text-lg font-extrabold text-[#0F2749]">
                  {language === "hi"
                    ? "आवश्यक दस्तावेज़ (MyScheme से)"
                    : "Documents usually asked for"}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                  {documents}
                </p>
              </div>
            )}
          </section>
        )}

        <p className="text-right text-xs font-medium text-slate-500">
          {language === "hi"
            ? "नियम अंतिम जाँच: दिसंबर 2026 (स्रोत: myscheme.gov.in)"
            : "Rules last checked: Dec 2026 (source: myscheme.gov.in)"}
        </p>

        {/* 5. Your result / आपका नतीजा */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl font-extrabold text-[#0F2749]">
            {language === "hi" ? "आपका नतीजा" : "Your result"}
          </h2>

          {!evaluation ? (
            <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-5 text-sm text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-extrabold text-slate-700">
                <HelpCircle className="h-3.5 w-3.5 text-slate-500" />
                <span>{t(BROWSE_COPY.notCheckedYet, language)}</span>
              </span>
              <p className="mt-3 font-medium text-slate-700">
                {t(BROWSE_COPY.notCheckedBanner, language)}
              </p>
              <Link
                href="/"
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#132F5B] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F2749] transition"
              >
                <span>
                  {language === "hi"
                    ? "होम पर अपनी जानकारी भरें"
                    : "Fill your details on Home"}
                </span>
              </Link>
            </div>
          ) : (
            <div
              className={`mt-4 space-y-3 rounded-xl border p-5 ${STATUS_STYLE[evaluation.status].boxClass}`}
            >
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-extrabold ${STATUS_STYLE[evaluation.status].pillClass}`}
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
                  <span>{t(STATUS_COPY[evaluation.status].label, language)}</span>
                </span>
                <span className="text-xs font-semibold">
                  {t(STATUS_COPY[evaluation.status].meaning, language)}
                </span>
              </div>

              {evaluation.passed.length > 0 && (
                <div className="text-xs sm:text-sm">
                  <strong>{language === "hi" ? "पास:" : "Passed:"}</strong>{" "}
                  {evaluation.passed.join(" • ")}
                </div>
              )}

              {evaluation.failed.length > 0 && (
                <div className="text-xs sm:text-sm text-rose-900">
                  <strong>{language === "hi" ? "असफल:" : "Failed:"}</strong>{" "}
                  {evaluation.failed.join(" • ")}
                </div>
              )}

              {evaluation.missing.length > 0 && (
                <div className="text-xs sm:text-sm text-blue-900">
                  <strong>
                    {language === "hi" ? "अभी और जानकारी:" : "Still needed:"}
                  </strong>{" "}
                  {evaluation.missing.join(", ")}
                </div>
              )}

              {evaluation.caveats.length > 0 && (
                <div className="text-xs sm:text-sm">
                  <strong>
                    {language === "hi"
                      ? "आधिकारिक पृष्ठ पर जाँचें:"
                      : "Check on the official page:"}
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

        {/* 5. What you should do next / अब क्या करें */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-[#132F5B]" />
            <h2 className="font-serif text-xl font-extrabold text-[#0F2749]">
              {language === "hi" ? "अब क्या करें" : "What you should do next"}
            </h2>
          </div>

          <ol className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              {
                num: "1",
                en: "Read this page and check the extra conditions above.",
                hi: "इस पेज और ऊपर दी गई अतिरिक्त शर्तों को ध्यान से पढ़ें।",
              },
              {
                num: "2",
                en: "Open the official myscheme.gov.in page using the button below.",
                hi: "नीचे दिए बटन से आधिकारिक myscheme.gov.in पेज खोलें।",
              },
              {
                num: "3",
                en: "Keep the documents listed on the official page ready and apply there.",
                hi: "आधिकारिक पेज पर बताए गए कागज़ तैयार रखें और वहीं आवेदन करें।",
              },
            ].map((step) => (
              <li
                key={step.num}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 text-xs sm:text-sm text-slate-700"
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#132F5B] text-xs font-extrabold text-white">
                  {step.num}
                </span>
                <span className="font-medium leading-snug">
                  {language === "hi" ? step.hi : step.en}
                </span>
              </li>
            ))}
          </ol>

          <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200 bg-[#FFF8EB] p-4 text-xs sm:text-sm text-amber-950">
            <FileText className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
            <p className="font-medium leading-relaxed">
              {language === "hi"
                ? "अक्सर मांगे जाने वाले कागज़: आधार, बैंक पासबुक, आय या बीपीएल प्रमाण, और अगर योजना माँगती है तो जाति प्रमाण पत्र। आखिरी बात आधिकारिक पेज की है।"
                : "Common papers people are asked for: Aadhaar, bank passbook, income or BPL proof, caste certificate if the scheme needs it. The official page is the last word."}
            </p>
          </div>

          {/* 6. Large Navy Official Button */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={scheme.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#132F5B] px-7 py-3.5 text-sm font-extrabold text-white shadow-md hover:bg-[#0F2749] transition"
            >
              <span>
                {language === "hi"
                  ? "myscheme.gov.in पर आधिकारिक पेज खोलें"
                  : "Open Official Page on myscheme.gov.in"}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0F2749] hover:bg-slate-50 transition"
            >
              <span>
                {language === "hi" ? "अपनी पात्रता जाँचें" : "Check Your Eligibility"}
              </span>
            </Link>
          </div>
        </section>
      </main>

      <Footer language={language} />
    </div>
  );
}
