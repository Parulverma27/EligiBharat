"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  Bug,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileCode2,
  Globe,
  Mail,
  Send,
  MessageSquare,
  Users,
  BookOpen,
} from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useSession } from "@/components/SessionProvider";
import { SCHEMES_DATA } from "@/lib/schemesData";

const TOPIC_OPTIONS = [
  {
    value: "rule_discrepancy",
    labelEn: "Scheme Rule Extraction Discrepancy",
    labelHi: "योजना नियम निष्कर्षण में अंतर",
  },
  {
    value: "new_scheme",
    labelEn: "Request a New Central/State Scheme",
    labelHi: "नई केंद्र/राज्य योजना जोड़ने का अनुरोध",
  },
  {
    value: "hindi_translation",
    labelEn: "Hindi Translation / Fluency Feedback",
    labelHi: "हिंदी अनुवाद / भाषा सुधार सुझाव",
  },
  {
    value: "research_collab",
    labelEn: "Academic / NGO Collaboration",
    labelHi: "शैक्षणिक / एनजीओ सहयोग",
  },
] as const;

const CONTACT_EMAIL = "vermaparul897@gmail.com";

export default function ContactPage() {
  const { language, setLanguage } = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<string>("rule_discrepancy");
  const [schemeSlug, setSchemeSlug] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [emailDelivered, setEmailDelivered] = useState(false);
  const [mailtoUrl, setMailtoUrl] = useState("");
  const [draftUrl, setDraftUrl] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || sending) return;

    const topicObj = TOPIC_OPTIONS.find((t) => t.value === topic);
    const topicLabel = topicObj?.labelEn ?? topic;
    const titleParts = [`[EligiBharat] ${topicLabel}`];
    if (schemeSlug) titleParts.push(`(${schemeSlug})`);
    if (name.trim()) titleParts.push(`— ${name.trim()}`);
    const subjectLine = titleParts.join(" ");

    const bodyLines = [
      `Topic: ${topicLabel}`,
      schemeSlug ? `Scheme Slug: ${schemeSlug}` : null,
      name.trim() ? `Reporter: ${name.trim()}` : null,
      email.trim() ? `Contact Email: ${email.trim()}` : null,
      "",
      "Details:",
      message.trim(),
    ].filter((line): line is string => line !== null);

    const ghUrl = `https://github.com/Parulverma27/EligiBharat/issues/new?title=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
    const mailUrl = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subjectLine)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

    setSending(true);
    setDraftUrl(ghUrl);
    setMailtoUrl(mailUrl);
    setCopied(false);

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          _replyto: email.trim(),
          _subject: subjectLine,
          topic: topicLabel,
          scheme: schemeSlug || "Not specified",
          message: message.trim(),
          _captcha: "false",
          _template: "table",
        }),
      });
      setEmailDelivered(res.ok);
    } catch {
      setEmailDelivered(false);
    } finally {
      setSending(false);
      setSubmitted(true);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const sideCards = [
    {
      icon: Mail,
      iconBg: "bg-[#EA580C]",
      title: "Direct Email",
      subtitle: CONTACT_EMAIL,
      desc: "All contact form submissions are delivered directly to this inbox, or you can email directly for collaborations and feedback.",
      linkText: `Email ${CONTACT_EMAIL}`,
      linkHref: `mailto:${CONTACT_EMAIL}`,
      linkColor: "text-[#132F5B]",
      border: "border-orange-200",
      bg: "bg-orange-50/50",
    },
    {
      icon: FileCode2,
      iconBg: "bg-[#132F5B]",
      title: "GitHub Repository",
      subtitle: "Parulverma27/EligiBharat",
      desc: "Inspect the Python rule extractor, ChromaDB ingestion scripts, 90-case evaluation benchmark, and Next.js frontend source code.",
      linkText: "Open GitHub Repository",
      linkHref: "https://github.com/Parulverma27/EligiBharat",
      linkColor: "text-[#132F5B]",
      border: "border-slate-200",
      bg: "bg-white",
    },
    {
      icon: Bug,
      iconBg: "bg-amber-500",
      title: "Report Extraction Issues",
      subtitle: "Help expand our 90-case benchmark",
      desc: "If a small 3B LLM mis-extracted a numeric threshold or exclusion on a scheme, open an issue with the scheme slug and official source quote.",
      linkText: "File a GitHub Issue",
      linkHref: "https://github.com/Parulverma27/EligiBharat/issues",
      linkColor: "text-[#132F5B]",
      border: "border-amber-200",
      bg: "bg-[#FFF8EB]",
    },
    {
      icon: Globe,
      iconBg: "bg-emerald-700",
      title: "Official Government Portal",
      subtitle: "myscheme.gov.in",
      desc: "To apply for any welfare scheme or check official government notifications, always visit the National Platform for Government Schemes.",
      linkText: "Visit myscheme.gov.in",
      linkHref: "https://www.myscheme.gov.in",
      linkColor: "text-emerald-800",
      border: "border-emerald-200",
      bg: "bg-emerald-50",
    },
  ];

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

        <div className="relative z-10 mx-auto max-w-[1100px] px-4 py-16 sm:py-20">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 px-3.5 py-1 text-xs font-bold text-amber-300">
            <Mail className="h-4 w-4" />
            <span>
              {language === "hi"
                ? "संपर्क और ओपन-सोर्स सहयोग"
                : "Contact, Feedback & Rule Bug Reports"}
            </span>
          </span>
          <h1 className="mt-4 font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.1]">
            {language === "hi"
              ? "संपर्क करें या नियम त्रुटि रिपोर्ट करें"
              : "Get in Touch or Report a Scheme Rule Issue"}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {language === "hi"
              ? "यदि आपको किसी योजना के निकाले गए नियमों में कोई अंतर मिलता है या आप इस ओपन-सोर्स परियोजना में योगदान देना चाहते हैं, तो हमें लिखें।"
              : "Spotted an outdated eligibility rule, want to contribute human annotations to our benchmark, or interested in running EligiBharat at your NGO or college? Send a note below."}
          </p>

          {/* Quick Stats */}
          <div className="mt-8 flex flex-wrap gap-6">
            <div className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <MessageSquare className="h-4 w-4 text-amber-300" />
              <span className="text-sm font-bold text-white">
                {language === "hi" ? "फीडबैक फॉर्म" : "Feedback Form"}
              </span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <Users className="h-4 w-4 text-emerald-300" />
              <span className="text-sm font-bold text-white">
                {language === "hi" ? "ओपन-सोर्स सहयोग" : "Open Source Collab"}
              </span>
            </div>
            <div className="flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <BookOpen className="h-4 w-4 text-blue-300" />
              <span className="text-sm font-bold text-white">
                {language === "hi" ? "बेंचमार्क योगदान" : "Benchmark Contributions"}
              </span>
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-[1100px] flex-1 px-4 py-10 sm:px-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Feedback & Rule Discrepancy Form */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {/* Form Header */}
              <div className="border-b border-slate-100 bg-slate-50 px-6 py-5">
                <h2 className="font-serif text-xl font-extrabold text-[#0F2749]">
                  {language === "hi"
                    ? "फीडबैक या नियम सुधार फॉर्म"
                    : "Send Feedback or Report a Rule Discrepancy"}
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {language === "hi"
                    ? "आपका संदेश सीधे परियोजना रखरखाव टीम के लिए दर्ज किया जाएगा।"
                    : "Help us keep extracted scheme rules accurate against official myscheme.gov.in guidelines."}
                </p>
              </div>

              <div className="p-6">
                {submitted ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600">
                      <CheckCircle2 className="h-7 w-7 text-white" />
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-extrabold text-emerald-950">
                      {emailDelivered
                        ? language === "hi"
                          ? "आपका संदेश ईमेल द्वारा भेज दिया गया है!"
                          : "Feedback Sent to Email!"
                        : language === "hi"
                          ? "सीधे ईमेल या GitHub द्वारा भेजें"
                          : "Send Directly via Email or GitHub"}
                    </h3>
                    <p className="mt-2 text-sm text-emerald-900">
                      {emailDelivered
                        ? language === "hi"
                          ? `आपका संदेश ${CONTACT_EMAIL} पर भेज दिया गया है। EligiBharat ने इसे किसी डेटाबेस में संग्रहीत नहीं किया है।`
                          : `Your feedback was sent directly to ${CONTACT_EMAIL}. EligiBharat did not store your message in any database.`
                        : language === "hi"
                          ? `स्वचालित ईमेल सेवा अभी उपलब्ध नहीं है। नीचे दिए गए बटन से ${CONTACT_EMAIL} पर ईमेल खोलें या पता कॉपी करें। EligiBharat ने आपका संदेश संग्रहीत नहीं किया है।`
                          : `Could not reach the automatic mail relay right now. Use the button below to open your email app for ${CONTACT_EMAIL} or copy the address. EligiBharat did not store your message.`}
                    </p>

                    {!emailDelivered && (
                      <div className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-left">
                        <p className="text-xs font-bold text-amber-950">
                          {language === "hi"
                            ? "सीधा ईमेल पता:"
                            : "Direct email address:"}
                        </p>
                        <div className="mt-2 flex items-center gap-2">
                          <input
                            type="text"
                            readOnly
                            value={CONTACT_EMAIL}
                            aria-label="Contact email address"
                            className="w-full rounded-lg border border-amber-300 bg-white px-3 py-2 text-xs text-slate-800"
                          />
                          <button
                            type="button"
                            onClick={() => void handleCopyEmail()}
                            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#132F5B] px-3 py-2 text-xs font-bold text-white hover:bg-[#0F2749] transition"
                          >
                            {copied ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>
                                  {language === "hi" ? "कॉपी किया" : "Copied"}
                                </span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3.5 w-3.5" />
                                <span>
                                  {language === "hi" ? "कॉपी करें" : "Copy Email"}
                                </span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                      {!emailDelivered && mailtoUrl && (
                        <a
                          href={mailtoUrl}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#EA580C] px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-orange-700 transition"
                        >
                          <Mail className="h-4 w-4" />
                          <span>
                            {language === "hi"
                              ? "ईमेल ऐप खोलें"
                              : "Open Email App"}
                          </span>
                        </a>
                      )}
                      {draftUrl && (
                        <a
                          href={draftUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#132F5B] bg-white px-5 py-2.5 text-sm font-bold text-[#132F5B] hover:bg-slate-50 transition"
                        >
                          <span>
                            {language === "hi"
                              ? "GitHub ड्राफ़्ट भी खोलें"
                              : "Also Open GitHub Draft"}
                          </span>
                          <ExternalLink className="h-4 w-4" />
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setMessage("");
                          setDraftUrl("");
                          setMailtoUrl("");
                          setEmailDelivered(false);
                          setCopied(false);
                        }}
                        className="rounded-full bg-[#132F5B] px-6 py-2.5 text-sm font-bold text-white shadow-md hover:bg-[#0F2749] transition"
                      >
                        {language === "hi"
                          ? "एक और संदेश भेजें"
                          : "Send Another Report"}
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={(e) => void handleSubmit(e)}
                    className="space-y-5 text-sm"
                  >
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block font-bold text-[#0F2749]">
                          {language === "hi" ? "आपका नाम" : "Your Name"}
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder={language === "hi" ? "उदा. पारुल वर्मा" : "e.g. Parul Verma"}
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 transition focus:border-[#132F5B] focus:ring-1 focus:ring-[#132F5B]/20 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-[#0F2749]">
                          {language === "hi" ? "ईमेल पता" : "Email Address"}
                        </label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 transition focus:border-[#132F5B] focus:ring-1 focus:ring-[#132F5B]/20 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label className="block font-bold text-[#0F2749]">
                          {language === "hi" ? "विषय" : "Topic"}
                        </label>
                        <select
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 transition focus:border-[#132F5B] focus:ring-1 focus:ring-[#132F5B]/20 focus:outline-none"
                        >
                          {TOPIC_OPTIONS.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {language === "hi" ? opt.labelHi : opt.labelEn}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block font-bold text-[#0F2749]">
                          {language === "hi"
                            ? "संबंधित योजना (वैकल्पिक)"
                            : "Related Scheme (Optional)"}
                        </label>
                        <select
                          value={schemeSlug}
                          onChange={(e) => setSchemeSlug(e.target.value)}
                          className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 transition focus:border-[#132F5B] focus:ring-1 focus:ring-[#132F5B]/20 focus:outline-none"
                        >
                          <option value="">
                            {language === "hi"
                              ? "-- योजना चुनें --"
                              : "-- Select a Scheme --"}
                          </option>
                          {SCHEMES_DATA.map((s) => (
                            <option key={s.slug} value={s.slug}>
                              {s.scheme} ({s.slug})
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-bold text-[#0F2749]">
                        {language === "hi" ? "संदेश या विवरण" : "Message / Details"}
                      </label>
                      <textarea
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder={
                          language === "hi"
                            ? "कृपया बताएं कि आधिकारिक पोर्टल के अनुसार नियम क्या होना चाहिए..."
                            : "Describe the eligibility condition or feedback in detail..."
                        }
                        className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 transition focus:border-[#132F5B] focus:ring-1 focus:ring-[#132F5B]/20 focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={sending}
                      className="inline-flex items-center gap-2.5 rounded-full bg-[#132F5B] px-7 py-3 text-sm font-bold text-white shadow-md hover:bg-[#0F2749] disabled:opacity-60 transition"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {sending
                          ? language === "hi"
                            ? "भेजा जा रहा है..."
                            : "Sending..."
                          : language === "hi"
                            ? "फीडबैक भेजें"
                            : "Submit Feedback"}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Side Cards */}
          <div className="lg:col-span-5 space-y-5">
            {sideCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <div
                  key={idx}
                  className={`group overflow-hidden rounded-2xl border ${card.border} ${card.bg} shadow-sm transition hover:shadow-md`}
                >
                  <div className="p-6">
                    <div className="flex items-center gap-3">
                      <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconBg} text-white shadow-sm`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-serif text-base font-extrabold text-[#0F2749]">
                          {card.title}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {card.subtitle}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">
                      {card.desc}
                    </p>
                    <a
                      href={card.linkHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`mt-4 inline-flex items-center gap-1.5 text-sm font-bold ${card.linkColor} hover:underline transition`}
                    >
                      <span>{card.linkText}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer language={language} />
    </div>
  );
}
