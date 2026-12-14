"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Landmark, Search } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSession } from "@/components/SessionProvider";
import { t } from "@/lib/copy";
import { getSchemeExplanation } from "@/lib/schemeExplain";
import { SCHEMES_DATA } from "@/lib/schemesData";
import type { SchemeGroup } from "@/types/scheme";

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
    titleEn: "Pensions",
    titleHi: "पेंशन योजनाएं",
    descEn: "Monthly financial support for senior citizens, widows, persons with disabilities, and unorganised workers.",
    descHi: "बुज़ुर्गों, विधवाओं, दिव्यांग नागरिकों और असंगठित कामगारों के लिए नियमित पेंशन सहायता।",
    badgeClass: "bg-[#E6E6FA] text-[#312E81]",
  },
  {
    group: "scholarship",
    titleEn: "Scholarships",
    titleHi: "छात्रवृत्ति योजनाएं",
    descEn: "Education support for school, college, minority, SC, ST, OBC, girl, and disabled students.",
    descHi: "स्कूल, कॉलेज, अल्पसंख्यक, SC, ST, OBC, छात्राओं और दिव्यांग छात्रों की पढ़ाई के लिए सहायता।",
    badgeClass: "bg-[#DBEAFE] text-[#1E3A8A]",
  },
  {
    group: "farmer",
    titleEn: "Farmer Support",
    titleHi: "किसान सहायता योजनाएं",
    descEn: "Income support, crop insurance, crop loans, and farm tool support for Indian farmers.",
    descHi: "किसानों के लिए आय सहायता, फसल बीमा, कृषि ऋण और खेती के उपकरणों के लिए मदद।",
    badgeClass: "bg-[#DCFCE7] text-[#14532D]",
  },
  {
    group: "women_family",
    titleEn: "Women & Family",
    titleHi: "महिला एवं परिवार योजनाएं",
    descEn: "Support for young girls' savings, maternity care, and clean LPG cooking fuel for households.",
    descHi: "बेटियों की बचत, मातृत्व सहायता और परिवारों के लिए स्वच्छ LPG गैस कनेक्शन।",
    badgeClass: "bg-[#FCE7F3] text-[#831843]",
  },
];

export default function SchemesDirectoryClient() {
  const { language, setLanguage } = useSession();
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3F9]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        totalSchemes={SCHEMES_DATA.length}
      />

      {/* Directory Hero */}
      <section className="border-b border-slate-200 bg-gradient-to-r from-[#0F2749] via-[#132F5B] to-[#1E3A8A] px-4 py-12 text-white sm:px-6">
        <div className="mx-auto max-w-[1200px]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/20 px-3.5 py-1 text-xs font-bold text-amber-300">
            {language === "hi"
              ? `${SCHEMES_DATA.length} जाँची हुई योजनाएं`
              : `${SCHEMES_DATA.length} Checked Schemes`}
          </span>
          <h1 className="mt-3 font-serif text-3xl font-extrabold sm:text-4xl">
            {language === "hi"
              ? "सभी सरकारी योजनाएं पढ़ें"
              : "Browse All Government Schemes"}
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {language === "hi"
              ? "यहाँ पेंशन, छात्रवृत्ति, किसान और महिला एवं परिवार की सभी 30 योजनाएं आसान भाषा में दी गई हैं। किसी भी योजना पर क्लिक कर पूरे नियम और आधिकारिक लिंक देखें।"
              : "Read all 30 schemes across pensions, scholarships, farmer support, and women & family in plain language. Click any scheme to see who it is for and its official myscheme.gov.in link."}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <div className="flex w-full max-w-md items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 backdrop-blur-sm focus-within:border-amber-400/60 focus-within:bg-white/15">
              <Search className="h-4 w-4 text-slate-300" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  language === "hi"
                    ? "योजना या राज्य खोजें... (जैसे PM-KISAN, राजस्थान)"
                    : "Search by scheme or state... (e.g. PM-KISAN, Rajasthan)"
                }
                className="w-full bg-transparent text-sm text-white placeholder-slate-300 outline-none"
              />
            </div>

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

      {/* Grouped Directory */}
      <main
        id="workspace"
        className="mx-auto w-full max-w-[1200px] flex-1 space-y-10 px-4 py-8 sm:px-6"
      >
        {SECTIONS.map((sec) => {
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
        })}
      </main>

      <Footer language={language} />
    </div>
  );
}
