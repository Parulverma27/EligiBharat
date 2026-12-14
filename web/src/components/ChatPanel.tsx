"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  MessageCircleMore,
  Send,
  ThumbsDown,
  ThumbsUp,
  Trash2,
  Users,
} from "lucide-react";
import { useSession } from "@/components/SessionProvider";
import {
  getQuickRepliesForField,
  runSmartChatTurn,
} from "@/lib/chatAssistant";
import { CHAT_COPY, t } from "@/lib/copy";
import type { ChatMessage } from "@/lib/sessionStorage";
import type { Language, UserProfile } from "@/types/scheme";

export type { ChatMessage };

export interface ChatPanelProps {
  profile: UserProfile;
  language: Language;
  onProfileUpdate: (updated: UserProfile) => void;
  onLanguageDetected: (lang: Language) => void;
}

const QUICK_PERSONA_CHIPS: Array<{
  labelEn: string;
  labelHi: string;
  messageEn: string;
  messageHi: string;
}> = [
  {
    labelEn: "Widow (Rajasthan)",
    labelHi: "विधवा (राजस्थान)",
    messageEn:
      "I am a 68 years old SC widow in Rajasthan with annual income Rs 36,000 and BPL card.",
    messageHi:
      "मैं राजस्थान से 68 साल की विधवा महिला हूँ, SC वर्ग और BPL कार्ड धारक हूँ, मेरी वार्षिक आय 36000 है।",
  },
  {
    labelEn: "Student (UP)",
    labelHi: "छात्रा (यूपी)",
    messageEn:
      "I am a 16 year old SC female school student in Uttar Pradesh with family income Rs 1,20,000.",
    messageHi:
      "मैं उत्तर प्रदेश से 16 साल की SC छात्रा हूँ, परिवार की आय 1,20,000 है।",
  },
  {
    labelEn: "Farmer (Gujarat)",
    labelHi: "किसान (गुजरात)",
    messageEn:
      "I am a 32 year old ST farmer in Gujarat with annual income Rs 85,000 and BPL card.",
    messageHi:
      "मैं गुजरात से 32 साल का ST किसान हूँ, मेरी आय 85000 है और BPL कार्ड है।",
  },
];

/**
 * Safely renders **bold** text and [Label](url) internal/external links
 * inside chat bubbles without raw Markdown asterisks or unclickable URLs.
 */
function renderFormattedLine(line: string, isUser: boolean): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g;
  const tokens = line.split(tokenRegex);

  return tokens.map((token, idx) => {
    if (token.startsWith("**") && token.endsWith("**")) {
      return (
        <strong
          key={idx}
          className={isUser ? "font-bold text-white" : "font-bold text-[#0F2749]"}
        >
          {token.slice(2, -2)}
        </strong>
      );
    }

    const linkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch && linkMatch[1] && linkMatch[2]) {
      const label = linkMatch[1];
      const href = linkMatch[2];
      if (href.startsWith("/")) {
        return (
          <Link
            key={idx}
            href={href}
            className={
              isUser
                ? "font-semibold underline hover:opacity-90"
                : "font-semibold text-[#132F5B] underline hover:text-[#EA580C]"
            }
          >
            {label}
          </Link>
        );
      }
      return (
        <a
          key={idx}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={
            isUser
              ? "font-semibold underline hover:opacity-90"
              : "font-semibold text-[#132F5B] underline hover:text-[#EA580C]"
          }
        >
          {label}
        </a>
      );
    }

    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

function renderMessageContent(content: string, isUser: boolean) {
  const paragraphs = content.split("\n\n");
  return (
    <div className="space-y-1.5 leading-relaxed">
      {paragraphs.map((para, pIdx) => {
        const subLines = para.split("\n");
        return (
          <div key={pIdx} className="space-y-1">
            {subLines.map((line, lIdx) => (
              <p key={lIdx}>{renderFormattedLine(line, isUser)}</p>
            ))}
          </div>
        );
      })}
    </div>
  );
}

export function ChatPanel({
  profile,
  language,
  onProfileUpdate,
  onLanguageDetected,
}: ChatPanelProps) {
  const {
    chat,
    setChat,
    appendChatMessages,
    clearChat,
    clearMyData,
    familyMembers,
    activeMemberId,
    selectMember,
  } = useSession();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [nextQuestionField, setNextQuestionField] = useState<string | null>(
    null
  );
  const [feedbackById, setFeedbackById] = useState<
    Record<string, "up" | "down">
  >({});
  const threadRef = useRef<HTMLDivElement | null>(null);

  const { messages, askedFields, turnCount, nextQuestion } = chat;

  const activeField =
    nextQuestionField ??
    (askedFields.length > 0 ? askedFields[askedFields.length - 1] ?? null : null);
  const quickReplies = nextQuestion
    ? getQuickRepliesForField(activeField, language)
    : [];

  // Auto-scroll to latest message
  useEffect(() => {
    if (threadRef.current) {
      threadRef.current.scrollTop = threadRef.current.scrollHeight;
    }
  }, [messages.length, loading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: "user",
      content: trimmed,
    };
    appendChatMessages(userMsg);
    setInput("");
    setLoading(true);

    try {
      const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL ?? "";
      const endpoint = apiBase ? `${apiBase}/api/chat` : "/api/chat";
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          profile,
          asked_fields: askedFields,
          turn_count: turnCount,
          language,
        }),
      });

      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }

      const data = (await res.json()) as {
        reply: string;
        language: Language;
        profile: UserProfile;
        asked_fields: string[];
        turn_count: number;
        next_question_field: string | null;
        next_question_text: string | null;
      };

      onProfileUpdate(data.profile);
      onLanguageDetected(data.language);
      setNextQuestionField(data.next_question_field ?? null);
      setChat((prev) => ({
        messages: [
          ...prev.messages,
          { id: `a-${Date.now()}`, role: "assistant", content: data.reply },
        ],
        askedFields: data.asked_fields,
        turnCount: data.turn_count,
        nextQuestion: data.next_question_text,
      }));
    } catch {
      const fallback = runSmartChatTurn(
        trimmed,
        profile,
        askedFields,
        turnCount,
        language
      );
      onProfileUpdate(fallback.profile);
      onLanguageDetected(fallback.language);
      setNextQuestionField(fallback.next_question_field ?? null);
      setChat((prev) => ({
        messages: [
          ...prev.messages,
          { id: `a-${Date.now()}`, role: "assistant", content: fallback.reply },
        ],
        askedFields: fallback.asked_fields,
        turnCount: fallback.turn_count,
        nextQuestion: fallback.next_question_text,
      }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#EDF4FC] shadow-sm">
      {/* 1. Compact Navy Header */}
      <div className="flex items-center justify-between bg-[#132F5B] px-3.5 py-2.5 text-white">
        <div className="flex items-center gap-2">
          <MessageCircleMore className="h-4 w-4 fill-white text-[#132F5B]" />
          <h2 className="font-serif text-base font-bold tracking-wide">
            {t(CHAT_COPY.emptyTitle, language)}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setNextQuestionField(null);
                clearChat();
              }}
              className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium text-white hover:bg-white/25 transition"
            >
              {language === "hi" ? "चैट साफ़ करें" : "Clear chat"}
            </button>
          )}
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-white">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
            <span>{language === "hi" ? "ऑनलाइन" : "Online"}</span>
          </span>
        </div>
      </div>

      {/* 2. Compact Body */}
      <div className="p-3 space-y-2.5">
        {/* Family Member Switcher (shown when Family Mode has >1 member) */}
        {familyMembers.length > 1 && (
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-indigo-200 bg-indigo-50/70 px-2.5 py-1.5 text-[11px]">
            <span className="inline-flex items-center gap-1 font-extrabold text-indigo-950">
              <Users className="h-3.5 w-3.5 text-indigo-700" />
              <span>{language === "hi" ? "बातचीत:" : "Chatting for:"}</span>
            </span>
            {familyMembers.map((m) => {
              const active = m.id === activeMemberId;
              const ageTag =
                m.profile.age !== null
                  ? language === "hi"
                    ? ` (${m.profile.age} वर्ष)`
                    : ` (${m.profile.age}y)`
                  : "";
              const label =
                language === "hi"
                  ? m.relation === "self"
                    ? "स्वयं"
                    : m.relation === "child"
                      ? "बच्चा"
                      : m.relation === "spouse"
                        ? "जीवनसाथी"
                        : "माता-पिता"
                  : m.label;
              return (
                <button
                  key={m.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => selectMember(m.id)}
                  className={`rounded-full px-2.5 py-0.5 font-bold transition ${
                    active
                      ? "bg-[#132F5B] text-white shadow-sm"
                      : "border border-indigo-200 bg-white text-indigo-950 hover:border-[#132F5B]"
                  }`}
                >
                  {label}
                  {ageTag}
                </button>
              );
            })}
          </div>
        )}

        {/* Scrollable Thread Area (grows only after messages exist) */}
        {messages.length > 0 ? (
          <div
            ref={threadRef}
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            className="no-scrollbar min-h-[160px] max-h-[280px] space-y-2 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-inner"
          >
            {messages.map((m) => {
              const isUser = m.role === "user";
              const fb = feedbackById[m.id];
              return (
                <div
                  key={m.id}
                  className={`rounded-xl p-2.5 ${
                    isUser
                      ? "ml-8 bg-[#132F5B] text-white"
                      : "mr-2 border border-slate-200 bg-slate-50 text-slate-800"
                  }`}
                >
                  <div className="mb-1 text-[11px] font-bold uppercase tracking-wide opacity-70">
                    {isUser
                      ? language === "hi"
                        ? "आप"
                        : "You"
                      : "EligiBharat"}
                  </div>
                  {renderMessageContent(m.content, isUser)}
                  {!isUser && (
                    <div className="mt-2 flex flex-wrap items-center gap-2 border-t border-slate-200/70 pt-1.5 text-[11px] text-slate-500">
                      <span>
                        {language === "hi" ? "क्या यह मददगार था?" : "Helpful?"}
                      </span>
                      <button
                        type="button"
                        aria-label={language === "hi" ? "हाँ, मददगार" : "Helpful"}
                        aria-pressed={fb === "up"}
                        onClick={() =>
                          setFeedbackById((prev) => ({ ...prev, [m.id]: "up" }))
                        }
                        className={`rounded p-0.5 transition ${
                          fb === "up"
                            ? "text-emerald-700"
                            : "hover:text-emerald-700"
                        }`}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={
                          language === "hi" ? "नहीं, सुधार चाहिए" : "Not helpful"
                        }
                        aria-pressed={fb === "down"}
                        onClick={() =>
                          setFeedbackById((prev) => ({
                            ...prev,
                            [m.id]: "down",
                          }))
                        }
                        className={`rounded p-0.5 transition ${
                          fb === "down" ? "text-rose-700" : "hover:text-rose-700"
                        }`}
                      >
                        <ThumbsDown className="h-3.5 w-3.5" />
                      </button>
                      {fb === "up" && (
                        <span className="font-semibold text-emerald-700">
                          {language === "hi" ? "धन्यवाद!" : "Thanks!"}
                        </span>
                      )}
                      {fb === "down" && (
                        <a
                          href={`https://github.com/Parulverma27/EligiBharat/issues/new?title=${encodeURIComponent(
                            "[Chat feedback] Unhelpful reply"
                          )}&body=${encodeURIComponent(
                            `Reply shown:\n${m.content.slice(0, 400)}\n\nWhat went wrong:\n`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-rose-700 underline"
                        >
                          {language === "hi"
                            ? "समस्या रिपोर्ट करें"
                            : "Report issue"}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div className="mr-8 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-500">
                {language === "hi" ? "जाँच रहा है..." : "Checking..."}
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-xl border border-amber-200/80 bg-[#FFF8EB] px-3 py-2 text-[11.5px] leading-snug text-slate-700">
            {t(CHAT_COPY.exampleLine, language)}
          </div>
        )}

        {/* Single-Row Compact Persona Chips (Widow / Student / Farmer) */}
        <div className="grid grid-cols-3 gap-1.5">
          {QUICK_PERSONA_CHIPS.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() =>
                void sendMessage(
                  language === "hi" ? chip.messageHi : chip.messageEn
                )
              }
              className="rounded-xl border border-slate-200 bg-white px-2 py-1.5 text-center text-[11px] font-bold text-[#0F2749] shadow-sm hover:border-[#132F5B] hover:bg-blue-50/60 transition truncate"
            >
              {language === "hi" ? chip.labelHi : chip.labelEn}
            </button>
          ))}
        </div>

        {/* Follow-up Question Banner with One-Tap Quick Replies */}
        {nextQuestion && (
          <div className="rounded-xl border border-amber-300 bg-[#FFF6E0] px-3 py-2 text-[11.5px] text-[#0F2749]">
            <div>
              <span className="font-extrabold">
                {language === "hi" ? "अगला सवाल: " : "Follow-up: "}
              </span>
              <span className="font-medium text-slate-800">{nextQuestion}</span>
            </div>
            {quickReplies.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5">
                {quickReplies.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={loading}
                    onClick={() => void sendMessage(opt.value)}
                    className="rounded-full border border-[#132F5B]/30 bg-white px-3 py-1 text-[11px] font-bold text-[#132F5B] shadow-sm hover:bg-[#132F5B] hover:text-white disabled:opacity-50 transition"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Input + Send Row */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="flex items-center gap-2"
        >
          <div className="relative flex flex-1 items-center rounded-full border border-slate-300 bg-white px-3.5 py-2 shadow-sm focus-within:border-[#132F5B]">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                language === "hi"
                  ? "अंग्रेज़ी या हिंदी में पूछें (जैसे: \"PM-KISAN\" या \"मेरी उम्र 25 है\")..."
                  : "Ask in English or हिंदी (e.g. \"PM-KISAN\" or \"I am 25, Delhi\")..."
              }
              className="w-full bg-transparent text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label={language === "hi" ? "संदेश भेजें" : "Send message"}
            className="flex h-9 w-10 shrink-0 items-center justify-center rounded-xl bg-[#132F5B] text-white shadow-sm hover:bg-[#0F2749] disabled:opacity-60 transition"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>

        {/* Compact Footer Row: Privacy Hint + Clear my data */}
        <div className="flex items-center justify-between border-t border-slate-200/80 pt-2 text-[11px]">
          <span className="font-medium text-slate-500">
            {language === "hi"
              ? "केवल इस ब्राउज़र में सहेजा गया"
              : "Saved only in this browser"}
          </span>
          <button
            type="button"
            onClick={() => {
              setNextQuestionField(null);
              clearMyData();
            }}
            className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-bold text-rose-700 hover:bg-rose-50 transition"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>
              {language === "hi" ? "मेरा डेटा मिटाएं" : "Clear my data"}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
