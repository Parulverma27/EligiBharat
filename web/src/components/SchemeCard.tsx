"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Landmark,
  PlusCircle,
  XCircle,
} from "lucide-react";
import { useSession } from "@/components/SessionProvider";
import {
  BROWSE_COPY,
  GROUP_SUPPORT_COPY,
  STATUS_COPY,
  TRUST_TIER_COPY,
  t,
} from "@/lib/copy";
import { SCHEMES_DATA } from "@/lib/schemesData";
import type {
  CheckerEvaluation,
  EligibilityStatus,
  Language,
  SchemeGroup,
} from "@/types/scheme";

export interface SchemeCardProps {
  evaluation: CheckerEvaluation;
  language: Language;
  browseOnly?: boolean;
  matchedMembers?: string[];
}

const STATUS_STYLE: Record<
  EligibilityStatus,
  {
    pillBg: string;
    pillText: string;
    calloutBg: string;
    calloutText: string;
  }
> = {
  eligible: {
    pillBg: "bg-[#D1F2D9] border-[#9CE0AF]",
    pillText: "text-emerald-900",
    calloutBg: "bg-[#E5F6EB] border-[#BCE8C8]",
    calloutText: "text-emerald-950",
  },
  possibly_eligible: {
    pillBg: "bg-[#FDECC8] border-[#F7D38B]",
    pillText: "text-amber-900",
    calloutBg: "bg-[#FEF6E4] border-[#F7D38B]",
    calloutText: "text-amber-950",
  },
  need_more_info: {
    pillBg: "bg-[#DCEBFA] border-[#B3D2F5]",
    pillText: "text-blue-900",
    calloutBg: "bg-[#EAF3FC] border-[#C2DBF7]",
    calloutText: "text-blue-950",
  },
  not_eligible: {
    pillBg: "bg-[#FADCD9] border-[#F4B8B1]",
    pillText: "text-rose-900",
    calloutBg: "bg-[#FDF0EE] border-[#F4B8B1]",
    calloutText: "text-rose-950",
  },
};

const GROUP_META: Record<
  SchemeGroup,
  {
    en: string;
    hi: string;
    pillBg: string;
    pillText: string;
    photoUrl: string;
  }
> = {
  pension: {
    en: "Pension",
    hi: "पेंशन",
    pillBg: "bg-[#E6E6FA]",
    pillText: "text-[#312E81]",
    photoUrl: "/images/scheme-senior-pension.webp",
  },
  scholarship: {
    en: "Scholarship",
    hi: "छात्रवृत्ति",
    pillBg: "bg-[#DBEAFE]",
    pillText: "text-[#1E3A8A]",
    photoUrl: "/images/scheme-school-scholarship.webp",
  },
  farmer: {
    en: "Farmer",
    hi: "किसान",
    pillBg: "bg-[#DCFCE7]",
    pillText: "text-[#14532D]",
    photoUrl: "/images/scheme-farmer-crop.webp",
  },
  women_family: {
    en: "Women & Family",
    hi: "महिला एवं परिवार",
    pillBg: "bg-[#FCE7F3]",
    pillText: "text-[#831843]",
    photoUrl: "/images/scheme-women-family.webp",
  },
  housing: {
    en: "Housing",
    hi: "आवास",
    pillBg: "bg-[#FEF3C7]",
    pillText: "text-[#78350F]",
    photoUrl: "/images/scheme-women-family.webp",
  },
  livelihood_loans: {
    en: "Livelihood & Loans",
    hi: "आजीविका एवं ऋण",
    pillBg: "bg-[#E0E7FF]",
    pillText: "text-[#3730A3]",
    photoUrl: "/images/scheme-worker-pension.webp",
  },
  disability: {
    en: "Disability",
    hi: "दिव्यांग सहायता",
    pillBg: "bg-[#CCFBF1]",
    pillText: "text-[#115E59]",
    photoUrl: "/images/scheme-worker-pension.webp",
  },
};

const SCHEME_PHOTO_BY_SLUG: Record<string, string> = {
  // Widow pensions
  cmenspy: "/images/scheme-widow-pension.webp",
  dpswdwp: "/images/scheme-widow-pension.webp",
  ignwps: "/images/scheme-widow-pension.webp",
  // Worker, trader, and contributory pensions
  apy: "/images/scheme-worker-pension.webp",
  "nps-tsep": "/images/scheme-worker-pension.webp",
  igndps: "/images/scheme-worker-pension.webp",
  // Senior & farmer pensions
  oap: "/images/scheme-senior-pension.webp",
  oapsp: "/images/scheme-senior-pension.webp",
  mvspy: "/images/scheme-senior-pension.webp",
  kpy: "/images/scheme-senior-pension.webp",
  // Farm mechanization
  agr3fmsstf: "/images/scheme-farmer-tractor.webp",
  agr4fmsscf: "/images/scheme-farmer-tractor.webp",
  // Crop, credit, and farmer income support
  "pm-kisan": "/images/scheme-farmer-crop.webp",
  pmfby: "/images/scheme-farmer-crop.webp",
  rgkny: "/images/scheme-farmer-crop.webp",
  kcc: "/images/scheme-farmer-crop.webp",
  cmkry: "/images/scheme-farmer-crop.webp",
  // Higher-education & post-matric scholarships
  "mcm-min": "/images/scheme-college-scholarship.webp",
  pmsfss: "/images/scheme-college-scholarship.webp",
  "post-dis": "/images/scheme-college-scholarship.webp",
  "psgs-deg": "/images/scheme-college-scholarship.webp",
  "csss-cus": "/images/scheme-college-scholarship.webp",
  "iu-sss-ner": "/images/scheme-college-scholarship.webp",
  "pm-yasasvipmsobcebcdnts": "/images/scheme-college-scholarship.webp",
  "sak-deg": "/images/scheme-college-scholarship.webp",
  "aicte-ssss": "/images/scheme-college-scholarship.webp",
  "sak-dip": "/images/scheme-college-scholarship.webp",
  csspostmsossi: "/images/scheme-college-scholarship.webp",
  dacsspostmsebcs: "/images/scheme-college-scholarship.webp",
  "pm-yasasvitcceobcebcdnts": "/images/scheme-college-scholarship.webp",
  "tce-sc": "/images/scheme-college-scholarship.webp",
  "tmtsbg-pme": "/images/scheme-college-scholarship.webp",
  amsmhsslc: "/images/scheme-college-scholarship.webp",
  cmossm: "/images/scheme-college-scholarship.webp",
  "des-sdspdpgc": "/images/scheme-college-scholarship.webp",
  // School & pre-matric scholarships
  gpmsup: "/images/scheme-school-scholarship.webp",
  obcpms: "/images/scheme-school-scholarship.webp",
  "pre-sc": "/images/scheme-school-scholarship.webp",
  "pre-st": "/images/scheme-school-scholarship.webp",
  presm: "/images/scheme-school-scholarship.webp",
  msssgc: "/images/scheme-school-scholarship.webp",
  nmmss: "/images/scheme-school-scholarship.webp",
  csspremsobcsi: "/images/scheme-school-scholarship.webp",
  pmyasasvipmsobcebcdnts: "/images/scheme-school-scholarship.webp",
  dpmsc: "/images/scheme-school-scholarship.webp",
  // Senior, disability & worker pensions
  "nsap-ignoaps": "/images/scheme-senior-pension.webp",
  ignoapstn: "/images/scheme-senior-pension.webp",
  "ignoaps-sikkim": "/images/scheme-senior-pension.webp",
  pmsby: "/images/scheme-worker-pension.webp",
  pmjjby: "/images/scheme-worker-pension.webp",
  pmv: "/images/scheme-worker-pension.webp",
  "pm-svanidhi": "/images/scheme-worker-pension.webp",
  pmmy: "/images/scheme-worker-pension.webp",
  ddugku: "/images/scheme-worker-pension.webp",
  kvps: "/images/scheme-worker-pension.webp",
  daps: "/images/scheme-worker-pension.webp",
  "dddps-assam": "/images/scheme-worker-pension.webp",
  dpwb: "/images/scheme-worker-pension.webp",
  dpyup: "/images/scheme-worker-pension.webp",
  cmsasps: "/images/scheme-worker-pension.webp",
  // Farmers
  "pm-kusum": "/images/scheme-farmer-tractor.webp",
  pmksypdmc: "/images/scheme-farmer-crop.webp",
  pkvy: "/images/scheme-farmer-crop.webp",
  hmneh: "/images/scheme-farmer-crop.webp",
  // Women & family welfare
  pmmvy: "/images/scheme-women-family.webp",
  pmuy: "/images/scheme-women-family.webp",
  ssy: "/images/scheme-women-family.webp",
  cmlby: "/images/scheme-women-family.webp",
  dls: "/images/scheme-women-family.webp",
  "pmay-u": "/images/scheme-women-family.webp",
  sui: "/images/scheme-women-family.webp",
  bbbp: "/images/scheme-women-family.webp",
  "cbssc-msy": "/images/scheme-women-family.webp",
  lssas: "/images/scheme-women-family.webp",
  lly: "/images/scheme-women-family.webp",
  lbs: "/images/scheme-women-family.webp",
  cmkvy: "/images/scheme-women-family.webp",
  cmnsy: "/images/scheme-women-family.webp",
  famdpwog: "/images/scheme-women-family.webp",
  jsy: "/images/scheme-women-family.webp",
};

function getSchemePhotoUrl(slug: string, group: SchemeGroup): string {
  return (
    SCHEME_PHOTO_BY_SLUG[slug] ??
    GROUP_META[group]?.photoUrl ??
    "/images/scheme-senior-pension.webp"
  );
}

export function SchemeCard({
  evaluation,
  language,
  browseOnly = false,
  matchedMembers,
}: SchemeCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const { savedSlugs, toggleSavedSlug } = useSession();
  const isSaved = savedSlugs.includes(evaluation.slug);
  const cfg = STATUS_STYLE[evaluation.status];
  const statusCopy = STATUS_COPY[evaluation.status];
  const grp = GROUP_META[evaluation.group] ?? GROUP_META.pension;
  const schemeMeta = SCHEMES_DATA.find((s) => s.slug === evaluation.slug);
  const tier = schemeMeta?.verification_tier ?? "reviewed";

  // Format readable bilingual criteria bullets + support type (no invented amounts)
  const r = evaluation.rules;
  const bullets: string[] = [];

  if (r.min_age !== null || r.max_age !== null) {
    if (r.min_age !== null && r.max_age !== null) {
      bullets.push(
        language === "hi"
          ? `आयु: ${r.min_age}–${r.max_age} वर्ष`
          : `Age: ${r.min_age}–${r.max_age} years`
      );
    } else if (r.min_age !== null) {
      bullets.push(
        language === "hi"
          ? `आयु: ${r.min_age}+ वर्ष`
          : `Age: ${r.min_age}+ years`
      );
    } else if (r.max_age !== null) {
      bullets.push(
        language === "hi"
          ? `आयु: अधिकतम ${r.max_age} वर्ष`
          : `Age: up to ${r.max_age} years`
      );
    }
  } else if (r.requires_student || evaluation.group === "scholarship") {
    bullets.push(
      language === "hi"
        ? "शिक्षा: स्कूल / पोस्ट-मैट्रिक / डिग्री छात्र"
        : "Education: School / Post-Matric / Degree"
    );
  } else if (r.occupations.length > 0) {
    bullets.push(
      language === "hi"
        ? `व्यवसाय: ${r.occupations.slice(0, 2).join(", ")}`
        : `Occupation: ${r.occupations.slice(0, 2).join(", ")}`
    );
  }

  bullets.push(
    language === "hi"
      ? `राज्य: ${evaluation.scope_state ?? "संपूर्ण भारत"}`
      : `State: ${evaluation.scope_state ?? "All India"}`
  );

  if (r.max_annual_income_inr !== null) {
    const formatted = r.max_annual_income_inr.toLocaleString("en-IN");
    bullets.push(
      language === "hi"
        ? `आय सीमा: ₹ ${formatted} तक`
        : `Income limit: up to ₹ ${formatted}`
    );
  } else if (r.social_categories.length > 0) {
    bullets.push(
      language === "hi"
        ? `वर्ग: ${r.social_categories.join(", ")}`
        : `Category: ${r.social_categories.join(", ")}`
    );
  }

  bullets.push(t(GROUP_SUPPORT_COPY[evaluation.group], language));

  return (
    <article
      data-status={evaluation.status}
      className="scheme-card rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-sm transition hover:shadow-md"
    >
      {/* 1. Top Pill Row: Category Pill + Scope Pill on Left, Status Pill on Right */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-full px-3 py-0.5 text-[11.5px] font-bold ${grp.pillBg} ${grp.pillText}`}
          >
            {language === "hi" ? grp.hi : grp.en}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-0.5 text-[11.5px] font-semibold text-slate-700">
            <Landmark className="h-3.5 w-3.5 text-[#132F5B]" />
            <span>
              {evaluation.scope_state
                ? evaluation.scope_state
                : language === "hi"
                  ? "केंद्र सरकार"
                  : "Central Government"}
            </span>
          </span>
          <span
            title={
              tier === "benchmarked"
                ? language === "hi"
                  ? "लेबल किए गए परीक्षण केसेस पर जाँची गई योजना"
                  : "Evaluated on labeled test cases"
                : language === "hi"
                  ? "आधिकारिक पाठ से समीक्षित नियम"
                  : "Rules reviewed from official text"
            }
            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${tier === "benchmarked"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-slate-200 bg-white text-slate-600"
              }`}
          >
            {t(TRUST_TIER_COPY[tier], language)}
          </span>
        </div>

        {browseOnly ? (
          <span className="inline-flex items-center gap-1 rounded-full border border-slate-300 bg-slate-100 px-3 py-0.5 text-xs font-extrabold text-slate-700">
            <HelpCircle className="h-3.5 w-3.5 text-slate-500" />
            <span>{t(BROWSE_COPY.notCheckedYet, language)}</span>
          </span>
        ) : (
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-3 py-0.5 text-xs font-extrabold ${cfg.pillBg} ${cfg.pillText}`}
          >
            {evaluation.status === "eligible" && (
              <CheckCircle2 className="h-3.5 w-3.5 fill-emerald-700 text-white" />
            )}
            {evaluation.status === "possibly_eligible" && (
              <AlertCircle className="h-3.5 w-3.5 fill-amber-600 text-white" />
            )}
            {evaluation.status === "need_more_info" && (
              <PlusCircle className="h-3.5 w-3.5 fill-blue-600 text-white" />
            )}
            {evaluation.status === "not_eligible" && (
              <XCircle className="h-3.5 w-3.5 fill-rose-600 text-white" />
            )}
            <span>{t(statusCopy.label, language)}</span>
            {evaluation.status === "eligible" && (
              <Check className="h-3.5 w-3.5 stroke-[3]" />
            )}
            {evaluation.status === "need_more_info" && (
              <HelpCircle className="h-3.5 w-3.5" />
            )}
          </span>
        )}
      </div>

      {/* 2. Card Body: Real Cropped Photograph + Title/Bullets + Right Callout Box */}
      <div className="mt-2.5 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-1 items-center gap-3">
          <Image
            src={getSchemePhotoUrl(evaluation.slug, evaluation.group)}
            alt={evaluation.scheme}
            width={80}
            height={80}
            className="h-20 w-20 shrink-0 rounded-xl border border-slate-200 object-cover shadow-sm"
          />

          <div className="flex-1 min-w-0">
            <h3 className="font-serif text-[15px] font-extrabold leading-snug text-[#0F2749]">
              {evaluation.scheme}
            </h3>

            {matchedMembers && matchedMembers.length > 0 && (
              <div className="mt-1 inline-flex flex-wrap items-center gap-1 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-900">
                <span>
                  {language === "hi"
                    ? `पात्र सदस्य: ${matchedMembers.join(", ")}`
                    : `For: ${matchedMembers.join(", ")}`}
                </span>
              </div>
            )}

            <ul className="mt-1.5 space-y-1 text-xs text-slate-800">
              {bullets.slice(0, 4).map((text, idx) => (
                <li key={idx} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 fill-emerald-700 text-white" />
                  <span className="leading-snug font-medium">{text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Status Callout Box */}
        {browseOnly ? (
          <div className="sm:w-44 shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-center text-xs font-semibold leading-snug text-slate-700">
            <p>{t(BROWSE_COPY.notCheckedCardCallout, language)}</p>
          </div>
        ) : (
          <div
            className={`sm:w-52 shrink-0 rounded-xl border ${cfg.calloutBg} px-3 py-2.5 text-center text-xs font-bold leading-snug ${cfg.calloutText}`}
          >
            <p>{t(statusCopy.meaning, language)}</p>
            {evaluation.status === "possibly_eligible" &&
              evaluation.caveats.length > 0 && (
                <p className="mt-1 text-[11px] font-medium leading-tight opacity-90 line-clamp-2">
                  {evaluation.caveats[0]}
                </p>
              )}
            {evaluation.missing.length > 0 && (
              <p className="mt-0.5 text-[11px] font-medium opacity-90">
                ({evaluation.missing.slice(0, 2).join(", ")})
              </p>
            )}
          </div>
        )}
      </div>

      {/* 3. Footer Row: Links + Full-Width Official Site CTA so nothing collides */}
      <div className="mt-3 space-y-2 border-t border-slate-100 pt-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowDetails(!showDetails)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#132F5B] hover:underline"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>
                {showDetails
                  ? language === "hi"
                    ? "विवरण छुपाएं"
                    : "Hide Details"
                  : language === "hi"
                    ? "विवरण देखें"
                    : "View Details"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              aria-pressed={isSaved}
              onClick={() => toggleSavedSlug(evaluation.slug)}
              className={`print-hide inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-bold transition ${
                isSaved
                  ? "border-amber-300 bg-amber-50 text-amber-900"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#132F5B]/40"
              }`}
            >
              <Bookmark
                className={`h-3.5 w-3.5 ${
                  isSaved ? "fill-amber-500 text-amber-600" : "text-slate-500"
                }`}
              />
              <span>
                {isSaved
                  ? language === "hi"
                    ? "सहेजा गया"
                    : "Saved"
                  : language === "hi"
                    ? "सहेजें"
                    : "Save"}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`https://github.com/Parulverma27/EligiBharat/issues/new?title=${encodeURIComponent(
                `[Rule feedback] ${evaluation.slug}`
              )}&body=${encodeURIComponent(
                `Scheme: ${evaluation.scheme} (${evaluation.slug})\nStatus shown: ${evaluation.status}\n\nWhat looks wrong:\n`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="print-hide text-[11px] font-semibold text-slate-500 hover:text-rose-700 hover:underline"
            >
              {language === "hi" ? "गलत परिणाम बताएं" : "Report issue"}
            </a>

            <Link
              href={`/schemes/${evaluation.slug}`}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 hover:text-[#132F5B] hover:underline"
            >
              <span>
                {language === "hi" ? "योजना पेज खोलें" : "Open scheme page"}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <a
          href={evaluation.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#132F5B] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0F2749] transition"
        >
          <span className="sm:hidden">
            {language === "hi" ? "आधिकारिक साइट" : "Official site"}
          </span>
          <span className="hidden sm:inline">
            {language === "hi"
              ? "myscheme.gov.in पर जाँचें"
              : "Verify on myscheme.gov.in"}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* 4. Expandable Full Rule & Caveat Details Drawer */}
      {showDetails && (
        <div className="mt-2.5 space-y-1.5 rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
          {evaluation.passed.length > 0 && (
            <div className="text-emerald-800">
              <strong>Passed:</strong> {evaluation.passed.join(" • ")}
            </div>
          )}
          {evaluation.failed.length > 0 && (
            <div className="text-rose-800">
              <strong>Failed:</strong> {evaluation.failed.join(" • ")}
            </div>
          )}
          {evaluation.missing.length > 0 && (
            <div className="text-blue-800">
              <strong>Missing facts:</strong> {evaluation.missing.join(", ")}
            </div>
          )}
          {evaluation.caveats.length > 0 && (
            <div className="text-amber-900">
              <strong>Caveats to verify on official portal:</strong>
              <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[11px]">
                {evaluation.caveats.map((c, idx) => (
                  <li key={idx}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
