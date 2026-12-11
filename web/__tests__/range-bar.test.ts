import { describe, expect, it } from "vitest";
import { rangeBarGeometry } from "@/lib/range-bar";

describe("rangeBarGeometry", () => {
  it("places normal values inside the 25%-75% band", () => {
    const g = rangeBarGeometry(75, 60, 90);
    expect(g.bandLeftPct).toBeCloseTo(25);
    expect(g.bandWidthPct).toBeCloseTo(50);
    expect(g.markerPct).toBeCloseTo(50);
    expect(g.status).toBe("normal");
  });

  it("clamps values far outside the axis to 0% and 100%", () => {
    const low = rangeBarGeometry(0, 60, 90);
    expect(low.markerPct).toBe(0);
    expect(low.status).toBe("low");

    const high = rangeBarGeometry(200, 60, 90);
    expect(high.markerPct).toBe(100);
    expect(high.status).toBe("high");
  });
});
