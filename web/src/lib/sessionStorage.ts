import { EMPTY_PROFILE } from "@/lib/checker";
import type { Language, UserProfile } from "@/types/scheme";

export const SESSION_STORAGE_KEY = "eligibharat.v1";

export type FamilyRelation = "self" | "spouse" | "child" | "parent";

export interface FamilyMember {
  id: string;
  relation: FamilyRelation;
  label: string;
  profile: UserProfile;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface StoredChatState {
  messages: ChatMessage[];
  askedFields: string[];
  turnCount: number;
  nextQuestion: string | null;
}

export interface StoredSession {
  language: Language;
  profile: UserProfile;
  chat: StoredChatState;
  familyMembers?: FamilyMember[];
  activeMemberId?: string;
  savedSlugs?: string[];
}

export const EMPTY_CHAT_STATE: StoredChatState = {
  messages: [],
  askedFields: [],
  turnCount: 0,
  nextQuestion: null,
};

export function createDefaultSelfMember(profile?: UserProfile): FamilyMember {
  return {
    id: "self",
    relation: "self",
    label: "Myself",
    profile: profile
      ? { ...EMPTY_PROFILE, ...profile, categories: [...profile.categories] }
      : { ...EMPTY_PROFILE, categories: [] },
  };
}

function isValidLanguage(value: unknown): value is Language {
  return value === "en" || value === "hi";
}

function isValidRelation(value: unknown): value is FamilyRelation {
  return (
    value === "self" ||
    value === "spouse" ||
    value === "child" ||
    value === "parent"
  );
}

function isValidChatMessage(value: unknown): value is ChatMessage {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    (record.role === "user" || record.role === "assistant") &&
    typeof record.content === "string"
  );
}

function sanitizeProfile(value: unknown): UserProfile {
  if (!value || typeof value !== "object") {
    return { ...EMPTY_PROFILE, categories: [] };
  }
  const raw = value as Partial<UserProfile>;
  return {
    ...EMPTY_PROFILE,
    ...raw,
    categories: Array.isArray(raw.categories) ? raw.categories : [],
  };
}

function sanitizeFamilyMembers(
  value: unknown,
  fallbackProfile: UserProfile
): FamilyMember[] {
  if (!Array.isArray(value) || value.length === 0) {
    return [createDefaultSelfMember(fallbackProfile)];
  }
  const members: FamilyMember[] = [];
  for (const item of value) {
    if (!item || typeof item !== "object") continue;
    const raw = item as Record<string, unknown>;
    if (typeof raw.id !== "string" || !isValidRelation(raw.relation)) continue;
    members.push({
      id: raw.id,
      relation: raw.relation,
      label: typeof raw.label === "string" && raw.label.trim() ? raw.label : "Member",
      profile: sanitizeProfile(raw.profile),
    });
  }
  if (!members.some((m) => m.id === "self")) {
    members.unshift(createDefaultSelfMember(fallbackProfile));
  }
  return members.slice(0, 6);
}

function sanitizeChat(value: unknown): StoredChatState {
  if (!value || typeof value !== "object") {
    return { ...EMPTY_CHAT_STATE, messages: [], askedFields: [] };
  }
  const raw = value as Partial<StoredChatState>;
  const messages = Array.isArray(raw.messages)
    ? raw.messages.filter(isValidChatMessage)
    : [];
  const askedFields = Array.isArray(raw.askedFields)
    ? raw.askedFields.filter((f): f is string => typeof f === "string")
    : [];
  const turnCount =
    typeof raw.turnCount === "number" && Number.isFinite(raw.turnCount) && raw.turnCount >= 0
      ? raw.turnCount
      : 0;
  const nextQuestion = typeof raw.nextQuestion === "string" ? raw.nextQuestion : null;

  return {
    messages,
    askedFields,
    turnCount,
    nextQuestion,
  };
}

export function readSession(): StoredSession | null {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return null;

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;

    const record = parsed as Record<string, unknown>;
    const profile = sanitizeProfile(record.profile);
    const familyMembers = sanitizeFamilyMembers(record.familyMembers, profile);
    const activeMemberId =
      typeof record.activeMemberId === "string" &&
      familyMembers.some((m) => m.id === record.activeMemberId)
        ? record.activeMemberId
        : "self";

    const savedSlugs = Array.isArray(record.savedSlugs)
      ? Array.from(
          new Set(
            record.savedSlugs.filter((s): s is string => typeof s === "string")
          )
        )
      : [];

    return {
      language: isValidLanguage(record.language) ? record.language : "en",
      profile,
      chat: sanitizeChat(record.chat),
      familyMembers,
      activeMemberId,
      savedSlugs,
    };
  } catch {
    return null;
  }
}

export function writeSession(session: StoredSession): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    const serialized = JSON.stringify(session);
    window.localStorage.setItem(SESSION_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota, privacy mode, or serialization errors.
  }
}

export function clearSession(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}
