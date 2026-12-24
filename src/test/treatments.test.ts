import { describe, expect, it } from "vitest";

import { filterTreatments } from "@/lib/treatments";

describe("treatment filters", () => {
  it("shows all 17 treatments by default and the expected category groups", () => {
    expect(filterTreatments("All")).toHaveLength(17);
    expect(filterTreatments("Injectables")).toHaveLength(4);
    expect(filterTreatments("Skin & Pigment")).toHaveLength(7);
    expect(filterTreatments("Laser & Minor")).toHaveLength(5);
    expect(filterTreatments("Weight Support")).toHaveLength(1);
  });
});