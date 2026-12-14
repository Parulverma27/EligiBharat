"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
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
    hydrated,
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
  const [activeTab, setActiveTab] = useState<WorkspaceTab>("profile");
  const initializedTab = useRef(false);

  // Set initial mobile tab once after hydration: profile if empty, else results.
  useEffect(() => {
    if (!hydrated || initializedTab.current) return;
    initializedTab.current = true;
    const isEmpty =
      profile.age === null &&
      !profile.state &&
      profile.annual_income_inr === null;
    setActiveTab(isEmpty ? "profile" : "results");
  }, [hydrated, profile.age, profile.state, profile.annual_income_inr]);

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

      {/* 3. Full-Width Status Bar + Two-Column Interactive Workspace */}
      <main
        id="workspace"
        className="relative z-20 mx-auto w-full max-w-[1200px] flex-1 px-4 pt-6 pb-8 sm:px-6 print:mt-0 print:max-w-none print:px-0 print:pt-0"
      >
        {/* Full-Width Horizontal Status & Category Bar */}
        <div className="print-hide mb-5">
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

        {/* Mobile Tabs (Profile | Results | Ask) */}
        <div className="print-hide">
          <WorkspaceTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            matchCount={counts.eligible + counts.possibly_eligible}
            language={language}
          />
        </div>

        {/* Two-Column Desktop Grid: Left (5 cols) = Profile + Compact Chat, Right (7 cols) = Scheme Results */}
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12 print:block">
          {/* Left Column (5 cols): Profile Form + Compact Chat */}
          <div className="print-hide space-y-5 lg:col-span-5">
            <div className={activeTab === "profile" ? "block" : "hidden lg:block"}>
              <ProfileForm
                profile={profile}
                language={language}
                onChange={setProfile}
                onReset={resetProfile}
                onClearMyData={clearMyData}
                nextQuestionText={nextQuestion.text}
              />
            </div>

            <div className={activeTab === "ask" ? "block" : "hidden lg:block"}>
              <ChatPanel
                profile={profile}
                language={language}
                onProfileUpdate={setProfile}
                onLanguageDetected={setLanguage}
              />
            </div>
          </div>

          {/* Right Column (7 cols): Wider Scheme Results List */}
          <div
            className={`${
              activeTab === "results"
                ? "block lg:col-span-7"
                : "hidden lg:block lg:col-span-7"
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
