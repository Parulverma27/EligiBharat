"use client";

import React, { useState } from "react";
import {
  Accessibility,
  Check,
  ChevronDown,
  ChevronUp,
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

const CATEGORIES: Category[] = ["SC", "ST", "OBC", "General", "EWS", "Minority"];

const SAMPLE_PERSONAS: Array<{
  titleEn: string;
  subEn: string;
  titleHi: string;
  subHi: string;
  profile: UserProfile;
}> = [
  {
    titleEn: "32yo Farmer",
    subEn: "Gujarat • OBC • ₹1.2L",
    titleHi: "32 वर्षीय किसान",
    subHi: "गुजरात • OBC • ₹1.2L",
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
    titleEn: "68yo SC Widow",
    subEn: "Rajasthan • ₹36k • BPL",
    titleHi: "68 वर्षीय विधवा",
    subHi: "राजस्थान • SC • BPL",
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
    titleEn: "16yo Girl Student",
    subEn: "UP • SC • ₹1.2L",
    titleHi: "16 वर्षीय छात्रा",
    subHi: "उत्तर प्रदेश • SC • ₹1.2L",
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
    titleEn: "19yo B.Tech Girl",
    subEn: "Assam • Gen • ₹4.5L",
    titleHi: "19 वर्षीय छात्रा",
    subHi: "असम • B.Tech • ₹4.5L",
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

export function ProfileForm({
  profile,
  language,
  onChange,
  onReset,
  onClearMyData,
  nextQuestionText,
}: ProfileFormProps) {
  const [showEditor, setShowEditor] = useState(false);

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

  const occDisplay =
    profile.occupation === "farmer"
      ? language === "hi"
        ? "किसान"
        : "Farmer"
      : profile.occupation === "student"
        ? language === "hi"
          ? "छात्र"
          : "Student"
        : profile.occupation === "worker"
          ? language === "hi"
            ? "श्रमिक"
            : "Worker"
          : profile.occupation === "self-employed shop owner"
            ? language === "hi"
              ? "व्यापारी"
              : "Trader"
            : profile.occupation === "unemployed"
              ? language === "hi"
                ? "बेरोजगार"
                : "Unemployed"
              : language === "hi"
                ? "व्यवसाय"
                : "Occupation";

  const bplDisplay =
    profile.is_bpl === null
      ? language === "hi"
        ? "बीपीएल: पूछें"
        : "BPL: Ask"
      : profile.is_bpl
        ? language === "hi"
          ? "बीपीएल: हाँ"
          : "BPL: Yes"
        : language === "hi"
          ? "बीपीएल: नहीं"
          : "BPL: No";

  const disabilityDisplay =
    profile.is_disabled === null
      ? language === "hi"
        ? "दिव्यांगता: पूछें"
        : "Disability: Ask"
      : profile.is_disabled
        ? language === "hi"
          ? "दिव्यांगता: हाँ"
          : "Disability: Yes"
        : language === "hi"
          ? "दिव्यांगता: नहीं"
          : "Disability: No";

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

      {/* 2. Core Inputs Directly on the Face of the Card */}
      <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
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
            placeholder={language === "hi" ? "जैसे 32" : "e.g. 32"}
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

      {/* 3. Quick Attribute Toggle Pills in a Balanced 2x2 Grid */}
      <div className="mt-3 grid grid-cols-2 gap-1.5">
        <button
          type="button"
          onClick={() => setShowEditor(true)}
          className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-[#0F2749] hover:bg-slate-100 truncate"
        >
          {profile.categories.length > 0
            ? profile.categories.join(", ")
            : language === "hi"
              ? "वर्ग चुनें"
              : "Category"}
        </button>

        <button
          type="button"
          onClick={() => setShowEditor(true)}
          className="inline-flex items-center justify-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-[#0F2749] hover:bg-slate-100 truncate"
        >
          <Tractor className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
          <span className="truncate">{occDisplay}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onChange({
              ...profile,
              is_bpl:
                profile.is_bpl === null
                  ? true
                  : profile.is_bpl
                    ? false
                    : null,
            })
          }
          className="inline-flex items-center justify-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-[#0F2749] hover:bg-slate-100 truncate"
        >
          <Check className="h-3.5 w-3.5 shrink-0 stroke-[3] text-amber-500" />
          <span className="truncate">{bplDisplay}</span>
        </button>

        <button
          type="button"
          onClick={() =>
            onChange({
              ...profile,
              is_disabled:
                profile.is_disabled === null
                  ? true
                  : profile.is_disabled
                    ? false
                    : null,
            })
          }
          className="inline-flex items-center justify-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-bold text-[#0F2749] hover:bg-slate-100 truncate"
        >
          <Accessibility className="h-3.5 w-3.5 shrink-0 text-blue-600" />
          <span className="truncate">{disabilityDisplay}</span>
        </button>
      </div>

      {/* 4. Profile Completeness Meter (X of 8) & Answer This Next Hint */}
      <div className="mt-3 space-y-1.5 border-t border-slate-100 pt-2.5">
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

      {/* 5. Sample Personas in a Clean 2x2 Grid */}
      <div className="mt-2.5 border-t border-slate-100 pt-2.5">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
          {language === "hi"
            ? "त्वरित उदाहरण प्रोफ़ाइल:"
            : "Quick Sample Personas:"}
        </span>
        <div className="mt-1.5 grid grid-cols-2 gap-1.5">
          {SAMPLE_PERSONAS.map((p, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => onChange(p.profile)}
              className="flex flex-col items-start rounded-xl border border-slate-200 bg-slate-50/90 px-2.5 py-1.5 text-left hover:border-[#132F5B] hover:bg-blue-50/60 transition"
            >
              <span className="text-[11.5px] font-bold leading-tight text-[#0F2749]">
                {language === "hi" ? p.titleHi : p.titleEn}
              </span>
              <span className="mt-0.5 text-[10px] font-medium leading-tight text-slate-500">
                {language === "hi" ? p.subHi : p.subEn}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 6. "More Details v" Toggle Button (Collapsed by Default) */}
      <div className="mt-3 border-t border-slate-100 pt-2 text-center">
        <button
          type="button"
          onClick={() => setShowEditor(!showEditor)}
          className="inline-flex items-center gap-1 text-xs font-bold text-[#0F2749] hover:underline"
        >
          <span>
            {showEditor
              ? language === "hi"
                ? "विवरण छुपाएं"
                : "Hide Details"
              : language === "hi"
                ? "अधिक विवरण (व्यवसाय और वर्ग)"
                : "More Details (Occupation & Category)"}
          </span>
          {showEditor ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* 7. Expandable Drawer for Extra Fields */}
      {showEditor && (
        <div className="mt-3 space-y-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3 text-xs">
          <div>
            <label
              htmlFor="profile-occupation"
              className="block font-semibold text-slate-700"
            >
              {language === "hi" ? "व्यवसाय" : "Occupation"}
            </label>
            <select
              id="profile-occupation"
              value={profile.occupation ?? ""}
              onChange={(e) => {
                const occ = e.target.value || null;
                onChange({
                  ...profile,
                  occupation: occ,
                  is_student: occ === "student" ? true : profile.is_student,
                });
              }}
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-slate-900"
            >
              <option value="">
                {language === "hi" ? "नहीं बताया" : "Not set"}
              </option>
              <option value="farmer">
                {language === "hi" ? "किसान" : "Farmer / Cultivator"}
              </option>
              <option value="student">
                {language === "hi" ? "छात्र / छात्रा" : "Student"}
              </option>
              <option value="worker">
                {language === "hi" ? "श्रमिक / मज़दूर" : "Worker / Labourer"}
              </option>
              <option value="self-employed shop owner">
                {language === "hi"
                  ? "दुकानदार / व्यापारी"
                  : "Shop Owner / Trader (Vyapari)"}
              </option>
              <option value="unemployed">
                {language === "hi"
                  ? "बेरोजगार / गृहिणी"
                  : "Unemployed / Homemaker"}
              </option>
            </select>
          </div>

          <div>
            <span className="block font-semibold text-slate-700">
              {language === "hi" ? "सामाजिक वर्ग" : "Social Categories"}
            </span>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => {
                const active = profile.categories.includes(cat);
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    className={`rounded-md border px-2.5 py-1 text-[11px] font-bold transition ${
                      active
                        ? "border-[#132F5B] bg-[#132F5B] text-white"
                        : "border-slate-300 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
