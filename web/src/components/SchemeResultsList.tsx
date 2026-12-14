"use client";

import React, { useEffect, useState } from "react";
import {
  Bookmark,
  ChevronDown,
  Info,
  ListFilter,
  Printer,
  Scale,
  Search,
} from "lucide-react";
import type { GroupFilter, StatusFilter } from "@/components/EligibilitySummary";
import { SchemeCard } from "@/components/SchemeCard";
import { useSession } from "@/components/SessionProvider";
import { BROWSE_COPY, STATUS_COPY, t } from "@/lib/copy";
import type {
  CheckerEvaluation,
  Language,
  StatusCounts,
  UserProfile,
} from "@/types/scheme";

export interface SchemeResultsListProps {
  results: CheckerEvaluation[];
  counts: StatusCounts;
  language: Language;
  profile?: UserProfile;
  hasAnyCoreProfile?: boolean;
  matchedMembersBySlug?: Record<string, string[]>;
  statusFilter?: StatusFilter;
  groupFilter?: GroupFilter;
  onStatusFilterChange?: (status: StatusFilter) => void;
}

export function SchemeResultsList({
  results,
  counts,
  language,
  profile,
  hasAnyCoreProfile,
  matchedMembersBySlug,
  statusFilter = "all",
  groupFilter = "all",
  onStatusFilterChange,
}: SchemeResultsListProps) {
  const { savedSlugs } = useSession();
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [userPickedMode, setUserPickedMode] = useState<
    "matches" | "browse" | "saved" | null
  >(null);

  const hasCoreFields =
    hasAnyCoreProfile !== undefined
      ? hasAnyCoreProfile
      : profile
        ? profile.age !== null &&
          Boolean(profile.state) &&
          profile.annual_income_inr !== null
        : false;

  // When the user completes age, state, and income, switch automatically to My matches.
  useEffect(() => {
    setUserPickedMode((prev) => (prev === "saved" ? "saved" : null));
  }, [hasCoreFields]);

  const effectiveMode: "matches" | "browse" | "saved" =
    userPickedMode ?? (hasCoreFields ? "matches" : "browse");

  const filtered = results.filter((r) => {
    if (effectiveMode === "saved") {
      if (!savedSlugs.includes(r.slug)) return false;
      if (searchQuery.trim() !== "") {
        const q = searchQuery.toLowerCase();
        return (
          r.scheme.toLowerCase().includes(q) ||
          r.slug.toLowerCase().includes(q) ||
          (r.scope_state ?? "").toLowerCase().includes(q)
        );
      }
      return true;
    }

    if (groupFilter !== "all" && r.group !== groupFilter) return false;
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      const hit =
        r.scheme.toLowerCase().includes(q) ||
        r.slug.toLowerCase().includes(q) ||
        (r.scope_state ?? "").toLowerCase().includes(q);
      if (!hit) return false;
    }

    if (!hasCoreFields) {
      // Browse-without-profile mode always shows all matching schemes by category/search.
      return true;
    }

    if (statusFilter !== "all") {
      return r.status === statusFilter;
    }

    if (effectiveMode === "matches") {
      return r.status === "eligible" || r.status === "possibly_eligible";
    }

    return true;
  });

  const shownCount = filtered.length;
  const matchTotal = counts.eligible + counts.possibly_eligible;

  return (
    <section className="flex h-full min-h-[640px] flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#EDF4FC] shadow-sm">
      {/* 1. Deep Navy Header Bar */}
      <div className="flex items-center justify-between bg-[#132F5B] px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <Scale className="h-5 w-5 text-white" />
          <h2 className="font-serif text-[17px] font-bold tracking-wide">
            {language === "hi" ? "योजना परिणाम" : "Scheme Results"}
          </h2>
        </div>

        <span className="text-xs font-bold text-white">
          {language === "hi"
            ? `${results.length} में से ${shownCount} योजनाएं`
            : `Showing ${shownCount} of ${results.length}`}
        </span>
      </div>

      {/* 2. Mode Toggle (My matches vs Browse all 30) + Search + Filter + Print */}
      <div className="print-hide p-3.5 pb-2 space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div
            className="inline-flex rounded-full border border-slate-300 bg-white p-0.5 text-xs font-bold shadow-sm"
            role="group"
            aria-label={language === "hi" ? "दृश्य चुनें" : "Select list view"}
          >
            <button
              type="button"
              onClick={() => {
                setUserPickedMode("matches");
                onStatusFilterChange?.("all");
              }}
              className={`rounded-full px-3 py-1 transition ${
                effectiveMode === "matches"
                  ? "bg-[#132F5B] text-white shadow-sm"
                  : "text-[#0F2749] hover:bg-slate-100"
              }`}
            >
              {t(BROWSE_COPY.myMatches, language)}
              {hasCoreFields ? ` (${matchTotal})` : ""}
            </button>
            <button
              type="button"
              onClick={() => {
                setUserPickedMode("browse");
                onStatusFilterChange?.("all");
              }}
              className={`rounded-full px-3 py-1 transition ${
                effectiveMode === "browse"
                  ? "bg-[#132F5B] text-white shadow-sm"
                  : "text-[#0F2749] hover:bg-slate-100"
              }`}
            >
              {t(BROWSE_COPY.browseAll, language)}
            </button>
            <button
              type="button"
              onClick={() => {
                setUserPickedMode("saved");
                onStatusFilterChange?.("all");
              }}
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 transition ${
                effectiveMode === "saved"
                  ? "bg-amber-500 text-[#0F2749] shadow-sm"
                  : "text-[#0F2749] hover:bg-slate-100"
              }`}
            >
              <Bookmark className="h-3 w-3" />
              <span>
                {language === "hi"
                  ? `सहेजी गई (${savedSlugs.length})`
                  : `Saved (${savedSlugs.length})`}
              </span>
            </button>
          </div>

          {((hasCoreFields && matchTotal > 0) ||
            (effectiveMode === "saved" && savedSlugs.length > 0)) && (
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#132F5B]/30 bg-white px-3 py-1 text-xs font-bold text-[#132F5B] shadow-sm hover:bg-slate-50 transition"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>
                {effectiveMode === "saved"
                  ? language === "hi"
                    ? "सहेजी सूची और दस्तावेज़ प्रिंट करें"
                    : "Print saved checklist"
                  : language === "hi"
                    ? "मेरे परिणाम प्रिंट / सेव करें"
                    : "Print / save my matches"}
              </span>
            </button>
          )}
        </div>

        {/* Helpful banner when age, state, or income is still missing */}
        {!hasCoreFields && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-[#FFF8EB] px-3 py-2 text-xs font-semibold text-[#0F2749]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
            <span>{t(BROWSE_COPY.notCheckedBanner, language)}</span>
          </div>
        )}

        <div className="flex items-center gap-2">
          <div className="relative flex flex-1 items-center rounded-full border border-slate-300 bg-white px-3.5 py-2 shadow-sm focus-within:border-[#132F5B]">
            <Search className="mr-2 h-4 w-4 shrink-0 text-slate-500" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === "hi"
                  ? "योजनाएं खोजें... (जैसे PM-KISAN, APY)"
                  : "Search schemes... (e.g. PM-KISAN, APY)"
              }
              className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-[#0F2749] shadow-sm hover:bg-slate-50 transition"
            >
              <ListFilter className="h-3.5 w-3.5 text-[#0F2749]" />
              <span>{language === "hi" ? "फ़िल्टर" : "Filters"}</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </button>

            {showFilterMenu && onStatusFilterChange && (
              <div className="absolute right-0 z-20 mt-1.5 w-56 rounded-xl border border-slate-200 bg-white p-1.5 text-xs shadow-lg">
                {(
                  [
                    {
                      id: "all",
                      label:
                        language === "hi"
                          ? `सभी (${results.length})`
                          : `All (${results.length})`,
                    },
                    {
                      id: "eligible",
                      label: `${t(STATUS_COPY.eligible.label, language)} (${counts.eligible})`,
                    },
                    {
                      id: "possibly_eligible",
                      label: `${t(STATUS_COPY.possibly_eligible.label, language)} (${counts.possibly_eligible})`,
                    },
                    {
                      id: "need_more_info",
                      label: `${t(STATUS_COPY.need_more_info.label, language)} (${counts.need_more_info})`,
                    },
                    {
                      id: "not_eligible",
                      label: `${t(STATUS_COPY.not_eligible.label, language)} (${counts.not_eligible})`,
                    },
                  ] as Array<{ id: StatusFilter; label: string }>
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      onStatusFilterChange(opt.id);
                      if (opt.id !== "all") setUserPickedMode("browse");
                      setShowFilterMenu(false);
                    }}
                    className={`block w-full rounded-lg px-3 py-1.5 text-left font-semibold ${
                      statusFilter === opt.id
                        ? "bg-[#132F5B] text-white"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3. Scrollable List of Scheme Result Cards (Always Browseable!) */}
      <div className="results-scroll-list no-scrollbar max-h-[640px] lg:max-h-[980px] flex-1 space-y-3 overflow-y-auto p-3.5 pt-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-xs text-slate-600">
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-slate-100 text-[#132F5B]">
              <Scale className="h-6 w-6" />
            </div>
            <p className="max-w-sm text-sm font-bold text-[#0F2749]">
              {effectiveMode === "matches" && hasCoreFields && matchTotal === 0
                ? language === "hi"
                  ? `इन ${results.length} में कोई योजना नहीं मिली। सभी ${results.length} देखें, या आय या राज्य बदलें।`
                  : `None of the ${results.length} schemes match this profile. Try Browse all ${results.length}, or change income or state.`
                : language === "hi"
                  ? "इस फ़िल्टर में कोई योजना नहीं मिली।"
                  : "No schemes match this view or filter."}
            </p>
            {effectiveMode === "matches" && hasCoreFields && (
              <button
                type="button"
                onClick={() => {
                  setUserPickedMode("browse");
                  onStatusFilterChange?.("all");
                }}
                className="mt-4 rounded-full bg-[#132F5B] px-4 py-2 text-xs font-bold text-white hover:bg-[#0F2749] transition"
              >
                {t(BROWSE_COPY.browseAll, language)}
              </button>
            )}
          </div>
        ) : (
          filtered.map((ev) => (
            <SchemeCard
              key={ev.slug}
              evaluation={ev}
              language={language}
              browseOnly={!hasCoreFields}
              matchedMembers={matchedMembersBySlug?.[ev.slug]}
            />
          ))
        )}
      </div>

      {/* Print-only Document Preparation Checklist & Disclaimer */}
      <div className="hidden print:block border-t border-slate-300 px-3.5 py-3 space-y-2 text-[11px] text-slate-800">
        <p className="font-bold text-[#0F2749]">
          {language === "hi"
            ? "आवेदन से पहले तैयार रखने वाले सामान्य कागज़:"
            : "Common documents to keep ready before applying:"}
        </p>
        <ul className="list-disc pl-5 space-y-0.5">
          <li>
            {language === "hi"
              ? "आधार कार्ड और मोबाइल नंबर (OTP के लिए)"
              : "Aadhaar card & linked mobile number"}
          </li>
          <li>
            {language === "hi"
              ? "बैंक पासबुक (DBT / आधार से जुड़ा खाता)"
              : "Bank passbook (DBT / Aadhaar-seeded account)"}
          </li>
          <li>
            {language === "hi"
              ? "आय प्रमाण-पत्र या BPL राशन कार्ड, निवास प्रमाण-पत्र"
              : "Income certificate or BPL ration card, and state residence proof"}
          </li>
          <li>
            {language === "hi"
              ? "यदि लागू हो: जाति प्रमाण-पत्र (SC/ST/OBC), दिव्यांगता प्रमाण-पत्र (UDID), या स्कूल/कॉलेज आईडी"
              : "If applicable: Caste certificate (SC/ST/OBC), Disability certificate (UDID), or Student ID/marksheet"}
          </li>
        </ul>
        <p className="pt-1 font-medium text-slate-700">
          {language === "hi"
            ? "यह छात्र परियोजना है। आवेदन से पहले myscheme.gov.in पर जाँच करें।"
            : "Student project. Verify on myscheme.gov.in before you apply."}
        </p>
      </div>
    </section>
  );
}
