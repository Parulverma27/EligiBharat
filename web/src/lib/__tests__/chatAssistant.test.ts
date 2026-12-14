import { describe, expect, it } from "vitest";
import {
  extractSmartProfile,
  getQuickRepliesForField,
  runSmartChatTurn,
} from "@/lib/chatAssistant";
import { EMPTY_PROFILE } from "@/lib/checker";

describe("chatAssistant", () => {
  it("handles greetings warmly without dumping a scheme wall", () => {
    const res = runSmartChatTurn("hi", EMPTY_PROFILE, [], 0, "en");
    expect(res.reply).toContain("Namaste");
    expect(res.reply).not.toContain("POSSIBLY ELIGIBLE");
    expect(res.asked_fields).toEqual([]);
  });

  it("handles Hindi greetings in Hindi", () => {
    const res = runSmartChatTurn("नमस्ते", EMPTY_PROFILE, [], 0, "en");
    expect(res.language).toBe("hi");
    expect(res.reply).toContain("नमस्ते");
  });

  it("parses context-aware Yes/No follow-up replies for disability and BPL", () => {
    const r1 = extractSmartProfile("No", EMPTY_PROFILE, "is_disabled");
    expect(r1.profile.is_disabled).toBe(false);
    expect(r1.changedFields).toContain("is_disabled");

    const r2 = extractSmartProfile("हाँ", EMPTY_PROFILE, "is_bpl");
    expect(r2.profile.is_bpl).toBe(true);
    expect(r2.changedFields).toContain("is_bpl");

    const r3 = extractSmartProfile("25", EMPTY_PROFILE, "age");
    expect(r3.profile.age).toBe(25);
  });

  it("extracts Hinglish shorthand, state abbreviations, and negations", () => {
    const { profile, changedFields } = extractSmartProfile(
      "25f from UP, income 50k, not BPL",
      EMPTY_PROFILE,
      null
    );
    expect(profile.age).toBe(25);
    expect(profile.gender).toBe("female");
    expect(profile.state).toBe("Uttar Pradesh");
    expect(profile.annual_income_inr).toBe(50000);
    expect(profile.is_bpl).toBe(false);
    expect(changedFields).toEqual(
      expect.arrayContaining(["age", "gender", "state", "annual_income_inr", "is_bpl"])
    );
  });

  it("answers specific scheme questions using scheme explanations and checkScheme", () => {
    const farmerProfile = {
      ...EMPTY_PROFILE,
      age: 35,
      state: "Gujarat",
      annual_income_inr: 100000,
      occupation: "farmer",
    };
    const res = runSmartChatTurn(
      "Tell me about PM-KISAN",
      farmerProfile,
      [],
      1,
      "en"
    );
    expect(res.reply).toContain("Pradhan Mantri Kisan Samman Nidhi");
    expect(res.reply).toContain("/schemes/pm-kisan");
    expect(res.reply).toContain("Your result:");
  });

  it("returns bilingual one-tap quick replies for choice fields", () => {
    const enOpts = getQuickRepliesForField("is_disabled", "en");
    expect(enOpts.map((o) => o.label)).toEqual(["Yes", "No"]);

    const hiOpts = getQuickRepliesForField("is_disabled", "hi");
    expect(hiOpts.map((o) => o.label)).toEqual(["हाँ", "नहीं"]);
  });

  it("answers post-12th scholarship query for younger brother cleanly without raw asterisks", () => {
    const res = runSmartChatTurn(
      "i am searching for scholarships for my younger brother after 12th tell me those",
      EMPTY_PROFILE,
      [],
      0,
      "en"
    );
    expect(res.profile.gender).toBe("male");
    expect(res.profile.occupation).toBe("student");
    expect(res.profile.education_stage).toBe("post_matric");
    expect(res.reply).toContain("Post-Matric");
    expect(res.reply).not.toContain("Single Girl Child");
    expect(res.reply).not.toContain("Pragati");
    expect(res.reply).not.toContain("**");
  });
});
