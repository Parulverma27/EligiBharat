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
  EMPTY_CHAT_STATE,
  readSession,
  writeSession,
  type ChatMessage,
  type StoredChatState,
} from "@/lib/sessionStorage";
import type { Language, UserProfile } from "@/types/scheme";

export interface SessionContextValue {
  hydrated: boolean;
  language: Language;
  profile: UserProfile;
  chat: StoredChatState;
  setLanguage: (lang: Language) => void;
  setProfile: React.Dispatch<React.SetStateAction<UserProfile>>;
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
  const [profile, setProfile] = useState<UserProfile>(freshEmptyProfile);
  const [chat, setChat] = useState<StoredChatState>(freshEmptyChat);
  const [hydrated, setHydrated] = useState(false);

  // Effect 1: Read stored session once on mount and mark hydrated.
  useEffect(() => {
    const stored = readSession();
    if (stored) {
      setLanguageState(stored.language);
      setProfile(stored.profile);
      setChat(stored.chat);
    }
    setHydrated(true);
  }, []);

  // Effect 2: Persist session and update <html lang> only after hydration.
  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = language;
    writeSession({ language, profile, chat });
  }, [hydrated, language, profile, chat]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const appendChatMessages = useCallback((...msgs: ChatMessage[]) => {
    if (msgs.length === 0) return;
    setChat((prev) => ({
      ...prev,
      messages: [...prev.messages, ...msgs],
    }));
  }, []);

  // Clears the profile form only.
  const resetProfile = useCallback(() => {
    setProfile(freshEmptyProfile());
  }, []);

  const clearChat = useCallback(() => {
    setChat(freshEmptyChat());
  }, []);

  // Clears profile and chat while leaving language as it is.
  const clearMyData = useCallback(() => {
    setProfile(freshEmptyProfile());
    setChat(freshEmptyChat());
  }, []);

  const value = useMemo<SessionContextValue>(
    () => ({
      hydrated,
      language,
      profile,
      chat,
      setLanguage,
      setProfile,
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
      chat,
      setLanguage,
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
