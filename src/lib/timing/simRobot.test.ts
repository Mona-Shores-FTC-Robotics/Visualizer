// Fork (4 Dec 2026): the preview runs each Auto at its robot's pace as biobuzz's Java simulator ran
// it (timing.json's "robots" and "autos", written by biobuzz tools/sim-timing), and turns in a
// path's last 4 in at the drivetrain's own rate, as the simulator does.
import { describe, expect, it } from "vitest";
import { parseTimingFile, simRobotFacts, timingFileText } from "./model";
import { motionProfile, turnLimitedTimes } from "../../sim/motionProfile";
import { DEFAULT_SETTINGS } from "../../config";
import { simTurning, SIM_JOIN_IN } from "./simDrive";

const FILE = JSON.stringify({
  version: 1,
  facts: { volleyS: { value: 2.5 } },
  robots: {
    "19429": { volleyS: { value: 2.4, source: "sim" }, tipLoad: { value: 3 } },
    "20245": { volleyS: { value: 1.7 }, pickFlowerS: { value: 2.8 } },
  },
  autos: { "r-no-cross": "19429", "l-no-cross": "20245" },
  autoFacts: { "r-no-cross": { pickFlowerS: { value: 3.2 } } },
});

describe("each robot's simulated facts", () => {
  it("are read by the Auto's design, robot facts only", () => {
    const file = parseTimingFile(FILE);
    expect(simRobotFacts(file, "r-no-cross")).toEqual({
      volleyS: 2.4,
      pickFlowerS: 3.2,
    });
    expect(simRobotFacts(file, "l-no-cross")).toEqual({
      volleyS: 1.7,
      pickFlowerS: 2.8,
    });
    expect(simRobotFacts(file, "r-solo")).toBeUndefined();
  });

  it("survive the file being written back", () => {
    const file = parseTimingFile(FILE);
    const again = parseTimingFile(timingFileText({ volleyS: 2.5 }, file));
    expect(again.robots).toEqual(file.robots);
    expect(again.autos).toEqual(file.autos);
    expect(again.autoFacts).toEqual(file.autoFacts);
  });
});

describe("a turn in place", () => {
  it("turns at the drivetrain's rate, as the simulator does, not the shared one", () => {
    const settings = simTurning(DEFAULT_SETTINGS);
    const length = 0.2;
    const profile = motionProfile(length, settings);
    const heading = (d: number) => 290 - (160 * d) / length;
    const table = turnLimitedTimes(
      profile,
      length,
      heading,
      settings.turnShareRadPerS!,
      60,
      { within: SIM_JOIN_IN, aVelocity: settings.maxTurnRadPerS! },
    )!;
    const seconds = table.times[table.times.length - 1];
    // 160 deg at 300 deg/s.
    expect(seconds).toBeCloseTo(160 / 300, 1);
  });
});
