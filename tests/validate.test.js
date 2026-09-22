import { describe, it, expect } from "vitest";
import { validateConsultation, validateCallback } from "@/lib/validate";

const valid = {
  nume: "Ion Popescu",
  telefon: "0771193001",
  email: "ion@exemplu.ro",
  mesaj: "Doresc o consultanță.",
  consent: true,
};

describe("validateConsultation", () => {
  it("accepts a complete submission", () => {
    expect(validateConsultation(valid)).toEqual({});
  });

  it("requires a name", () => {
    expect(validateConsultation({ ...valid, nume: "  " })).toHaveProperty("nume");
  });

  it("requires consent", () => {
    expect(validateConsultation({ ...valid, consent: false })).toHaveProperty("consent");
  });

  it("rejects a malformed email", () => {
    expect(validateConsultation({ ...valid, email: "ion@" })).toHaveProperty("email");
  });

  it("accepts Romanian phone numbers with spaces", () => {
    expect(validateConsultation({ ...valid, telefon: "0771 193 001" })).toEqual({});
  });

  it("rejects a phone number that is too short", () => {
    expect(validateConsultation({ ...valid, telefon: "0771" })).toHaveProperty("telefon");
  });

  // The 9-digit floor is deliberately permissive (real Romanian mobiles are
  // 10 digits, 07XXXXXXXX) — do not tighten it without a product decision.
  it("rejects a phone number with exactly 8 digits", () => {
    expect(validateConsultation({ ...valid, telefon: "07711930" })).toHaveProperty("telefon");
  });

  it("accepts a phone number with exactly 9 digits", () => {
    expect(validateConsultation({ ...valid, telefon: "077119300" })).not.toHaveProperty("telefon");
  });

  it("returns Romanian error messages", () => {
    const errors = validateConsultation({ ...valid, nume: "" });
    expect(errors.nume).toMatch(/[ăâîșț]/i);
  });

  it("accepts an empty string email as blank (optional, not required)", () => {
    expect(validateConsultation({ ...valid, email: "" })).toEqual({});
  });

  it("accepts a payload with the email key omitted entirely", () => {
    const { email, ...withoutEmail } = valid;
    expect(validateConsultation(withoutEmail)).toEqual({});
  });
});

describe("validateCallback", () => {
  it("needs only name, phone and consent", () => {
    expect(validateCallback({ nume: "Ion", telefon: "0771193001", consent: true })).toEqual({});
  });

  it("still requires consent", () => {
    expect(validateCallback({ nume: "Ion", telefon: "0771193001", consent: false })).toHaveProperty("consent");
  });

  // Same deliberately permissive 9-digit floor as validateConsultation
  // (real Romanian mobiles are 10 digits, 07XXXXXXXX).
  it("rejects a phone number with exactly 8 digits", () => {
    expect(validateCallback({ nume: "Ion", telefon: "07711930", consent: true })).toHaveProperty("telefon");
  });

  it("accepts a phone number with exactly 9 digits", () => {
    expect(validateCallback({ nume: "Ion", telefon: "077119300", consent: true })).not.toHaveProperty("telefon");
  });
});
