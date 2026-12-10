// A partner stand-in's POLLEN left on the tiles (staged.ts), placed as biobuzz's simulator does.
import { describe, expect, it } from "vitest";
import {
  stagedAt,
  stagedPieces,
  stagedSpots,
  type StagingRobot,
} from "./staged";

const FRAME = { rLength: 16.2, rWidth: 16.2, rForward: 0 };
const none = { actions: [], launches: [], waits: [] };

function robot(
  name: string | undefined,
  start: { x: number; y: number; headingDeg: number },
  poseAt: StagingRobot["poseAt"],
  endTime = 10,
): StagingRobot {
  return { name, start, poseAt, frame: FRAME, endTime, preview: none };
}

describe("stagedSpots", () => {
  it("sets nothing for a stand-in without Stage in its name", () => {
    expect(
      stagedSpots("Partner-Dragatrons", { x: 50, y: 50, headingDeg: 0 }),
    ).toEqual([]);
  });

  it("puts StageAllianceWall's row between it and the alliance wall", () => {
    // Backed onto the scoring-table wall 4 in off the alliance wall, facing the audience wall.
    const spots = stagedSpots("Partner-StageAllianceWall-Park", {
      x: 12.1,
      y: 133.4,
      headingDeg: 270,
    });
    expect(spots).toHaveLength(4);
    for (const s of spots) {
      expect(s.x).toBeCloseTo(2.4, 5);
      expect(s.y).toBeGreaterThan(129);
      expect(s.y).toBeLessThan(138);
    }
  });

  it("puts a plain Stage row along its left side", () => {
    const spots = stagedSpots("Partner-L-Stage-Park", {
      x: 30,
      y: 120,
      headingDeg: 0,
    });
    for (const s of spots) expect(s.y).toBeCloseTo(120 + 8.1 + 1.4 + 0.2, 5);
  });
});

describe("stagedPieces", () => {
  const stager = robot(
    "Partner-StageAllianceWall-Park",
    { x: 12.1, y: 133.4, headingDeg: 270 },
    () => ({
      x: 12.1,
      y: 88,
      heading: 270,
    }),
  );

  it("keeps them on the tiles until another robot's front reaches them", () => {
    // Our robot drives west along the scoring-table wall into the corner, from x 40 at 0 s to x 9 at 5 s.
    const ours = robot(
      "R-Dragatrons",
      { x: 40, y: 133, headingDeg: 180 },
      (t) => ({
        x: 40 - (31 * Math.min(t, 5)) / 5,
        y: 133,
        heading: 180,
      }),
    );
    const pieces = stagedPieces([ours, stager]);
    expect(pieces).toHaveLength(4);
    for (const p of pieces) {
      expect(p.takenAt).toBeGreaterThan(3);
      expect(p.takenAt).toBeLessThan(5.05);
    }
    expect(stagedAt(pieces, 1)).toHaveLength(4);
    expect(stagedAt(pieces, 6)).toHaveLength(0);
  });

  it("never lets the stand-in take its own", () => {
    expect(stagedPieces([stager]).every((p) => p.takenAt === Infinity)).toBe(
      true,
    );
  });
});
