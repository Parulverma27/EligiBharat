"use client";

import React, { useState } from "react";
import { MessageCircleMore, Send, Trash2 } from "lucide-react";
import { useSession } from "@/components/SessionProvider";
import { runConversationalTurn } from "@/lib/checker";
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

export function ChatPanel({
  profile,
  language,
  onProfileUpdate,
  onLanguageDetected,
}: ChatPanelProps) {
  const { chat, setChat, appendChatMessages, clearChat, clearMyData } =
    useSession();
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const { messages, askedFields, turnCount, nextQuestion } = chat;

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
        next_question_text: string | null;
      };

      onProfileUpdate(data.profile);
      onLanguageDetected(data.language);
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
      const fallback = runConversationalTurn(
        trimmed,
        profile,
        askedFields,
        turnCount,
        language
      );
      onProfileUpdate(fallback.profile);
      onLanguageDetected(fallback.language);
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
              onClick={clearChat}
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
        {/* Short Thread Area (grows only after messages exist) */}
        {messages.length > 0 ? (
          <div className="no-scrollbar min-h-[140px] max-h-[220px] space-y-2 overflow-y-auto rounded-xl border border-slate-200 bg-white p-2.5 text-xs shadow-inner">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`rounded-xl p-2.5 whitespace-pre-wrap ${
                  m.role === "user"
                    ? "ml-6 bg-[#132F5B] text-white"
                    : "mr-3 border border-slate-200 bg-slate-50 text-slate-800"
                }`}
              >
                <div className="mb-0.5 text-[10px] font-bold uppercase opacity-75">
                  {m.role === "user"
                    ? language === "hi"
                      ? "आप"
                      : "You"
                    : "EligiBharat"}
                </div>
                {m.content}
              </div>
            ))}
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

        {/* Follow-up Question Banner (when active) */}
        {nextQuestion && (
          <div className="rounded-xl border border-amber-300 bg-[#FFF6E0] px-3 py-2 text-[11.5px] text-[#0F2749]">
            <span className="font-extrabold">
              {language === "hi" ? "अगला सवाल: " : "Follow-up: "}
            </span>
            <span className="font-medium text-slate-800">{nextQuestion}</span>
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
                  ? "अंग्रेज़ी या हिंदी में एक वाक्य लिखें..."
                  : "Type one sentence in English or हिंदी..."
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
            onClick={clearMyData}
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
