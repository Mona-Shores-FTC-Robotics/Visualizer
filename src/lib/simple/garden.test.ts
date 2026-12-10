// The GARDEN gather's picture, and CornerGather's in a scoring-table corner (garden.ts).
import { describe, expect, it } from "vitest";
import { CORNERS, GARDENS, gatherPlan } from "./garden";
import { FIELD_SIZE } from "../../config/defaults";

describe("gatherPlan", () => {
  it("gathers in the red GARDEN from GARDEN_STAGING, ending where it started", () => {
    const plan = gatherPlan("c", { x: 11.5, y: 22.1, headingDeg: 270 }, 0);
    expect(plan?.garden.name).toBe("red GARDEN");
    const last = plan!.motions.at(-1)!;
    expect(last.t1).toBeCloseTo(plan!.seconds, 6);
  });

  it("finds no GARDEN at the scoring-table corner, and the red corner with CORNERS", () => {
    const from = { x: 20, y: 133, headingDeg: 180 };
    expect(gatherPlan("c", from, 0, undefined, 8.1, GARDENS)).toBeNull();
    const plan = gatherPlan("c", from, 0, undefined, 8.1, CORNERS);
    expect(plan?.garden.name).toBe("red scoring-table corner");
    expect(plan!.seconds).toBeGreaterThan(0.4);
  });

  it("holds the corner gather's frame off the scoring-table wall and its nose at the gather pose", () => {
    const plan = gatherPlan(
      "c",
      { x: 20, y: 133, headingDeg: 180 },
      0,
      undefined,
      8.1,
      CORNERS,
    )!;
    const dwell = plan.motions.find(
      (m) => m.motion && m.t1 - m.t0 > 0.3 && m.t1 - m.t0 < 0.5,
    );
    expect(dwell).toBeTruthy();
    // The drive in aims past the gather pose; the walls hold the centre at x 9.5, y up to the wall less half the frame.
    const g = CORNERS[0].gather;
    expect(g.x).toBe(9.5);
    expect(g.y).toBeCloseTo(FIELD_SIZE - 8.5, 6);
  });
});
