"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Info,
  Landmark,
  Tag,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSession } from "@/components/SessionProvider";
import type { CatalogItem } from "@/lib/catalogSearch";
import { SCHEMES_DATA } from "@/lib/schemesData";

export function DirectoryDetailClient({
  item,
  benefits,
  documents,
}: {
  item: CatalogItem;
  benefits?: string;
  documents?: string;
}) {
  const { language, setLanguage } = useSession();

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3F9]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        totalSchemes={SCHEMES_DATA.length}
      />

      <main
        id="workspace"
        className="mx-auto w-full max-w-4xl flex-1 space-y-6 px-4 py-8 sm:px-6"
      >
        <div>
          <Link
            href="/schemes"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#132F5B] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>
              {language === "hi"
                ? "सभी योजनाओं की सूची पर वापस जाएं"
                : "Back to Schemes Directory"}
            </span>
          </Link>
        </div>

        <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700">
              <Landmark className="h-3.5 w-3.5 text-[#132F5B]" />
              <span>
                {item.state === "Central"
                  ? language === "hi"
                    ? "केंद्र सरकार (संपूर्ण भारत)"
                    : "Central Government (All India)"
                  : item.state}
              </span>
            </span>

            {item.verified ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>
                  {language === "hi"
                    ? "सत्यापित चेकर में उपलब्ध"
                    : "Available in Verified Checker"}
                </span>
              </span>
            ) : (
              <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-900">
                {language === "hi"
                  ? "आधिकारिक सूची (पात्रता जाँच नहीं हुई)"
                  : "Directory listing (not rule-checked)"}
              </span>
            )}
          </div>

          <h1 className="font-serif text-2xl font-extrabold text-[#0F2749] sm:text-3xl">
            {item.name}
          </h1>

          {item.summary && (
            <div className="space-y-1.5">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                {language === "hi" ? "संक्षिप्त विवरण (MyScheme से)" : "Summary (from MyScheme)"}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700">
                {item.summary}
              </p>
            </div>
          )}

          {(benefits || documents) && (
            <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-2">
              {benefits && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2749]">
                    {language === "hi"
                      ? "मुख्य लाभ (MyScheme से)"
                      : "Benefits (from MyScheme)"}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {benefits}
                  </p>
                </div>
              )}
              {documents && (
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2749]">
                    {language === "hi"
                      ? "आवश्यक दस्तावेज़ (MyScheme से)"
                      : "Documents usually asked for"}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {documents}
                  </p>
                </div>
              )}
            </div>
          )}

          {item.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-slate-400" />
              {item.tags.map((tg) => (
                <span
                  key={tg}
                  className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-semibold text-slate-700"
                >
                  {tg}
                </span>
              ))}
            </div>
          )}

          {item.verified ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
              <p className="font-semibold">
                {language === "hi"
                  ? "यह योजना हमारे सत्यापित पात्रता चेकर में शामिल है। पूरे नियम और अपना व्यक्तिगत नतीजा देखने के लिए चेकर पेज खोलें।"
                  : "This scheme is included in our rule-verified eligibility checker. Open the checker page to see your personal result."}
              </p>
              <Link
                href={`/schemes/${item.slug}`}
                className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-700 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-800 transition"
              >
                <span>
                  {language === "hi"
                    ? "पात्रता चेकर पेज खोलें"
                    : "Open Verified Checker Page"}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-[#FFF8EB] p-4 text-xs leading-relaxed text-[#0F2749]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
              <p>
                {language === "hi"
                  ? "यह योजना संपूर्ण 2,066 MyScheme डायरेक्टरी से ली गई है। इसके नियम अभी हमारे स्वचालित चेकर में सत्यापित नहीं हैं — कृपया आवेदन से पहले आधिकारिक myscheme.gov.in पेज पर पात्रता और दस्तावेज़ जाँचें।"
                  : "This scheme is shown from the full 2,066-scheme MyScheme directory. Its rules are not yet in our automated eligibility checker — please confirm full eligibility and documents on myscheme.gov.in before applying."}
              </p>
            </div>
          )}

          <div className="pt-2">
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#132F5B] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#0F2749] transition sm:w-auto"
            >
              <span>
                {language === "hi"
                  ? "आधिकारिक myscheme.gov.in पेज खोलें"
                  : "Open Official Page on myscheme.gov.in"}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </article>
      </main>

      <Footer language={language} />
    </div>
  );
}
