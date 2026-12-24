import { describe, expect, it } from "vitest";

import { bookingRequestSchema } from "@/lib/booking-schema";

const validRequest = {
  name: "Taylor Morgan",
  phone: "+1 (212) 555-0144",
  service: "Botox",
  notes: "",
  consent: true,
};

describe("booking request validation", () => {
  it("accepts a complete request with consent", () => {
    expect(bookingRequestSchema.safeParse(validRequest).success).toBe(true);
  });

  it("rejects a request without consent or a valid phone number", () => {
    expect(
      bookingRequestSchema.safeParse({ ...validRequest, consent: false }).success,
    ).toBe(false);
    expect(
      bookingRequestSchema.safeParse({ ...validRequest, phone: "call me" }).success,
    ).toBe(false);
  });

  it("rejects overlong notes and unknown fields", () => {
    expect(
      bookingRequestSchema.safeParse({ ...validRequest, notes: "n".repeat(1001) }).success,
    ).toBe(false);
    expect(
      bookingRequestSchema.safeParse({ ...validRequest, unexpected: "extra" }).success,
    ).toBe(false);
  });
});