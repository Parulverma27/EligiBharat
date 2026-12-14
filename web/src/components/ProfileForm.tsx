"use client";

import React from "react";
import {
  Briefcase,
  GraduationCap,
  RotateCcw,
  Tractor,
  Trash2,
  User,
} from "lucide-react";
import { EMPTY_PROFILE, INDIAN_STATES } from "@/lib/checker";
import type { Category, Gender, Language, UserProfile } from "@/types/scheme";

export interface ProfileFormProps {
  profile: UserProfile;
  language: Language;
  onChange: (updated: UserProfile) => void;
  onReset: () => void;
  onClearMyData?: () => void;
  nextQuestionText?: string | null;
}

const CATEGORIES: Category[] = ["General", "OBC", "SC", "ST", "EWS", "Minority"];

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
        className="mt-1 grid grid-cols-3 rounded-lg border border-slate-300 bg-slate-50 p-0.5 text-[11px] font-bold"
        role="group"
        aria-label={label}
      >
        {options.map((opt) => {
          const active = value === opt.val;
          return (
            <button
              key={String(opt.val)}
              type="button"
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

      {/* 3. Direct Form Fields — All 8 Profile Fields Clearly Visible */}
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
                  {st}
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

        {/* Row 3: Occupation Dropdown (with matching icon) */}
        <div>
          <label
            htmlFor="profile-occupation"
            className="flex items-center gap-1.5 font-bold text-[#0F2749]"
          >
            <span>{language === "hi" ? "व्यवसाय / स्थिति" : "Occupation"}</span>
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
              {language === "hi" ? "किसान" : "Farmer / Cultivator"}
            </option>
            <option value="worker">
              {language === "hi" ? "श्रमिक / मज़दूर" : "Worker / Labourer"}
            </option>
            <option value="self-employed shop owner">
              {language === "hi"
                ? "दुकानदार / व्यापारी"
                : "Shop Owner / Trader"}
            </option>
            <option value="unemployed">
              {language === "hi"
                ? "बेरोजगार / गृहिणी"
                : "Unemployed / Homemaker"}
            </option>
          </select>
        </div>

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
                  onClick={() => toggleCategory(cat)}
                  className={`rounded-lg border px-2 py-1.5 text-[11px] font-bold transition ${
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
      </div>

      {/* 4. Profile Completeness Meter (X of 8) & Synced Next Question */}
      <div className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-2.5">
        <div className="flex items-center justify-between text-[11px] font-bold text-[#0F2749]">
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
          <div className="rounded-xl border border-amber-200 bg-[#FFF8EB] px-3 py-2 text-[11.5px] leading-snug text-[#0F2749]">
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
