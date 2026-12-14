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
import type { CheckerEvaluation, EligibilityStatus } from "@/types/scheme";

const STATUS_RANK: Record<EligibilityStatus, number> = {
  eligible: 0,
  possibly_eligible: 1,
  need_more_info: 2,
  not_eligible: 3,
};

export default function HomePage() {
  const {
    hydrated,
    language,
    setLanguage,
    profile,
    setProfile,
    familyMembers,
    activeMemberId,
    selectMember,
    addFamilyMember,
    removeFamilyMember,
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

  // Evaluate active member (for next-question hint) and all family members (Option B Family Mode)
  const activeEval = useMemo(() => evaluateAllSchemes(profile), [profile]);

  const { counts, results, matchedMembersBySlug, anyMemberHasCore } = useMemo(() => {
    const memberHasCore = (m: (typeof familyMembers)[number]) =>
      m.profile.age !== null &&
      Boolean(m.profile.state) &&
      m.profile.annual_income_inr !== null;

    if (familyMembers.length <= 1) {
      return {
        counts: activeEval.counts,
        results: activeEval.results,
        matchedMembersBySlug: {} as Record<string, string[]>,
        anyMemberHasCore: familyMembers.some(memberHasCore),
      };
    }

    // Combine across all household members: pick best status per scheme & track who qualifies
    const perMember = familyMembers.map((m) => ({
      member: m,
      eval: evaluateAllSchemes(m.profile),
      hasCore: memberHasCore(m),
    }));

    const bestBySlug = new Map<string, CheckerEvaluation>();
    const matchedMap: Record<string, string[]> = {};

    for (const { member, eval: ev, hasCore } of perMember) {
      const label =
        member.profile.age !== null
          ? `${member.label} (${member.profile.age}y)`
          : member.label;

      for (const r of ev.results) {
        if (
          hasCore &&
          (r.status === "eligible" || r.status === "possibly_eligible")
        ) {
          if (!matchedMap[r.slug]) matchedMap[r.slug] = [];
          matchedMap[r.slug]!.push(label);
        }

        const existing = bestBySlug.get(r.slug);
        if (!existing || STATUS_RANK[r.status] < STATUS_RANK[existing.status]) {
          bestBySlug.set(r.slug, r);
        }
      }
    }

    const mergedResults = Array.from(bestBySlug.values()).sort((a, b) => {
      const diff = STATUS_RANK[a.status] - STATUS_RANK[b.status];
      return diff !== 0 ? diff : a.scheme.localeCompare(b.scheme);
    });

    const mergedCounts = {
      eligible: mergedResults.filter((r) => r.status === "eligible").length,
      possibly_eligible: mergedResults.filter(
        (r) => r.status === "possibly_eligible"
      ).length,
      need_more_info: mergedResults.filter((r) => r.status === "need_more_info")
        .length,
      not_eligible: mergedResults.filter((r) => r.status === "not_eligible")
        .length,
    };

    return {
      counts: mergedCounts,
      results: mergedResults,
      matchedMembersBySlug: matchedMap,
      anyMemberHasCore: perMember.some((p) => p.hasCore),
    };
  }, [familyMembers, activeEval]);

  const nextQuestion = useMemo(
    () => pickNextQuestion(activeEval.results, [], language),
    [activeEval.results, language]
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
        className="relative z-20 mx-auto w-full max-w-[1440px] flex-1 px-4 pt-6 pb-8 sm:px-6 print:mt-0 print:max-w-none print:px-0 print:pt-0"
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
        <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 print:block">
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
                familyMembers={familyMembers}
                activeMemberId={activeMemberId}
                onSelectMember={selectMember}
                onAddMember={addFamilyMember}
                onRemoveMember={removeFamilyMember}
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
                ? "block lg:col-span-7 lg:flex lg:flex-col"
                : "hidden lg:col-span-7 lg:flex lg:flex-col"
            } print:block`}
          >
            <SchemeResultsList
              results={results}
              counts={counts}
              language={language}
              profile={profile}
              hasAnyCoreProfile={anyMemberHasCore}
              matchedMembersBySlug={matchedMembersBySlug}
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
