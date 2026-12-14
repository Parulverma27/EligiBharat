"use client";

import React from "react";
import {
  AlertCircle,
  BarChart3,
  CheckCircle2,
  HelpCircle,
  XCircle,
} from "lucide-react";
import { BROWSE_COPY, STATUS_COPY, t } from "@/lib/copy";
import { SCHEMES_DATA } from "@/lib/schemesData";
import type {
  EligibilityStatus,
  Language,
  SchemeGroup,
  StatusCounts,
} from "@/types/scheme";

export type StatusFilter = "all" | EligibilityStatus;
export type GroupFilter = "all" | SchemeGroup;

export interface EligibilitySummaryProps {
  counts: StatusCounts;
  totalSchemes: number;
  language: Language;
  selectedStatus: StatusFilter;
  selectedGroup: GroupFilter;
  onSelectStatus: (status: StatusFilter) => void;
  onSelectGroup: (group: GroupFilter) => void;
}

const SHORT_GLOSSARY: Record<EligibilityStatus, { en: string; hi: string }> = {
  eligible: {
    en: "rules we check match",
    hi: "जाँचे गए नियम पूरे",
  },
  possibly_eligible: {
    en: "main rules match, check extra rules",
    hi: "मुख्य नियम पूरे, और शर्तें जाँचें",
  },
  need_more_info: {
    en: "fill missing info, no guessing",
    hi: "खाली जानकारी भरें",
  },
  not_eligible: {
    en: "at least one rule differs",
    hi: "कम से कम एक नियम नहीं मिला",
  },
};

export function EligibilitySummary({
  counts,
  totalSchemes,
  language,
  selectedStatus,
  selectedGroup,
  onSelectStatus,
  onSelectGroup,
}: EligibilitySummaryProps) {
  const statusTiles: Array<{
    id: EligibilityStatus;
    count: number;
    bg: string;
    border: string;
    dot: string;
    activeRing: string;
    titleColor: string;
    icon: React.ReactNode;
  }> = [
    {
      id: "eligible",
      count: counts.eligible,
      bg: "bg-[#E2F3E7]",
      border: "border-[#B9E2C6]",
      dot: "bg-emerald-700",
      activeRing: "ring-2 ring-emerald-700",
      titleColor: "text-emerald-950",
      icon: <CheckCircle2 className="h-4 w-4 shrink-0 fill-emerald-700 text-white" />,
    },
    {
      id: "possibly_eligible",
      count: counts.possibly_eligible,
      bg: "bg-[#FCECC9]",
      border: "border-[#F7D48C]",
      dot: "bg-amber-500",
      activeRing: "ring-2 ring-amber-600",
      titleColor: "text-amber-950",
      icon: <AlertCircle className="h-4 w-4 shrink-0 fill-amber-500 text-white" />,
    },
    {
      id: "need_more_info",
      count: counts.need_more_info,
      bg: "bg-[#DCEBFA]",
      border: "border-[#B3D2F5]",
      dot: "bg-blue-600",
      activeRing: "ring-2 ring-blue-600",
      titleColor: "text-blue-950",
      icon: <HelpCircle className="h-4 w-4 shrink-0 fill-blue-600 text-white" />,
    },
    {
      id: "not_eligible",
      count: counts.not_eligible,
      bg: "bg-[#FADCD9]",
      border: "border-[#F4B8B1]",
      dot: "bg-rose-600",
      activeRing: "ring-2 ring-rose-600",
      titleColor: "text-rose-950",
      icon: <XCircle className="h-4 w-4 shrink-0 fill-rose-600 text-white" />,
    },
  ];

  const groupCounts = SCHEMES_DATA.reduce<Record<string, number>>((acc, s) => {
    acc[s.group] = (acc[s.group] ?? 0) + 1;
    return acc;
  }, {});

  const categoryPills: Array<{
    id: GroupFilter;
    labelEn: string;
    labelHi: string;
  }> = [
    {
      id: "all",
      labelEn: `All (${totalSchemes})`,
      labelHi: `सभी (${totalSchemes})`,
    },
    {
      id: "scholarship",
      labelEn: `Scholarships (${groupCounts.scholarship ?? 0})`,
      labelHi: `छात्रवृत्ति (${groupCounts.scholarship ?? 0})`,
    },
    {
      id: "pension",
      labelEn: `Pensions (${groupCounts.pension ?? 0})`,
      labelHi: `पेंशन (${groupCounts.pension ?? 0})`,
    },
    {
      id: "women_family",
      labelEn: `Women & Family (${groupCounts.women_family ?? 0})`,
      labelHi: `महिला एवं परिवार (${groupCounts.women_family ?? 0})`,
    },
    {
      id: "farmer",
      labelEn: `Farmers (${groupCounts.farmer ?? 0})`,
      labelHi: `किसान (${groupCounts.farmer ?? 0})`,
    },
    {
      id: "livelihood_loans",
      labelEn: `Livelihood & Loans (${groupCounts.livelihood_loans ?? 0})`,
      labelHi: `आजीविका एवं ऋण (${groupCounts.livelihood_loans ?? 0})`,
    },
    {
      id: "disability",
      labelEn: `Disability (${groupCounts.disability ?? 0})`,
      labelHi: `दिव्यांग सहायता (${groupCounts.disability ?? 0})`,
    },
    {
      id: "housing",
      labelEn: `Housing (${groupCounts.housing ?? 0})`,
      labelHi: `आवास (${groupCounts.housing ?? 0})`,
    },
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-[#FFF8EB] px-4 py-3 shadow-sm">
      {/* Row 1: Title + 4 Count Tiles in One Row on md+ */}
      <div className="flex flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2 shrink-0">
          <BarChart3 className="h-4 w-4 text-amber-600" />
          <h2 className="font-serif text-base font-extrabold text-[#0F2749]">
            {language === "hi" ? "पात्रता सारांश" : "Eligibility Summary"}
          </h2>
          {selectedStatus !== "all" && (
            <button
              type="button"
              onClick={() => onSelectStatus("all")}
              className="ml-1 text-[11px] font-bold text-[#132F5B] underline"
            >
              {language === "hi" ? "सभी दिखाएं" : "Show All"}
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 md:flex md:flex-wrap md:items-center">
          {statusTiles.map((tile) => {
            const active = selectedStatus === tile.id;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => onSelectStatus(active ? "all" : tile.id)}
                className={`inline-flex items-center justify-between gap-2 rounded-xl border ${tile.border} ${tile.bg} px-3 py-1.5 text-left shadow-sm transition hover:brightness-[0.98] ${
                  active ? tile.activeRing : ""
                }`}
              >
                <span className="inline-flex items-center gap-1.5 min-w-0">
                  {tile.icon}
                  <span
                    className={`text-[11.5px] font-extrabold leading-tight truncate ${tile.titleColor}`}
                  >
                    {t(STATUS_COPY[tile.id].label, language)}
                  </span>
                </span>
                <span
                  className={`text-base font-black tracking-tight ${tile.titleColor}`}
                >
                  {tile.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 2: Single Wrapping Row Colour Glossary */}
      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-700">
        <span className="font-extrabold text-[#0F2749]">
          {t(BROWSE_COPY.glossaryTitle, language)}:
        </span>
        {statusTiles.map((tile) => (
          <span key={tile.id} className="inline-flex items-center gap-1.5">
            <span
              className={`h-2 w-2 shrink-0 rounded-full ${tile.dot}`}
              aria-hidden="true"
            />
            <span>
              <strong className="text-[#0F2749]">
                {t(STATUS_COPY[tile.id].label, language)}
              </strong>{" "}
              — {t(SHORT_GLOSSARY[tile.id], language)}
            </span>
          </span>
        ))}
      </div>

      {/* Row 3: Single Wrapping Row Category Filter Pills */}
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 border-t border-amber-200/70 pt-2">
        <span className="mr-1 text-[11px] font-extrabold text-[#0F2749]">
          {language === "hi" ? "श्रेणी:" : "Category:"}
        </span>
        {categoryPills.map((cat) => {
          const active = selectedGroup === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectGroup(cat.id)}
              className={`rounded-full px-3 py-1 text-[11.5px] font-bold transition shadow-sm ${
                active
                  ? "bg-[#132F5B] text-white"
                  : "border border-slate-200 bg-white text-slate-800 hover:bg-slate-50"
              }`}
            >
              {language === "hi" ? cat.labelHi : cat.labelEn}
            </button>
          );
        })}
      </div>
    </section>
  );
}
