"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { EMPTY_PROFILE } from "@/lib/checker";
import {
  createDefaultSelfMember,
  EMPTY_CHAT_STATE,
  readSession,
  writeSession,
  type ChatMessage,
  type FamilyMember,
  type FamilyRelation,
  type StoredChatState,
} from "@/lib/sessionStorage";
import type { Language, UserProfile } from "@/types/scheme";

export interface SessionContextValue {
  hydrated: boolean;
  language: Language;
  profile: UserProfile;
  familyMembers: FamilyMember[];
  activeMemberId: string;
  savedSlugs: string[];
  chat: StoredChatState;
  setLanguage: (lang: Language) => void;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
  selectMember: (id: string) => void;
  addFamilyMember: (relation: Exclude<FamilyRelation, "self">) => void;
  removeFamilyMember: (id: string) => void;
  toggleSavedSlug: (slug: string) => void;
  setChat: React.Dispatch<React.SetStateAction<StoredChatState>>;
  appendChatMessages: (...msgs: ChatMessage[]) => void;
  resetProfile: () => void;
  clearChat: () => void;
  clearMyData: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

function freshEmptyProfile(): UserProfile {
  return { ...EMPTY_PROFILE, categories: [] };
}

function freshEmptyChat(): StoredChatState {
  return { ...EMPTY_CHAT_STATE, messages: [], askedFields: [] };
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  // First render is always English, an empty profile, and no chat so it matches SSR.
  const [language, setLanguageState] = useState<Language>("en");
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(() => [
    createDefaultSelfMember(),
  ]);
  const [activeMemberId, setActiveMemberId] = useState<string>("self");
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [chat, setChat] = useState<StoredChatState>(freshEmptyChat);
  const [hydrated, setHydrated] = useState(false);

  const activeMember = useMemo(
    () => familyMembers.find((m) => m.id === activeMemberId) ?? familyMembers[0]!,
    [familyMembers, activeMemberId]
  );

  const profile = activeMember.profile;

  // Effect 1: Read stored session once on mount and mark hydrated.
  useEffect(() => {
    const stored = readSession();
    if (stored) {
      setLanguageState(stored.language);
      setFamilyMembers(
        stored.familyMembers ?? [createDefaultSelfMember(stored.profile)]
      );
      setActiveMemberId(stored.activeMemberId ?? "self");
      setSavedSlugs(stored.savedSlugs ?? []);
      setChat(stored.chat);
    }
    setHydrated(true);
  }, []);

  // Effect 2: Persist session and update <html lang> only after hydration.
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = language;
    writeSession({
      language,
      profile,
      chat,
      familyMembers,
      activeMemberId,
      savedSlugs,
    });
  }, [hydrated, language, profile, chat, familyMembers, activeMemberId, savedSlugs]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const setProfile: React.Dispatch<React.SetStateAction<UserProfile>> = useCallback(
    (updater) => {
      setFamilyMembers((prev) =>
        prev.map((m) => {
          if (m.id !== activeMemberId) return m;
          const nextProfile =
            typeof updater === "function" ? updater(m.profile) : updater;
          return { ...m, profile: nextProfile };
        })
      );
    },
    [activeMemberId]
  );

  const selectMember = useCallback((id: string) => {
    setActiveMemberId(id);
  }, []);

  const addFamilyMember = useCallback(
    (relation: Exclude<FamilyRelation, "self">) => {
      setFamilyMembers((prev) => {
        if (prev.length >= 6) return prev;
        const selfMember = prev.find((m) => m.id === "self") ?? prev[0];
        const countSame = prev.filter((m) => m.relation === relation).length;
        const baseLabel =
          relation === "child"
            ? "Child"
            : relation === "spouse"
              ? "Spouse"
              : "Parent";
        const label = countSame > 0 ? `${baseLabel} ${countSame + 1}` : baseLabel;
        const id = `${relation}-${Date.now()}`;

        // Inherit household state, income, categories, and BPL from Myself so users don't re-type them
        const inherited: UserProfile = {
          ...freshEmptyProfile(),
          state: selfMember?.profile.state ?? null,
          annual_income_inr: selfMember?.profile.annual_income_inr ?? null,
          categories: [...(selfMember?.profile.categories ?? [])],
          is_bpl: selfMember?.profile.is_bpl ?? null,
          occupation: relation === "child" ? "student" : null,
          is_student: relation === "child" ? true : null,
        };

        const nextMember: FamilyMember = {
          id,
          relation,
          label,
          profile: inherited,
        };
        setActiveMemberId(id);
        return [...prev, nextMember];
      });
    },
    []
  );

  const removeFamilyMember = useCallback(
    (id: string) => {
      if (id === "self") return;
      setFamilyMembers((prev) => prev.filter((m) => m.id !== id));
      setActiveMemberId((curr) => (curr === id ? "self" : curr));
    },
    []
  );

  const toggleSavedSlug = useCallback((slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const appendChatMessages = useCallback((...msgs: ChatMessage[]) => {
    if (msgs.length === 0) return;
    setChat((prev) => ({
      ...prev,
      messages: [...prev.messages, ...msgs],
    }));
  }, []);

  // Clears the active member's profile form only.
  const resetProfile = useCallback(() => {
    setProfile(freshEmptyProfile());
  }, [setProfile]);

  const clearChat = useCallback(() => {
    setChat(freshEmptyChat());
  }, []);

  // Clears all family profiles, saved shortlist, and chat while leaving language as it is.
  const clearMyData = useCallback(() => {
    setFamilyMembers([createDefaultSelfMember()]);
    setActiveMemberId("self");
    setSavedSlugs([]);
    setChat(freshEmptyChat());
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      hydrated,
      language,
      profile,
      familyMembers,
      activeMemberId,
      savedSlugs,
      chat,
      setLanguage,
      setProfile,
      selectMember,
      addFamilyMember,
      removeFamilyMember,
      toggleSavedSlug,
      setChat,
      appendChatMessages,
      resetProfile,
      clearChat,
      clearMyData,
    }),
    [
      hydrated,
      language,
      profile,
      familyMembers,
      activeMemberId,
      savedSlugs,
      chat,
      setLanguage,
      setProfile,
      selectMember,
      addFamilyMember,
      removeFamilyMember,
      toggleSavedSlug,
      appendChatMessages,
      resetProfile,
      clearChat,
      clearMyData,
    ]
  );

  return (
    <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
  );
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return ctx;
}
