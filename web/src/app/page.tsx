"use client";

import React, { useMemo, useState } from "react";
import { ChatPanel } from "@/components/ChatPanel";
import {
  EligibilitySummary,
  type GroupFilter,
  type StatusFilter,
} from "@/components/EligibilitySummary";
import { Footer } from "@/components/Footer";
import { HeroBanner } from "@/components/HeroBanner";
import { HowToStrip } from "@/components/HowToStrip";
import { Navbar } from "@/components/Navbar";
import { ProfileForm } from "@/components/ProfileForm";
import { SchemeResultsList } from "@/components/SchemeResultsList";
import { useSession } from "@/components/SessionProvider";
import { WorkspaceTabs, type WorkspaceTab } from "@/components/WorkspaceTabs";
import { evaluateAllSchemes, pickNextQuestion } from "@/lib/checker";
import { SCHEMES_DATA } from "@/lib/schemesData";

export default function HomePage() {
  const {
    language,
    setLanguage,
    profile,
    setProfile,
    chat,
    resetProfile,
    clearMyData,
  } = useSession();
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [groupFilter, setGroupFilter] = useState<GroupFilter>("all");
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("ask");

  const { counts, results } = useMemo(
    () => evaluateAllSchemes(profile),
    [profile]
  );

  const nextQuestion = useMemo(
    () => pickNextQuestion(results, chat.askedFields, language),
    [results, chat.askedFields, language]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3F9]">
      {/* 1. Top Navy Disclaimer Strip & Main Navbar */}
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        totalSchemes={SCHEMES_DATA.length}
      />

      {/* 2. Civic Hero Banner + 3-Step Citizen How-To Strip */}
      <div className="print-hide">
        <HeroBanner language={language} />
        <HowToStrip language={language} />
      </div>

      {/* 3. Three-Column Interactive Workspace with Clean Top Gap Below Hero */}
      <main
        id="workspace"
        className="relative z-20 mx-auto w-full max-w-[1440px] flex-1 px-4 pt-7 pb-8 sm:px-6 print:mt-0 print:px-0 print:pt-0"
      >
        <div className="print-hide">
          <WorkspaceTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            matchCount={counts.eligible + counts.possibly_eligible}
            language={language}
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 print:block">
          {/* Left Column (3 cols): AI Chat Assistant with Robot Mascot */}
          <div
            className={`print-hide ${
              activeTab === "ask"
                ? "block lg:col-span-3"
                : "hidden lg:block lg:col-span-3"
            }`}
          >
            <ChatPanel
              profile={profile}
              language={language}
              onProfileUpdate={setProfile}
              onLanguageDetected={setLanguage}
            />
          </div>

          {/* Middle Column (4 cols): Your Profile Card + Eligibility Summary Card */}
          <div
            className={`print-hide ${
              activeTab === "profile"
                ? "block space-y-5 lg:col-span-4"
                : "hidden space-y-5 lg:block lg:col-span-4"
            }`}
          >
            <ProfileForm
              profile={profile}
              language={language}
              onChange={setProfile}
              onReset={resetProfile}
              onClearMyData={clearMyData}
              nextQuestionText={nextQuestion.text}
            />
            <EligibilitySummary
              counts={counts}
              totalSchemes={SCHEMES_DATA.length}
              language={language}
              selectedStatus={statusFilter}
              selectedGroup={groupFilter}
              onSelectStatus={setStatusFilter}
              onSelectGroup={setGroupFilter}
            />
          </div>

          {/* Right Column (5 cols): Illustrated Scheme Result Cards */}
          <div
            className={`${
              activeTab === "results"
                ? "block lg:col-span-5"
                : "hidden lg:block lg:col-span-5"
            } print:block`}
          >
            <SchemeResultsList
              results={results}
              counts={counts}
              language={language}
              profile={profile}
              statusFilter={statusFilter}
              groupFilter={groupFilter}
              onStatusFilterChange={setStatusFilter}
            />
          </div>
        </div>
      </main>

      {/* 4. Deep Navy Footer */}
      <Footer language={language} />
    </div>
  );
}
