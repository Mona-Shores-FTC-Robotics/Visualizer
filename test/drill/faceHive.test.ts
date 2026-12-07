import { describe, expect, test } from "vitest";
import type { ControlsFile } from "../../src/drill/controls";
import {
  cameraView,
  HiveFace,
  squareMayFeed,
  squareNumbers,
} from "../../src/drill/faceHive";
import { matchPageLines, type MatchPageFile } from "../../src/drill/matchPage";
import { DrillSession } from "../../src/drill/session";
import controlsJson from "../fixtures/biobuzz/master-2026-12-07/controls.json";
import pageJson from "../fixtures/biobuzz/master-2026-12-07/match-page.json";
import { pad, rapier } from "./helpers";

// The driver's Square on biobuzz master as of 7 Dec 2026 (#994): FACE_HIVE, held, turns the robot to
// face our near CELL and shoots from where it is on the camera's range (opmodes/HiveFace).

const CONTROLS = controlsJson as unknown as ControlsFile;
const PAGE = pageJson as unknown as MatchPageFile;
const text = (html: string) => html.replace(/<[^>]*>/g, "");
const wrapDeg = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

async function session(team: 19429 | 20245 = 20245) {
  const s = new DrillSession(await rapier(), CONTROLS, team, "two", 1);
  s.openingAuto = null;
  s.start();
  return s;
}
const place = (s: DrillSession, x: number, z: number, heading = 0) => {
  s.sim.robot.setTranslation({ x, y: s.sim.robot.translation().y, z }, true);
  s.sim.robot.setRotation(
    { x: 0, y: Math.sin(heading / 2), z: 0, w: Math.cos(heading / 2) },
    true,
  );
};
const page = (s: DrillSession) => {
  const st = s.teleop.status();
  return matchPageLines(PAGE, {
    status: st,
    lane: st.lane,
    laneFull: st.lane >= s.presets[0].laneCapacity,
    intakeRunning: true,
  }).map(text);
};

describe("HiveFace, the port", () => {
  const OFF = 5,
    DONE = 1.5,
    AFTER = 0.5,
    SPAN = 45;
  const step = (f: HiveFace, cam: number, odo: number, h: number, t: number) =>
    f.update(true, cam, odo, h, t, OFF, DONE, AFTER, SPAN);

  test("the camera faces the CELL offset by the tag-view angle; not held, no turn", () => {
    const f = new HiveFace();
    expect(step(f, 20, 30, 0, 0)).toBeCloseTo(15);
    expect(f.source).toBe("CAMERA");
    expect(
      Number.isNaN(f.update(false, 20, 30, 0, 1, OFF, DONE, AFTER, SPAN)),
    ).toBe(true);
    expect(f.source).toBe("NONE");
  });

  test("an odometry turn that ends with no tags searches, both ways, until a tag shows", () => {
    const f = new HiveFace();
    step(f, NaN, OFF + 0.5, 90, 0);
    expect(f.source).toBe("ODOMETRY");
    expect(step(f, NaN, OFF + 0.5, 90, AFTER + 0.01)).toBeCloseTo(SPAN);
    expect(f.isSearching).toBe(true);
    expect(step(f, NaN, 30, 90 + SPAN, 1)).toBeCloseTo(-2 * SPAN);
    expect(step(f, 2, NaN, 60, 2)).toBeCloseTo(-3);
    expect(f.source).toBe("CAMERA");
  });

  test("the camera model, the fire rule and the guarded numbers", () => {
    expect(cameraView(0)).toEqual({ sees: true, twoTags: true });
    expect(cameraView(28)).toEqual({ sees: true, twoTags: false });
    expect(cameraView(-90).sees).toBe(false);
    expect(squareMayFeed(true, true, true, true)).toBe(true);
    expect(squareMayFeed(true, false, true, true)).toBe(false);
    expect(squareMayFeed(false, true, true, true)).toBe(false);
    const n = squareNumbers(CONTROLS.teleOp);
    expect(n).toEqual({
      offsetDeg: 0,
      searchAfterS: 0.5,
      spanDeg: 45,
      searchTurn: 0.3,
    });
    expect(squareNumbers({ squareFaceOffsetDeg: 99 }).offsetDeg).toBe(30);
  });
});

describe("Square on master's controls (FACE_HIVE)", () => {
  test("the file binds Square to FACE_HIVE and has no launch spots", () => {
    const sq = CONTROLS.layouts.turretAiming.find(
      (b) => b.pad === "DRIVER" && b.input === "SQUARE",
    );
    expect(sq?.action).toBe("FACE_HIVE");
    expect(CONTROLS.launchSpots).toBeUndefined();
  });

  test("held facing away, the robot turns onto the CELL, the page goes NO TAGS → CAM, and it shoots from there", async () => {
    const s = await session();
    place(s, -0.32, 1.3, Math.PI); // facing the red wall, the CELL off to its right
    s.advance(0.3);
    s.sim.carried = ["pollen", "pollen", "pollen", "pollen"];
    const p0 = s.sim.robot.translation();
    s.advance(0.1, pad(["SQUARE"]));
    expect(s.teleop.status().square).not.toBeNull();
    expect(page(s)).toContain("NO TAGS · L-- · F--");
    let sawCam = false;
    for (let i = 0; i < 100 && s.teleop.launched < 4; i++) {
      s.advance(0.05, pad(["SQUARE"]));
      if (page(s).some((l) => /^CAM \d+ · L-- · F--$/.test(l))) sawCam = true;
    }
    expect(sawCam).toBe(true);
    expect(s.teleop.launched).toBe(4);
    // It faced the CELL: the camera sees it near the robot's forward.
    expect(s.teleop.status().square?.source).toBe("CAMERA");
    // Only the heading was taken over: with no stick, it stayed about where it was.
    const p1 = s.sim.robot.translation();
    expect(Math.hypot(p1.x - p0.x, p1.z - p0.z)).toBeLessThan(0.15);
    s.advance(0.1);
    expect(s.teleop.status().square).toBeNull();
  }, 60000);

  test("the left stick still drives while Square holds the heading; the right stick's turn is ignored", async () => {
    const s = await session();
    place(s, -1.5, -1.2, 0);
    s.advance(0.3);
    const a = s.sim.robot.translation();
    s.advance(1.0, pad(["SQUARE"], { ly: -1, rx: 1 }));
    const b = s.sim.robot.translation();
    expect(Math.hypot(b.x - a.x, b.z - a.z)).toBeGreaterThan(0.4);
    expect(s.teleop.status().square).not.toBeNull();
  }, 60000);

  test("with the turret LOCKED it only faces the HIVE: no shot, and the alert says so", async () => {
    const s = await session();
    place(s, -0.32, 1.3, Math.PI);
    s.advance(0.6, pad(), pad(["TRIANGLE"])); // the operator's Triangle held: LOCKED
    s.advance(0.05);
    expect(s.teleop.turretMode).toBe("LOCKED");
    s.sim.carried = ["pollen", "pollen", "pollen", "pollen"];
    const h0 = s.sim.heading;
    s.advance(3, pad(["SQUARE"]));
    expect(
      Math.abs(wrapDeg(((s.sim.heading - h0) * 180) / Math.PI)),
    ).toBeGreaterThan(20);
    expect(s.teleop.launched).toBe(0);
    expect(page(s)).toContain("SQUARE: AIM TURRET");
  }, 60000);
});
