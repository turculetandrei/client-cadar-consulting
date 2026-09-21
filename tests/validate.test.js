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

  it("returns Romanian error messages", () => {
    const errors = validateConsultation({ ...valid, nume: "" });
    expect(errors.nume).toMatch(/[ăâîșț]/i);
  });
});

describe("validateCallback", () => {
  it("needs only name, phone and consent", () => {
    expect(validateCallback({ nume: "Ion", telefon: "0771193001", consent: true })).toEqual({});
  });

  it("still requires consent", () => {
    expect(validateCallback({ nume: "Ion", telefon: "0771193001", consent: false })).toHaveProperty("consent");
  });
});
