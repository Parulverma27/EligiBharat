"use client";

import React from "react";
import { HOW_TO_STEPS, t } from "@/lib/copy";
import type { Language } from "@/types/scheme";

export interface HowToStripProps {
  language: Language;
}

export function HowToStrip({ language }: HowToStripProps) {
  return (
    <section
      aria-label={language === "hi" ? "यह कैसे काम करता है" : "How to use this site"}
      className="print-hide border-b border-slate-200/80 bg-white/90"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {HOW_TO_STEPS.map((step) => (
            <div
              key={step.num}
              className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] px-4 py-3 shadow-sm"
            >
              <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#132F5B] text-xs font-extrabold text-white">
                {step.num}
              </span>
              <div className="min-w-0">
                <h2 className="font-serif text-sm font-extrabold text-[#0F2749]">
                  {t(step.title, language)}
                </h2>
                <p className="mt-0.5 text-xs leading-snug text-slate-600">
                  {t(step.body, language)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
