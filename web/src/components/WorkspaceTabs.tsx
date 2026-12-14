"use client";

import React from "react";
import { MessageCircleMore, Scale, User } from "lucide-react";
import type { Language } from "@/types/scheme";

export type WorkspaceTab = "profile" | "results" | "ask";

export interface WorkspaceTabsProps {
  activeTab: WorkspaceTab;
  onTabChange: (tab: WorkspaceTab) => void;
  matchCount: number;
  language: Language;
}

export function WorkspaceTabs({
  activeTab,
  onTabChange,
  matchCount,
  language,
}: WorkspaceTabsProps) {
  const tabs: Array<{
    id: WorkspaceTab;
    labelEn: string;
    labelHi: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    {
      id: "profile",
      labelEn: "Profile",
      labelHi: "प्रोफ़ाइल",
      icon: User,
    },
    {
      id: "results",
      labelEn: "Results",
      labelHi: "परिणाम",
      icon: Scale,
      badge: matchCount,
    },
    {
      id: "ask",
      labelEn: "Ask",
      labelHi: "पूछें",
      icon: MessageCircleMore,
    },
  ];

  return (
    <div
      role="tablist"
      aria-label={
        language === "hi" ? "कार्यक्षेत्र टैब" : "Workspace sections"
      }
      className="mb-4 grid grid-cols-3 gap-1.5 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm lg:hidden"
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onTabChange(tab.id)}
            className={`inline-flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-bold transition ${
              isActive
                ? "bg-[#132F5B] text-white shadow-sm"
                : "text-[#0F2749] hover:bg-slate-100"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            <span>{language === "hi" ? tab.labelHi : tab.labelEn}</span>
            {typeof tab.badge === "number" && tab.badge > 0 && (
              <span
                aria-label={
                  language === "hi"
                    ? `${tab.badge} मेल खाती योजनाएं`
                    : `${tab.badge} matching schemes`
                }
                className={`inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                  isActive
                    ? "bg-amber-400 text-[#0F2749]"
                    : "bg-emerald-100 text-emerald-900"
                }`}
              >
                {tab.badge}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
