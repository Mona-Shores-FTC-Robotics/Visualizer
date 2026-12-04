// The human player's NECTAR for the team's RightUnderHive pair (biobuzz master, 28 Nov 2026,
// after #809): L-RightUnderHive calls for two NECTARs, one at each end (nectar.ts).
import { describe, expect, it } from "vitest";
import { normalizeAuto } from "../auto/normalize";
import { normalizePaths, normalizeStartPose } from "../../utils/normalize";
import { DEFAULT_SETTINGS } from "../../config";
import {
  fallbackValues,
  hiveHistory,
  type TimingValues,
} from "../timing/model";
import {
  previewTogether,
  volleysOf,
  type FieldEntry,
} from "../timing/together";
import { previewPose } from "../auto/previewPose";
import { nectarAt, nectarTracks, type NectarRobot } from "./nectar";
import rText from "./fixtures/r-right-under-hive.pp?raw";
import lText from "./fixtures/l-right-under-hive.pp?raw";

function entry(text: string): FieldEntry {
  const d = JSON.parse(text);
  return {
    auto: normalizeAuto(d.auto).auto!,
    startPoint: normalizeStartPose(d.startPoint),
    lines: normalizePaths(d.lines),
    settings: { ...DEFAULT_SETTINGS, ...(d.robot ?? {}) },
    scenario: {},
  };
}

/** The team's facts (biobuzz TeamCode/autos/timing.json, 28 Nov 2026). */
const TEAM: TimingValues = {
  ...fallbackValues(),
  driveSpeed: 1.0,
  spinUpS: 1.1,
  volleyS: 2.5,
  cellCheckS: 0.75,
  intakeFullS: 1.9,
  tipStartS: 2.6,
  tipSwingS: 1.6,
  tipLoad: 8,
  startLoad: 5,
  volleyLoad: 4,
  pickFlowerS: 3.6,
  gardenGatherS: 2.5,
  partnerTipLagS: 5.5,
};

function nectarOf(values: TimingValues) {
  const pair = [entry(rText), entry(lText)];
  const { previews } = previewTogether(pair, values);
  const robots: NectarRobot[] = previews.map((preview, i) => ({
    preview,
    poseAt: (t) =>
      previewPose(
        preview,
        Math.min(t, preview.endTime),
        pair[i],
        pair[i].settings,
      ),
    frame: pair[i].settings,
  }));
  const { tips } = hiveHistory(volleysOf(previews), values);
  return nectarTracks(tips, robots);
}

const L = 1;

describe("RightUnderHive's NECTARs", () => {
  // A TIP 1 0.4 s slower than the team's (last ball to CELL read up 4.6 s, inside the films' 6.7 s):
  // with the team's own, L's turns at the simulator's rate (4 Dec 2026) now catch NECTAR 1.
  it("with a slow TIP 1, too late for L's hold: NECTAR 1 is still rolled to L, and NECTAR 2 is the one L catches at RIGHT", () => {
    const [n1, n2] = nectarOf({ ...TEAM, tipStartS: 3.0 });
    // NECTAR 1: L turned to the zone at NECTAR_LEFT_CATCH; rolled there, not caught.
    expect(n1.call?.robot).toBe(L);
    expect(n1.roll).toMatchObject({ robot: L, caught: false });
    expect(n1.roll!.to.y).toBeGreaterThan(100);
    expect(n1.roll!.t1).toBeLessThan(11);
    expect(nectarAt(n1, n1.roll!.t1 + 1)!.state).toBe("stopped");
    // NECTAR 2: caught at NECTAR_RIGHT_CATCH and fired at RIGHT.
    expect(n2.call?.robot).toBe(L);
    expect(n2.roll).toMatchObject({ robot: L, caught: true });
    expect(n2.roll!.to.y).toBeLessThan(40);
    expect(n2.flight).toBeDefined();
  });

  it("with an early TIP 1 L holds for NECTAR 1 and fires it at LEFT, then NECTAR 2 at RIGHT", () => {
    const [n1, n2] = nectarOf(fallbackValues());
    expect(n1.roll).toMatchObject({ robot: L, caught: true });
    expect(n1.roll!.to.y).toBeGreaterThan(100);
    expect(n1.flight).toBeDefined();
    expect(n2.roll).toMatchObject({ robot: L, caught: true });
    expect(n2.roll!.to.y).toBeLessThan(40);
    expect(n2.flight).toBeDefined();
  });
});
