"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Cpu,
  HelpCircle,
  MessageCircleMore,
  Search,
  UserCheck,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSession } from "@/components/SessionProvider";
import { SCHEMES_DATA } from "@/lib/schemesData";

interface FaqItem {
  category: "citizen" | "research";
  qEn: string;
  qHi: string;
  aEn: string;
  aHi: string;
}

const FAQ_ITEMS: FaqItem[] = [
  // Citizen-first Q&A ("For you / आपके लिए")
  {
    category: "citizen",
    qEn: "Is this the government?",
    qHi: "क्या यह सरकारी वेबसाइट है?",
    aEn: "No. EligiBharat is a free student project, not a government office. Always open myscheme.gov.in and check the official rules before you apply.",
    aHi: "नहीं। EligiBharat एक मुफ्त छात्र परियोजना है, कोई सरकारी दफ्तर नहीं। आवेदन करने से पहले हमेशा myscheme.gov.in पर आधिकारिक नियम जाँचें।",
  },
  {
    category: "citizen",
    qEn: "Do you take Aadhaar, bank details, or OTP?",
    qHi: "क्या आप आधार, बैंक खाता या OTP लेते हैं?",
    aEn: "No. Never enter your Aadhaar number, bank account number, or OTP here. We only ask simple details like age, state, and yearly income.",
    aHi: "नहीं। यहाँ कभी भी अपना आधार नंबर, बैंक खाता नंबर या OTP न डालें। हम सिर्फ उम्र, राज्य और सालाना आय जैसी सामान्य बातें पूछते हैं।",
  },
  {
    category: "citizen",
    qEn: "Do you apply for me?",
    qHi: "क्या आप मेरे लिए फ़ॉर्म भरते हैं?",
    aEn: "No. We only show which schemes may match you and give you the official link. You apply yourself on the official government website or at a nearby CSC / Jan Seva Kendra.",
    aHi: "नहीं। हम सिर्फ यह दिखाते हैं कि कौन-सी योजनाएं आपसे मिल सकती हैं और आधिकारिक लिंक देते हैं। आवेदन आपको सरकारी वेबसाइट या नजदीकी जन सेवा केंद्र (CSC) पर खुद करना होता है।",
  },
  {
    category: "citizen",
    qEn: "What does “Looks eligible” mean?",
    qHi: "“पात्र दिखते हैं” का क्या मतलब है?",
    aEn: "It means you match all the rules we can check here (such as age, state, income, and category). Still, the government office makes the final decision after checking your documents.",
    aHi: "इसका मतलब है कि जो नियम हम यहाँ जाँच सकते हैं (जैसे उम्र, राज्य, आय और वर्ग), वे पूरे हैं। फिर भी अंतिम फैसला आपके कागज़ देखने के बाद सरकारी दफ्तर ही करता है।",
  },
  {
    category: "citizen",
    qEn: "What does “Check extra conditions” mean?",
    qHi: "“और शर्तें जाँचें” का क्या मतलब है?",
    aEn: "Your main rules match, but the scheme has extra conditions we cannot verify here — such as land papers, bank account type, or not taking another scholarship. Read those conditions on the official page.",
    aHi: "आपके मुख्य नियम पूरे हैं, लेकिन इस योजना में कुछ और शर्तें हैं जिन्हें हम यहाँ नहीं जाँच सकते — जैसे ज़मीन के कागज़, बैंक खाता या कोई और छात्रवृत्ति न लेना। उन्हें आधिकारिक पेज पर पढ़ें।",
  },
  {
    category: "citizen",
    qEn: "Why do you ask age, state, and income?",
    qHi: "आप उम्र, राज्य और आय क्यों पूछते हैं?",
    aEn: "Most pension, scholarship, farmer, and family schemes depend on those three facts. We never guess missing details — if something is empty, we ask instead of giving a wrong answer.",
    aHi: "ज़्यादातर पेंशन, छात्रवृत्ति, किसान और परिवार योजनाएं इन्हीं तीन बातों पर निर्भर करती हैं। हम खाली जानकारी का अंदाज़ा कभी नहीं लगाते — गलत जवाब देने के बजाय आपसे पूछते हैं।",
  },
  {
    category: "citizen",
    qEn: "How many schemes are on this site?",
    qHi: "इस वेबसाइट पर कितनी योजनाएं हैं?",
    aEn: `This site checks ${SCHEMES_DATA.length} rule-verified schemes instantly across scholarships, pensions, farmers, women & family, housing, livelihood/loans, and disability — plus lets you search all 2,066 official MyScheme schemes in the directory.`,
    aHi: `यह साइट अभी ${SCHEMES_DATA.length} सत्यापित योजनाओं की तुरंत पात्रता जाँच करती है (छात्रवृत्ति, पेंशन, किसान, महिला एवं परिवार, आवास, आजीविका/ऋण और दिव्यांग सहायता) और डायरेक्टरी में सभी 2,066 आधिकारिक MyScheme योजनाएं खोजने की सुविधा देती है।`,
  },
  {
    category: "citizen",
    qEn: "Is my data sent to a company or saved on a server?",
    qHi: "क्या मेरा डेटा किसी कंपनी या सर्वर पर सेव होता है?",
    aEn: "No login and no profile database. Your profile and chat stay in this browser until you click Clear my data — closing the tab does not erase them. When you send a chat message, it is sent only to this site's checker to reply, and is not saved as an account.",
    aHi: "कोई लॉगिन और कोई प्रोफ़ाइल डेटाबेस नहीं है। आपकी प्रोफ़ाइल और चैट इसी ब्राउज़र में रहती हैं जब तक आप 'मेरा डेटा मिटाएं' नहीं दबाते — टैब बंद करने से वे नहीं मिटतीं। चैट संदेश सिर्फ जवाब बनाने के लिए इस साइट के चेकर को जाता है और खाते के रूप में सेव नहीं होता।",
  },

  // Technical / Reviewer Q&A ("For students and reviewers / छात्रों और समीक्षकों के लिए")
  {
    category: "research",
    qEn: "Does the AI (LLM) decide whether a citizen is eligible?",
    qHi: "क्या AI (LLM) तय करता है कि नागरिक पात्र है या नहीं?",
    aEn: "No — that is our core safety rule. The small LLM (qwen2.5:3b) is used offline to extract structured Pydantic JSON rules from scheme text, and online only for language parsing. The actual eligibility verdict is computed by a 100% deterministic Python/TypeScript rule engine (checker.py / checker.ts).",
    aHi: "नहीं — यह हमारा मुख्य सुरक्षा नियम है। छोटा LLM (qwen2.5:3b) केवल ऑफ़लाइन JSON नियम निकालने और भाषा समझने के लिए उपयोग होता है। पात्रता का असली निर्णय 100% नियम-आधारित Python/TypeScript इंजन करता है।",
  },
  {
    category: "research",
    qEn: "How was accuracy measured on the 90-case benchmark?",
    qHi: "90-केस बेंचमार्क पर सटीकता कैसे मापी गई?",
    aEn: "We evaluated 30 central and state schemes across 18 independent citizen personas (60 dev + 30 held-out test cases in evaluation/cases.csv). Checker v2 raised accuracy from 87.8% (m2-baseline) to 100.0% (90/90, 95% Wilson CI [95.9%, 100.0%]) with 0 false 'not_eligible' rejections. A Vitest parity suite verifies the TypeScript port against Python on all 90 fixtures.",
    aHi: "हमने 30 योजनाओं को 18 नागरिक प्रोफ़ाइलों (60 dev + 30 test = 90 केसेस) पर जाँचा। Checker v2 ने सटीकता 87.8% से बढ़ाकर 100.0% (90/90, 95% Wilson CI [95.9%, 100.0%]) की और गलत 'अपात्र' निर्णयों को 0 कर दिया।",
  },
  {
    category: "research",
    qEn: "Which 30 schemes are covered in the verified benchmark?",
    qHi: "सत्यापित बेंचमार्क में कौन-सी 30 योजनाएं शामिल हैं?",
    aEn: "10 Pension schemes (APY, IGNDPS, IGNWPS, NPS-TSEP, CMENSPY, MVSPY, DPSWDWP, OAP, OAPSP, KPY), 10 Scholarships (PMSFSS, Pre-Matric SC/ST/Minority, MCM-Min, CBSE Single Girl Child, Pragati, UP General/OBC, Post-Matric Disability), 7 Farmer schemes (PM-KISAN, PMFBY, KCC, RGKNY, CMKRY, Gujarat AGR-3/AGR-4), and 3 Women & Family schemes (Sukanya Samriddhi, PMMVY, Ujjwala). ChromaDB also indexes 128 schemes (1,316 chunks) from the 2,066-scheme dataset.",
    aHi: "10 पेंशन योजनाएं, 10 छात्रवृत्ति योजनाएं, 7 किसान योजनाएं, और 3 महिला एवं परिवार योजनाएं (सुकन्या समृद्धि, मातृ वंदना, उज्ज्वला)। ChromaDB 2,066-योजना डेटासेट से 128 योजनाओं (1,316 चंक्स) को भी इंडेक्स करता है।",
  },
  {
    category: "research",
    qEn: "Can I run EligiBharat completely offline on my own laptop?",
    qHi: "क्या मैं EligiBharat को अपने लैपटॉप पर पूरी तरह ऑफ़लाइन चला सकता हूँ?",
    aEn: "Yes. Install Ollama with qwen2.5:3b and bge-m3, clone the GitHub repository, and the full RAG pipeline, rule extractor, deterministic checker, FastAPI backend, and Next.js frontend run 100% locally on a 16 GB CPU laptop with zero paid API keys.",
    aHi: "हाँ। Ollama (qwen2.5:3b और bge-m3) और GitHub रिपॉजिटरी की मदद से पूरी पाइपलाइन बिना किसी पेड API कुंजी के 16 GB RAM लैपटॉप पर पूरी तरह ऑफ़लाइन चलती है।",
  },
];

const CATEGORIES = [
  {
    id: "citizen" as const,
    en: "For you",
    hi: "आपके लिए",
    icon: UserCheck,
  },
  {
    id: "research" as const,
    en: "For students and reviewers",
    hi: "छात्रों और समीक्षकों के लिए",
    icon: Cpu,
  },
  {
    id: "all" as const,
    en: "All Questions",
    hi: "सभी प्रश्न",
    icon: BookOpen,
  },
];

export default function FaqPage() {
  const { language, setLanguage } = useSession();
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [activeCat, setActiveCat] = useState<"citizen" | "research" | "all">(
    "citizen"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = FAQ_ITEMS.filter((item) => {
    const catMatch = activeCat === "all" || item.category === activeCat;
    if (!searchQuery.trim()) return catMatch;
    const q = searchQuery.toLowerCase();
    return (
      catMatch &&
      (item.qEn.toLowerCase().includes(q) ||
        item.aEn.toLowerCase().includes(q) ||
        item.qHi.includes(searchQuery) ||
        item.aHi.includes(searchQuery))
    );
  });

  return (
    <div className="min-h-screen flex flex-col bg-[#EEF3F9]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        totalSchemes={SCHEMES_DATA.length}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0">
          <Image
            src="/images/user-parliament.jpg"
            alt="Parliament House, New Delhi"
            fill
            className="object-cover object-[center_47%] scale-[1.05] brightness-[0.3] saturate-[1.1]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F2749]/95 via-[#132F5B]/85 to-[#1E3A8A]/70" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1000px] px-4 py-14 sm:py-16">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 px-3.5 py-1 text-xs font-bold text-amber-300">
            <HelpCircle className="h-4 w-4" />
            <span>
              {language === "hi"
                ? "अक्सर पूछे जाने वाले सवाल"
                : "Frequently Asked Questions"}
            </span>
          </span>
          <h1 className="mt-4 font-serif text-3xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.1]">
            {language === "hi"
              ? "आपके सवालों के सीधे जवाब"
              : "Simple Answers to Common Questions"}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
            {language === "hi"
              ? "आधार, आवेदन, रंगों का मतलब और आपकी जानकारी की सुरक्षा से जुड़े आसान जवाब।"
              : "Clear answers about Aadhaar, applying, what the status colours mean, and how your browser data is handled."}
          </p>

          {/* Search Bar */}
          <div className="mt-6 max-w-lg">
            <div className="flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 backdrop-blur-sm focus-within:border-amber-400/60 focus-within:bg-white/15 transition">
              <Search className="h-4 w-4 text-slate-300" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setOpenIndex(0);
                }}
                placeholder={
                  language === "hi" ? "सवाल खोजें..." : "Search questions..."
                }
                className="w-full bg-transparent text-sm text-white placeholder-slate-400 outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <main
        id="workspace"
        className="mx-auto w-full max-w-[1000px] flex-1 space-y-6 px-4 py-8 sm:px-6"
      >
        {/* Category Filter Pills (Citizen tab first!) */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((tab) => {
            const Icon = tab.icon;
            const count =
              tab.id === "all"
                ? FAQ_ITEMS.length
                : FAQ_ITEMS.filter((i) => i.category === tab.id).length;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveCat(tab.id);
                  setOpenIndex(0);
                }}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold shadow-sm transition ${
                  activeCat === tab.id
                    ? "bg-[#132F5B] text-white shadow-md"
                    : "border border-slate-200 bg-white text-[#0F2749] hover:bg-slate-50"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{language === "hi" ? tab.hi : tab.en}</span>
                <span
                  className={`ml-1 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    activeCat === tab.id
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="space-y-3">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
              <Search className="mx-auto h-10 w-10 text-slate-300" />
              <p className="mt-3 text-sm font-bold text-slate-500">
                {language === "hi"
                  ? "कोई सवाल नहीं मिला।"
                  : "No questions match your search."}
              </p>
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isOpen = openIndex === idx;
              const catConfig = CATEGORIES.find((c) => c.id === item.category);
              return (
                <div
                  key={idx}
                  className={`overflow-hidden rounded-2xl border bg-white shadow-sm transition ${
                    isOpen
                      ? "border-[#132F5B]/30 shadow-md"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <div className="flex items-center gap-3">
                      {catConfig && (
                        <span
                          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                            isOpen
                              ? "bg-[#132F5B] text-white"
                              : "bg-slate-100 text-slate-500"
                          } transition`}
                        >
                          <catConfig.icon className="h-3.5 w-3.5" />
                        </span>
                      )}
                      <span className="font-serif text-base font-extrabold text-[#0F2749] sm:text-lg">
                        {language === "hi" ? item.qHi : item.qEn}
                      </span>
                    </div>
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
                        isOpen
                          ? "bg-[#132F5B] text-white"
                          : "bg-slate-100 text-slate-400"
                      }`}
                    >
                      {isOpen ? (
                        <ChevronUp className="h-4 w-4" />
                      ) : (
                        <ChevronDown className="h-4 w-4" />
                      )}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 bg-gradient-to-b from-slate-50 to-white px-6 py-5">
                      <p className="text-sm leading-relaxed text-slate-700">
                        {language === "hi" ? item.aHi : item.aEn}
                      </p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Bottom CTA */}
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-amber-200 bg-gradient-to-r from-[#FFF8EB] to-[#FEF3CD] p-7 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#132F5B] text-white shadow-md">
              <MessageCircleMore className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-extrabold text-[#0F2749] sm:text-xl">
                {language === "hi"
                  ? "कोई और सवाल है या किसी नियम में गलती दिखी?"
                  : "Still have a question or spotted a wrong rule?"}
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                {language === "hi"
                  ? "संपर्क पेज पर हमें बताएं या सीधे अपनी योजनाएं जाँचें।"
                  : "Tell us on the Contact page or start checking schemes on Home."}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#132F5B] bg-white px-5 py-2.5 text-sm font-bold text-[#132F5B] hover:bg-slate-50 transition shadow-sm"
            >
              <span>{language === "hi" ? "संपर्क करें" : "Contact Us"}</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#132F5B] px-6 py-2.5 text-sm font-bold text-white shadow-md hover:bg-[#0F2749] transition"
            >
              <span>
                {language === "hi" ? "योजनाएं जाँचें" : "Check Schemes"}
              </span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </main>

      <Footer language={language} />
    </div>
  );
}
