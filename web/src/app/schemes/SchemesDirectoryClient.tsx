"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Landmark,
  Search,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSession } from "@/components/SessionProvider";
import { t } from "@/lib/copy";
import { getSchemeExplanation } from "@/lib/schemeExplain";
import { SCHEMES_DATA } from "@/lib/schemesData";
import type { SchemeGroup } from "@/types/scheme";

interface CatalogItem {
  slug: string;
  name: string;
  level: "Central" | "State";
  state: string;
  tags: string[];
  summary: string;
  url: string;
  verified: boolean;
}

interface CatalogResponse {
  totalCatalogCount: number;
  verifiedCount: number;
  totalMatched: number;
  page: number;
  limit: number;
  states: string[];
  items: CatalogItem[];
}

const SECTIONS: Array<{
  group: SchemeGroup;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
  badgeClass: string;
}> = [
  {
    group: "pension",
    titleEn: "Pensions & Social Security",
    titleHi: "पेंशन एवं सामाजिक सुरक्षा",
    descEn:
      "Monthly financial support and low-cost insurance cover for senior citizens, widows, persons with disabilities, and workers.",
    descHi:
      "बुज़ुर्गों, विधवाओं, दिव्यांग नागरिकों और कामगारों के लिए नियमित पेंशन और सामाजिक सुरक्षा।",
    badgeClass: "bg-[#E6E6FA] text-[#312E81]",
  },
  {
    group: "scholarship",
    titleEn: "Scholarships",
    titleHi: "छात्रवृत्ति योजनाएं",
    descEn:
      "Education support for school, post-12th college, minority, SC, ST, OBC, girl, North-East, and disabled students.",
    descHi:
      "स्कूल, 12वीं के बाद कॉलेज, अल्पसंख्यक, SC, ST, OBC, छात्राओं, पूर्वोत्तर और दिव्यांग छात्रों की पढ़ाई के लिए सहायता।",
    badgeClass: "bg-[#DBEAFE] text-[#1E3A8A]",
  },
  {
    group: "farmer",
    titleEn: "Farmer Support",
    titleHi: "किसान सहायता योजनाएं",
    descEn:
      "Income support, crop insurance, crop loans, and farm tool support for Indian farmers.",
    descHi:
      "किसानों के लिए आय सहायता, फसल बीमा, कृषि ऋण और खेती के उपकरणों के लिए मदद।",
    badgeClass: "bg-[#DCFCE7] text-[#14532D]",
  },
  {
    group: "women_family",
    titleEn: "Women & Family",
    titleHi: "महिला एवं परिवार योजनाएं",
    descEn:
      "Support for young girls' savings, maternity care, women's financial aid, and clean LPG cooking fuel.",
    descHi:
      "बेटियों की बचत, मातृत्व सहायता, महिला आर्थिक मदद और स्वच्छ LPG गैस कनेक्शन।",
    badgeClass: "bg-[#FCE7F3] text-[#831843]",
  },
  {
    group: "livelihood_loans",
    titleEn: "Livelihood, Skills & Loans",
    titleHi: "आजीविका, कौशल एवं ऋण",
    descEn:
      "Collateral-free business loans, artisan toolkits, street vendor credit, and rural youth skill training.",
    descHi:
      "बिना गारंटी व्यवसाय ऋण, कारीगर टूलकिट, स्ट्रीट वेंडर क्रेडिट और ग्रामीण युवा कौशल प्रशिक्षण।",
    badgeClass: "bg-[#E0E7FF] text-[#3730A3]",
  },
  {
    group: "disability",
    titleEn: "Disability Support",
    titleHi: "दिव्यांग सहायता योजनाएं",
    descEn:
      "State and central monthly pensions for persons with 40% or above certified disability.",
    descHi:
      "40% या अधिक प्रमाणित दिव्यांगता वाले नागरिकों के लिए राज्य और केंद्र की मासिक पेंशन।",
    badgeClass: "bg-[#CCFBF1] text-[#115E59]",
  },
  {
    group: "housing",
    titleEn: "Housing",
    titleHi: "आवास योजनाएं",
    descEn:
      "Affordable urban housing assistance for families without a pucca house.",
    descHi:
      "पक्का घर न होने वाले शहरी परिवारों के लिए किफायती आवास सहायता।",
    badgeClass: "bg-[#FEF3C7] text-[#78350F]",
  },
];

export default function SchemesDirectoryClient() {
  const { language, setLanguage } = useSession();
  const [activeTab, setActiveTab] = useState<"verified" | "catalog">("verified");
  const [query, setQuery] = useState("");
  const [catalogState, setCatalogState] = useState("all");
  const [catalogTag, setCatalogTag] = useState("all");
  const [page, setPage] = useState(1);
  const [catalogLoading, setCatalogLoading] = useState(false);
  const [catalogData, setCatalogData] = useState<CatalogResponse | null>(null);

  const q = query.trim().toLowerCase();

  // Fetch paginated 2,066-scheme catalog from server API when in catalog tab
  useEffect(() => {
    if (activeTab !== "catalog") return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setCatalogLoading(true);
      try {
        const params = new URLSearchParams({
          q: query.trim(),
          state: catalogState,
          tag: catalogTag,
          page: String(page),
          limit: "24",
        });
        const res = await fetch(`/api/catalog?${params.toString()}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as CatalogResponse;
        if (!cancelled) setCatalogData(data);
      } catch {
        // Keep previous state on transient error
      } finally {
        if (!cancelled) setCatalogLoading(false);
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [activeTab, query, catalogState, catalogTag, page]);

  const totalCatalog = catalogData?.totalCatalogCount ?? 2066;
  const totalPages = catalogData
    ? Math.max(1, Math.ceil(catalogData.totalMatched / catalogData.limit))
    : 1;

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3F9]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        totalSchemes={SCHEMES_DATA.length}
      />

      {/* Directory Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#0F2749] via-[#132F5B] to-[#1E3A8A] px-4 py-10 text-white sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/20 px-3.5 py-1 text-xs font-bold text-amber-300">
              {language === "hi"
                ? `${SCHEMES_DATA.length} सत्यापित चेकर योजनाएं`
                : `${SCHEMES_DATA.length} Verified Checker Schemes`}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold text-slate-100">
              <Database className="h-3.5 w-3.5 text-amber-300" />
              <span>
                {language === "hi"
                  ? `${totalCatalog.toLocaleString("en-IN")} संपूर्ण आधिकारिक सूची`
                  : `${totalCatalog.toLocaleString("en-IN")} Full Official Directory`}
              </span>
            </span>
          </div>

          <h1 className="mt-3 font-serif text-3xl font-extrabold sm:text-4xl">
            {language === "hi"
              ? "सरकारी योजनाएं खोजें और पढ़ें"
              : "Browse & Search Government Schemes"}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {language === "hi"
              ? `यहाँ ${SCHEMES_DATA.length} सत्यापित योजनाओं की तुरंत पात्रता जाँच और पूरे भारत की ${totalCatalog.toLocaleString("en-IN")} आधिकारिक MyScheme योजनाओं की खोज उपलब्ध है।`
              : `Explore ${SCHEMES_DATA.length} rule-verified schemes for instant eligibility checks, or search all ${totalCatalog.toLocaleString("en-IN")} official Central & State schemes from myscheme.gov.in.`}
          </p>

          {/* Tab Switcher */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveTab("verified")}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                activeTab === "verified"
                  ? "bg-white text-[#0F2749] shadow-sm"
                  : "border border-white/25 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-600" />
              <span>
                {language === "hi"
                  ? `सत्यापित चेकर (${SCHEMES_DATA.length})`
                  : `Verified in Checker (${SCHEMES_DATA.length})`}
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveTab("catalog");
                setPage(1);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                activeTab === "catalog"
                  ? "bg-amber-400 text-[#0F2749] shadow-sm"
                  : "border border-white/25 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <Database className="h-4 w-4" />
              <span>
                {language === "hi"
                  ? `संपूर्ण आधिकारिक सूची (${totalCatalog.toLocaleString("en-IN")})`
                  : `Search All ${totalCatalog.toLocaleString("en-IN")} Schemes`}
              </span>
            </button>
          </div>

          {/* Search + State Filter Row */}
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <div className="flex w-full max-w-md items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 backdrop-blur-sm focus-within:border-amber-400/60 focus-within:bg-white/15">
              <Search className="h-4 w-4 text-slate-300" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder={
                  activeTab === "catalog"
                    ? language === "hi"
                      ? "2,066 योजनाओं में खोजें... (जैसे आवास, मुद्रा, मेघालय)"
                      : "Search all 2,066 schemes... (e.g. Awas, Mudra, Meghalaya)"
                    : language === "hi"
                      ? "योजना या राज्य खोजें... (जैसे PM-KISAN, राजस्थान)"
                      : "Search by scheme or state... (e.g. PM-KISAN, Rajasthan)"
                }
                className="w-full bg-transparent text-sm text-white placeholder-slate-300 outline-none"
              />
            </div>

            {activeTab === "catalog" && (
              <>
                <select
                  aria-label={language === "hi" ? "राज्य चुनें" : "Filter by state"}
                  value={catalogState}
                  onChange={(e) => {
                    setCatalogState(e.target.value);
                    setPage(1);
                  }}
                  className="rounded-xl border border-white/25 bg-[#0F2749] px-3.5 py-2.5 text-sm font-semibold text-white outline-none focus:border-amber-400"
                >
                  <option value="all">
                    {language === "hi"
                      ? "सभी राज्य एवं केंद्र"
                      : "All States & Central"}
                  </option>
                  {(catalogData?.states ?? ["Central"]).map((st) => (
                    <option key={st} value={st}>
                      {st === "Central"
                        ? language === "hi"
                          ? "केंद्र सरकार (संपूर्ण भारत)"
                          : "Central Government (All India)"
                        : st}
                    </option>
                  ))}
                </select>

                <select
                  aria-label={language === "hi" ? "विषय चुनें" : "Filter by topic"}
                  value={catalogTag}
                  onChange={(e) => {
                    setCatalogTag(e.target.value);
                    setPage(1);
                  }}
                  className="rounded-xl border border-white/25 bg-[#0F2749] px-3.5 py-2.5 text-sm font-semibold text-white outline-none focus:border-amber-400"
                >
                  <option value="all">
                    {language === "hi" ? "सभी विषय" : "All Topics"}
                  </option>
                  {[
                    ["scholarship", "Scholarship / छात्रवृत्ति"],
                    ["pension", "Pension / पेंशन"],
                    ["agriculture", "Agriculture & Farmers / कृषि"],
                    ["women", "Women & Child / महिला एवं बाल"],
                    ["health", "Health / स्वास्थ्य"],
                    ["housing", "Housing / आवास"],
                    ["education", "Education / शिक्षा"],
                    ["loan", "Loans & Business / ऋण एवं व्यवसाय"],
                    ["disability", "Disability / दिव्यांग"],
                    ["skill", "Skills & Employment / कौशल"],
                  ].map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </>
            )}

            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-5 py-2.5 text-xs font-extrabold text-[#0F2749] shadow-sm hover:bg-amber-400 transition sm:text-sm"
            >
              <span>
                {language === "hi"
                  ? "अपनी पात्रता जाँचें"
                  : "Check Your Eligibility"}
              </span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main
        id="workspace"
        className="mx-auto w-full max-w-[1200px] flex-1 space-y-10 px-4 py-8 sm:px-6"
      >
        {activeTab === "verified" ? (
          SECTIONS.map((sec) => {
            const items = SCHEMES_DATA.filter((s) => {
              if (s.group !== sec.group) return false;
              if (!q) return true;
              const blurb = getSchemeExplanation(s);
              return (
                s.scheme.toLowerCase().includes(q) ||
                s.slug.toLowerCase().includes(q) ||
                (s.scope_state ?? "").toLowerCase().includes(q) ||
                blurb.en.toLowerCase().includes(q) ||
                blurb.hi.includes(query.trim())
              );
            });

            if (items.length === 0) return null;

            return (
              <section key={sec.group}>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-300/80 pb-2.5">
                  <div>
                    <h2 className="font-serif text-2xl font-extrabold text-[#0F2749]">
                      {language === "hi" ? sec.titleHi : sec.titleEn}{" "}
                      <span className="text-base font-bold text-slate-500">
                        ({items.length})
                      </span>
                    </h2>
                    <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                      {language === "hi" ? sec.descHi : sec.descEn}
                    </p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {items.map((scheme) => {
                    const blurb = getSchemeExplanation(scheme);
                    return (
                      <article
                        key={scheme.slug}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${sec.badgeClass}`}
                            >
                              {language === "hi" ? sec.titleHi : sec.titleEn}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                              <Landmark className="h-3 w-3 text-[#132F5B]" />
                              <span>
                                {scheme.scope_state
                                  ? scheme.scope_state
                                  : language === "hi"
                                    ? "संपूर्ण भारत"
                                    : "All India"}
                              </span>
                            </span>
                          </div>

                          <h3 className="mt-3 font-serif text-lg font-extrabold leading-snug text-[#0F2749]">
                            <Link
                              href={`/schemes/${scheme.slug}`}
                              className="hover:underline"
                            >
                              {scheme.scheme}
                            </Link>
                          </h3>

                          <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                            {t(blurb, language)}
                          </p>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                          <Link
                            href={`/schemes/${scheme.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#132F5B] hover:underline"
                          >
                            <span>
                              {language === "hi"
                                ? "पूरे नियम पढ़ें"
                                : "Read full details"}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>

                          <a
                            href={scheme.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 rounded-lg bg-[#132F5B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0F2749] transition"
                          >
                            <span>
                              {language === "hi"
                                ? "आधिकारिक साइट"
                                : "myscheme.gov.in"}
                            </span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })
        ) : (
          /* Full 2,066-Scheme Official Directory View */
          <section className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-amber-200 bg-[#FFF8EB] px-4 py-3 text-xs text-[#0F2749]">
              <p className="font-semibold">
                {language === "hi"
                  ? `संपूर्ण MyScheme डेटासेट से ${catalogData ? catalogData.totalMatched.toLocaleString("en-IN") : totalCatalog.toLocaleString("en-IN")} योजनाएं मिलीं। "सत्यापित चेकर" वाली योजनाओं की तुरंत पात्रता जाँच होती है; बाकी के लिए आधिकारिक myscheme.gov.in पेज खोलें।`
                  : `Showing ${catalogData ? catalogData.totalMatched.toLocaleString("en-IN") : totalCatalog.toLocaleString("en-IN")} schemes from the full MyScheme directory. Schemes marked "Verified in Checker" support instant rule checks; for others, verify eligibility on myscheme.gov.in.`}
              </p>
            </div>

            {catalogLoading && !catalogData ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm font-semibold text-slate-600">
                {language === "hi"
                  ? "योजनाएं लोड हो रही हैं..."
                  : "Loading official directory..."}
              </div>
            ) : catalogData && catalogData.items.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm font-semibold text-slate-600">
                {language === "hi"
                  ? "इस खोज से कोई योजना नहीं मिली। दूसरा शब्द या राज्य चुनें।"
                  : "No schemes found for that search. Try a different keyword or state."}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {(catalogData?.items ?? []).map((item) => (
                    <article
                      key={item.slug}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                            <Landmark className="h-3 w-3 text-[#132F5B]" />
                            <span>
                              {item.state === "Central"
                                ? language === "hi"
                                  ? "केंद्र सरकार"
                                  : "Central"
                                : item.state}
                            </span>
                          </span>
                          {item.verified ? (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10.5px] font-bold text-emerald-800">
                              <CheckCircle2 className="h-3 w-3" />
                              <span>
                                {language === "hi"
                                  ? "सत्यापित चेकर"
                                  : "Verified in Checker"}
                              </span>
                            </span>
                          ) : (
                            <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[10.5px] font-semibold text-slate-600">
                              {language === "hi"
                                ? "आधिकारिक सूची"
                                : "Directory listing"}
                            </span>
                          )}
                        </div>

                        <h3 className="mt-2.5 font-serif text-base font-extrabold leading-snug text-[#0F2749]">
                          <Link
                            href={
                              item.verified
                                ? `/schemes/${item.slug}`
                                : `/directory/${item.slug}`
                            }
                            className="hover:underline"
                          >
                            {item.name}
                          </Link>
                        </h3>

                        {item.summary && (
                          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                            {item.summary}
                          </p>
                        )}
                      </div>

                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                        {item.verified ? (
                          <Link
                            href={`/schemes/${item.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-[#132F5B] hover:underline"
                          >
                            <span>
                              {language === "hi"
                                ? "नियम देखें"
                                : "Check rules"}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        ) : (
                          <Link
                            href={`/directory/${item.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#132F5B] hover:underline"
                          >
                            <span>
                              {language === "hi" ? "विवरण देखें" : "View summary"}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </Link>
                        )}

                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-[#132F5B] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0F2749] transition"
                        >
                          <span>myscheme.gov.in</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      disabled={page <= 1 || catalogLoading}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-[#0F2749] hover:bg-slate-50 disabled:opacity-40 transition"
                    >
                      {language === "hi" ? "पिछला" : "Previous"}
                    </button>
                    <span className="text-xs font-bold text-slate-600">
                      {language === "hi"
                        ? `पृष्ठ ${page} / ${totalPages}`
                        : `Page ${page} of ${totalPages}`}
                    </span>
                    <button
                      type="button"
                      disabled={page >= totalPages || catalogLoading}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="rounded-full border border-slate-300 bg-white px-4 py-1.5 text-xs font-bold text-[#0F2749] hover:bg-slate-50 disabled:opacity-40 transition"
                    >
                      {language === "hi" ? "अगला" : "Next"}
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </main>

      <Footer language={language} />
    </div>
  );
}
