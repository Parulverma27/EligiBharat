"use client";

import React from "react";
import {
  Briefcase,
  GraduationCap,
  Plus,
  RotateCcw,
  Tractor,
  Trash2,
  User,
  Users,
  X,
} from "lucide-react";
import { EMPTY_PROFILE, INDIAN_STATES } from "@/lib/checker";
import type { FamilyMember, FamilyRelation } from "@/lib/sessionStorage";
import type {
  Category,
  Gender,
  Language,
  MaritalStatus,
  UserProfile,
} from "@/types/scheme";

export interface ProfileFormProps {
  profile: UserProfile;
  language: Language;
  onChange: (updated: UserProfile) => void;
  onReset: () => void;
  onClearMyData?: () => void;
  nextQuestionText?: string | null;
  familyMembers?: FamilyMember[];
  activeMemberId?: string;
  onSelectMember?: (id: string) => void;
  onAddMember?: (relation: Exclude<FamilyRelation, "self">) => void;
  onRemoveMember?: (id: string) => void;
}

const CATEGORIES: Category[] = ["General", "OBC", "SC", "ST", "EWS", "Minority"];

const STATE_LABELS_HI: Record<string, string> = {
  "Andhra Pradesh": "आंध्र प्रदेश",
  "Arunachal Pradesh": "अरुणाचल प्रदेश",
  Assam: "असम",
  Bihar: "बिहार",
  Chhattisgarh: "छत्तीसगढ़",
  Goa: "गोवा",
  Gujarat: "गुजरात",
  Haryana: "हरियाणा",
  "Himachal Pradesh": "हिमाचल प्रदेश",
  Jharkhand: "झारखंड",
  Karnataka: "कर्नाटक",
  Kerala: "केरल",
  "Madhya Pradesh": "मध्य प्रदेश",
  Maharashtra: "महाराष्ट्र",
  Manipur: "मणिपुर",
  Meghalaya: "मेघालय",
  Mizoram: "मिज़ोरम",
  Nagaland: "नागालैंड",
  Odisha: "ओडिशा",
  Punjab: "पंजाब",
  Rajasthan: "राजस्थान",
  Sikkim: "सिक्किम",
  "Tamil Nadu": "तमिलनाडु",
  Telangana: "तेलंगाना",
  Tripura: "त्रिपुरा",
  "Uttar Pradesh": "उत्तर प्रदेश",
  Uttarakhand: "उत्तराखंड",
  "West Bengal": "पश्चिम बंगाल",
  Delhi: "दिल्ली",
  "Jammu and Kashmir": "जम्मू और कश्मीर",
  Ladakh: "लद्दाख",
  Chandigarh: "चंडीगढ़",
  Puducherry: "पुडुचेरी",
  "Andaman and Nicobar Islands": "अंडमान और निकोबार द्वीप समूह",
  "Dadra and Nagar Haveli and Daman and Diu": "दादरा और नगर हवेली एवं दमन और दीव",
  Lakshadweep: "लक्षद्वीप",
};

const RELATION_HI: Record<FamilyRelation, string> = {
  self: "स्वयं",
  spouse: "जीवनसाथी",
  child: "बच्चा",
  parent: "माता-पिता",
};

const SAMPLE_PERSONAS: Array<{
  labelEn: string;
  labelHi: string;
  profile: UserProfile;
}> = [
  {
    labelEn: "Farmer (Gujarat)",
    labelHi: "किसान (गुजरात)",
    profile: {
      ...EMPTY_PROFILE,
      age: 32,
      annual_income_inr: 120000,
      gender: "male",
      state: "Gujarat",
      categories: ["OBC"],
      occupation: "farmer",
      is_disabled: false,
      is_bpl: false,
    },
  },
  {
    labelEn: "Widow (Rajasthan)",
    labelHi: "विधवा (राजस्थान)",
    profile: {
      ...EMPTY_PROFILE,
      age: 68,
      annual_income_inr: 36000,
      gender: "female",
      state: "Rajasthan",
      categories: ["SC"],
      occupation: "unemployed",
      is_disabled: false,
      is_bpl: true,
      marital_status: "widow",
    },
  },
  {
    labelEn: "School Girl (UP)",
    labelHi: "छात्रा (यूपी)",
    profile: {
      ...EMPTY_PROFILE,
      age: 16,
      annual_income_inr: 120000,
      gender: "female",
      state: "Uttar Pradesh",
      categories: ["SC"],
      occupation: "student",
      is_student: true,
      is_disabled: false,
      is_bpl: false,
    },
  },
  {
    labelEn: "B.Tech Girl (Assam)",
    labelHi: "बी.टेक छात्रा (असम)",
    profile: {
      ...EMPTY_PROFILE,
      age: 19,
      annual_income_inr: 450000,
      gender: "female",
      state: "Assam",
      categories: ["General"],
      occupation: "student",
      is_student: true,
      is_disabled: false,
      is_bpl: false,
    },
  },
];

function SegmentedBoolean({
  label,
  value,
  language,
  onChange,
}: {
  label: string;
  value: boolean | null;
  language: Language;
  onChange: (next: boolean | null) => void;
}) {
  const options: Array<{ val: boolean | null; en: string; hi: string }> = [
    { val: true, en: "Yes", hi: "हाँ" },
    { val: false, en: "No", hi: "नहीं" },
    { val: null, en: "Not sure", hi: "पता नहीं" },
  ];

  return (
    <div>
      <span className="block text-xs font-bold text-[#0F2749]">{label}</span>
      <div
        className="mt-1 grid grid-cols-3 rounded-lg border border-slate-300 bg-slate-50 p-0.5 text-xs font-bold"
        role="group"
        aria-label={label}
      >
        {options.map((opt) => {
          const active = value === opt.val;
          return (
            <button
              key={String(opt.val)}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.val)}
              className={`rounded-md py-1.5 transition ${
                active
                  ? "bg-[#132F5B] text-white shadow-sm"
                  : "text-slate-600 hover:text-[#0F2749]"
              }`}
            >
              {language === "hi" ? opt.hi : opt.en}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ProfileForm({
  profile,
  language,
  onChange,
  onReset,
  onClearMyData,
  nextQuestionText,
  familyMembers,
  activeMemberId,
  onSelectMember,
  onAddMember,
  onRemoveMember,
}: ProfileFormProps) {
  const filledCount = [
    profile.age !== null,
    profile.gender !== null,
    Boolean(profile.state),
    profile.annual_income_inr !== null,
    profile.categories.length > 0,
    Boolean(profile.occupation),
    profile.is_bpl !== null,
    profile.is_disabled !== null,
  ].filter(Boolean).length;
  const meterPercent = Math.round((filledCount / 8) * 100);

  const toggleCategory = (cat: Category) => {
    const exists = profile.categories.includes(cat);
    const next = exists
      ? profile.categories.filter((c) => c !== cat)
      : [...profile.categories, cat];
    onChange({ ...profile, categories: next });
  };

  const renderOccupationIcon = () => {
    if (profile.occupation === "student") {
      return <GraduationCap className="h-3.5 w-3.5 text-blue-600" />;
    }
    if (profile.occupation === "farmer") {
      return <Tractor className="h-3.5 w-3.5 text-emerald-600" />;
    }
    if (
      profile.occupation === "worker" ||
      profile.occupation === "self-employed shop owner"
    ) {
      return <Briefcase className="h-3.5 w-3.5 text-amber-600" />;
    }
    return null;
  };

  const getMemberLabel = (m: FamilyMember) => {
    if (language === "hi") {
      const base = RELATION_HI[m.relation];
      const numMatch = m.label.match(/\d+$/);
      return numMatch ? `${base} ${numMatch[0]}` : base;
    }
    return m.label;
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      {/* 1. Card Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
        <div className="flex items-center gap-2">
          <User className="h-5 w-5 fill-[#0F2749] text-[#0F2749]" />
          <h2 className="font-serif text-[17px] font-bold text-[#0F2749]">
            {language === "hi" ? "आपकी प्रोफ़ाइल" : "Your Profile"}
          </h2>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold text-[#132F5B] hover:bg-slate-100 transition"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{language === "hi" ? "रीसेट" : "Reset"}</span>
          </button>
          {onClearMyData && (
            <button
              type="button"
              onClick={onClearMyData}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold text-rose-700 hover:bg-rose-50 transition"
            >
              <Trash2 className="h-3.5 w-3.5" />
              <span>
                {language === "hi" ? "मेरा डेटा मिटाएं" : "Clear my data"}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* 1b. Family Mode Bar (Option B: check Myself + Child + Spouse + Parent together) */}
      {familyMembers && onSelectMember && onAddMember && (
        <div className="mt-2.5 rounded-xl border border-slate-200 bg-slate-50/80 p-2.5">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#0F2749]">
              <Users className="h-3.5 w-3.5 text-[#132F5B]" />
              <span>
                {language === "hi"
                  ? "परिवार के सदस्य (एक साथ जाँचें):"
                  : "Family Mode (check household):"}
              </span>
            </span>

            {familyMembers.length < 6 && (
              <div className="flex flex-wrap items-center gap-1">
                {(["child", "spouse", "parent"] as const).map((rel) => (
                  <button
                    key={rel}
                    type="button"
                    onClick={() => onAddMember(rel)}
                    className="inline-flex items-center gap-0.5 rounded-full border border-[#132F5B]/30 bg-white px-2 py-0.5 text-[11px] font-bold text-[#132F5B] hover:bg-[#132F5B] hover:text-white transition"
                  >
                    <Plus className="h-3 w-3" />
                    <span>
                      {language === "hi"
                        ? RELATION_HI[rel]
                        : rel === "child"
                          ? "Child"
                          : rel === "spouse"
                            ? "Spouse"
                            : "Parent"}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            {familyMembers.map((m) => {
              const active = m.id === activeMemberId;
              const ageSuffix =
                m.profile.age !== null
                  ? language === "hi"
                    ? ` (${m.profile.age} वर्ष)`
                    : ` (${m.profile.age}y)`
                  : "";
              return (
                <div
                  key={m.id}
                  className={`inline-flex items-center rounded-full border text-xs font-bold transition ${
                    active
                      ? "border-[#132F5B] bg-[#132F5B] text-white shadow-sm"
                      : "border-slate-300 bg-white text-[#0F2749] hover:border-[#132F5B]/60"
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => onSelectMember(m.id)}
                    className="px-3 py-1"
                  >
                    {getMemberLabel(m)}
                    {ageSuffix}
                  </button>
                  {m.id !== "self" && onRemoveMember && (
                    <button
                      type="button"
                      aria-label={
                        language === "hi"
                          ? `${getMemberLabel(m)} हटाएं`
                          : `Remove ${m.label}`
                      }
                      onClick={() => onRemoveMember(m.id)}
                      className={`mr-1 rounded-full p-0.5 ${
                        active
                          ? "text-white/80 hover:bg-white/20 hover:text-white"
                          : "text-slate-400 hover:bg-slate-100 hover:text-rose-600"
                      }`}
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {familyMembers.length > 1 && (
            <p className="mt-1.5 text-[11px] font-medium text-slate-600">
              {language === "hi"
                ? "परिणाम आपके पूरे परिवार के लिए जाँचे जा रहे हैं (बच्चों की योजनाएं जैसे सुकन्या/लाडली बच्चे की उम्र से जाँची जाती हैं)।"
                : "Results check all family members together — child schemes (Sukanya, BBBP, Ladli) use the child's age."}
            </p>
          )}
        </div>
      )}

      {/* 2. Compact 1-Row Sample Personas Strip */}
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-bold text-slate-500">
          {language === "hi" ? "उदाहरण:" : "Try example:"}
        </span>
        {SAMPLE_PERSONAS.map((p, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => onChange(p.profile)}
            className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0F2749] hover:border-[#132F5B] hover:bg-blue-50/70 transition"
          >
            {language === "hi" ? p.labelHi : p.labelEn}
          </button>
        ))}
      </div>

      {/* 3. Direct Form Fields — All Core & Optional Fields Clearly Visible */}
      <div className="mt-3 space-y-3 text-xs">
        {/* Row 1 & 2: Core 4 Fields */}
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor="profile-age"
              className="block font-bold text-[#0F2749]"
            >
              {language === "hi" ? "आयु (वर्ष)" : "Age (years)"}
            </label>
            <input
              id="profile-age"
              type="number"
              min={0}
              max={110}
              value={profile.age ?? ""}
              placeholder={language === "hi" ? "जैसे 25" : "e.g. 25"}
              onChange={(e) =>
                onChange({
                  ...profile,
                  age:
                    e.target.value === ""
                      ? null
                      : parseInt(e.target.value, 10),
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-[#132F5B] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="profile-gender"
              className="block font-bold text-[#0F2749]"
            >
              {language === "hi" ? "लिंग" : "Gender"}
            </label>
            <select
              id="profile-gender"
              value={profile.gender ?? ""}
              onChange={(e) =>
                onChange({
                  ...profile,
                  gender: (e.target.value || null) as Gender | null,
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-[#132F5B] focus:outline-none"
            >
              <option value="">
                {language === "hi" ? "नहीं बताया" : "Not set"}
              </option>
              <option value="male">
                {language === "hi" ? "पुरुष" : "Male"}
              </option>
              <option value="female">
                {language === "hi" ? "महिला" : "Female"}
              </option>
              <option value="transgender">
                {language === "hi" ? "ट्रांसजेंडर" : "Transgender"}
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="profile-state"
              className="block font-bold text-[#0F2749]"
            >
              {language === "hi"
                ? "राज्य या केंद्र शासित प्रदेश"
                : "State or UT"}
            </label>
            <select
              id="profile-state"
              value={profile.state ?? ""}
              onChange={(e) =>
                onChange({
                  ...profile,
                  state: e.target.value || null,
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-[#132F5B] focus:outline-none"
            >
              <option value="">
                {language === "hi" ? "नहीं बताया" : "Not set"}
              </option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>
                  {language === "hi" && STATE_LABELS_HI[st]
                    ? `${STATE_LABELS_HI[st]} (${st})`
                    : st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="profile-income"
              className="block font-bold text-[#0F2749]"
            >
              {language === "hi" ? "वार्षिक आय (₹)" : "Annual income (₹)"}
            </label>
            <input
              id="profile-income"
              type="number"
              min={0}
              step={5000}
              value={profile.annual_income_inr ?? ""}
              placeholder={language === "hi" ? "जैसे 120000" : "e.g. 120000"}
              onChange={(e) =>
                onChange({
                  ...profile,
                  annual_income_inr:
                    e.target.value === ""
                      ? null
                      : parseInt(e.target.value, 10),
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-[#132F5B] focus:outline-none"
            />
          </div>
        </div>

        {/* Row 3: Occupation + Marital Status */}
        <div className="grid grid-cols-2 gap-2.5">
          <div>
            <label
              htmlFor="profile-occupation"
              className="flex items-center gap-1.5 font-bold text-[#0F2749]"
            >
              <span>{language === "hi" ? "व्यवसाय" : "Occupation"}</span>
              {renderOccupationIcon()}
            </label>
            <select
              id="profile-occupation"
              value={profile.occupation ?? ""}
              onChange={(e) => {
                const occ = e.target.value || null;
                onChange({
                  ...profile,
                  occupation: occ,
                  is_student: occ === "student" ? true : false,
                });
              }}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-[#132F5B] focus:outline-none"
            >
              <option value="">
                {language === "hi" ? "नहीं बताया" : "Not set"}
              </option>
              <option value="student">
                {language === "hi" ? "छात्र / छात्रा" : "Student"}
              </option>
              <option value="farmer">
                {language === "hi" ? "किसान" : "Farmer"}
              </option>
              <option value="worker">
                {language === "hi" ? "श्रमिक / मज़दूर" : "Worker"}
              </option>
              <option value="self-employed shop owner">
                {language === "hi" ? "दुकानदार / व्यापारी" : "Shop Owner / Trader"}
              </option>
              <option value="unemployed">
                {language === "hi" ? "बेरोजगार / गृहिणी" : "Unemployed / Homemaker"}
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="profile-marital"
              className="block font-bold text-[#0F2749]"
            >
              {language === "hi" ? "वैवाहिक स्थिति" : "Marital status"}
            </label>
            <select
              id="profile-marital"
              value={profile.marital_status ?? ""}
              onChange={(e) =>
                onChange({
                  ...profile,
                  marital_status: (e.target.value || null) as MaritalStatus | null,
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 focus:border-[#132F5B] focus:outline-none"
            >
              <option value="">
                {language === "hi" ? "नहीं बताया" : "Not set"}
              </option>
              <option value="single">
                {language === "hi" ? "अविवाहित" : "Single"}
              </option>
              <option value="married">
                {language === "hi" ? "विवाहित" : "Married"}
              </option>
              <option value="widow">
                {language === "hi" ? "विधवा" : "Widow"}
              </option>
              <option value="divorced">
                {language === "hi" ? "तलाकशुदा" : "Divorced"}
              </option>
              <option value="separated">
                {language === "hi" ? "अलग रह रहीं" : "Separated"}
              </option>
            </select>
          </div>
        </div>

        {/* Conditional Farmer Land Input */}
        {profile.occupation === "farmer" && (
          <div>
            <label
              htmlFor="profile-land"
              className="block font-bold text-[#0F2749]"
            >
              {language === "hi"
                ? "खेती की भूमि (हेक्टेयर में, वैकल्पिक)"
                : "Farm landholding (hectares, optional)"}
            </label>
            <input
              id="profile-land"
              type="number"
              min={0}
              step={0.5}
              value={profile.land_hectares ?? ""}
              placeholder={language === "hi" ? "जैसे 1.5" : "e.g. 1.5"}
              onChange={(e) =>
                onChange({
                  ...profile,
                  land_hectares:
                    e.target.value === "" ? null : parseFloat(e.target.value),
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-[#132F5B] focus:outline-none"
            />
          </div>
        )}

        {/* Row 4: Social Category Direct Chips */}
        <div>
          <span className="block font-bold text-[#0F2749]">
            {language === "hi" ? "सामाजिक वर्ग" : "Social category"}
          </span>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5 sm:grid-cols-6">
            {CATEGORIES.map((cat) => {
              const active = profile.categories.includes(cat);
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={active}
                  onClick={() => toggleCategory(cat)}
                  className={`rounded-lg border px-2 py-1.5 text-xs font-bold transition ${
                    active
                      ? "border-[#132F5B] bg-[#132F5B] text-white shadow-sm"
                      : "border-slate-300 bg-slate-50 text-slate-700 hover:border-[#132F5B]/50 hover:bg-white"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 5: Clear Yes / No / Not sure Segmented Controls for BPL & Disability */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          <SegmentedBoolean
            label={language === "hi" ? "बीपीएल (BPL) कार्ड?" : "BPL ration card?"}
            value={profile.is_bpl}
            language={language}
            onChange={(next) => onChange({ ...profile, is_bpl: next })}
          />
          <SegmentedBoolean
            label={
              language === "hi"
                ? "दिव्यांगता प्रमाण-पत्र?"
                : "Certified disability?"
            }
            value={profile.is_disabled}
            language={language}
            onChange={(next) => onChange({ ...profile, is_disabled: next })}
          />
        </div>

        {/* Conditional Disability % Input */}
        {profile.is_disabled === true && (
          <div>
            <label
              htmlFor="profile-disability-pct"
              className="block font-bold text-[#0F2749]"
            >
              {language === "hi"
                ? "दिव्यांगता प्रतिशत (%, वैकल्पिक)"
                : "Disability percentage (%, optional)"}
            </label>
            <input
              id="profile-disability-pct"
              type="number"
              min={0}
              max={100}
              value={profile.disability_percent ?? ""}
              placeholder={language === "hi" ? "जैसे 40" : "e.g. 40"}
              onChange={(e) =>
                onChange({
                  ...profile,
                  disability_percent:
                    e.target.value === ""
                      ? null
                      : parseInt(e.target.value, 10),
                })
              }
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-[#132F5B] focus:outline-none"
            />
          </div>
        )}
      </div>

      {/* 4. Profile Completeness Meter (X of 8) & Synced Next Question */}
      <div className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-2.5">
        <div className="flex items-center justify-between text-xs font-bold text-[#0F2749]">
          <span>
            {language === "hi"
              ? `प्रोफ़ाइल ${filledCount}/8`
              : `Profile ${filledCount} of 8`}
          </span>
          <span className="text-slate-500">{meterPercent}%</span>
        </div>
        <div
          className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200"
          role="progressbar"
          aria-valuenow={filledCount}
          aria-valuemin={0}
          aria-valuemax={8}
          aria-label={
            language === "hi"
              ? `प्रोफ़ाइल पूर्णता: 8 में से ${filledCount}`
              : `Profile completeness: ${filledCount} of 8`
          }
        >
          <div
            className="h-full rounded-full bg-[#132F5B] transition-all"
            style={{ width: `${meterPercent}%` }}
          />
        </div>
        {nextQuestionText && (
          <div className="rounded-xl border border-amber-200 bg-[#FFF8EB] px-3 py-2 text-xs leading-snug text-[#0F2749]">
            <span className="font-extrabold">
              {language === "hi" ? "अब यह बताएं: " : "Answer this next: "}
            </span>
            <span className="font-medium text-slate-800">
              {nextQuestionText}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
