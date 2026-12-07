// The Auto Match Planning page's "Tell them" box (src/partner/tellThem.ts): when the partner must be
// gone from each place it stands, and when a partner on a timer may shoot after our TIP.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { fallbackValues } from "../src/lib/timing/model";
import { robotFromText, runBeside, type Look } from "../src/partner/beside";
import { PRESETS, routeRobot, STILL_PRESET } from "../src/partner/route";
import {
  GONE_MARGIN_S,
  tellThem,
  TIP_LAG_WORST_S,
} from "../src/partner/tellThem";

const ours = robotFromText(
  "l-no-cross",
  readFileSync(`${__dirname}/fixtures/partner/l-no-cross.pp`, "utf8"),
);
const solo = robotFromText(
  "r-solo",
  readFileSync(`${__dirname}/fixtures/partner/r-solo.pp`, "utf8"),
);
const values = fallbackValues();
const plain: Look = { choices: {}, tips: {} };

describe("Tell them", () => {
  it("gives one line per place the partner stands, S first", () => {
    const route = PRESETS.find((p) => p.name === "R: shoot, park")!;
    const partner = routeRobot(route, values);
    const result = runBeside(ours, partner, plain, values);
    const tell = tellThem(ours, partner, route, result);
    expect(tell.stops.map((s) => s.label)).toEqual(["S", "1"]);
    expect(tell.stops[0].arrive).toBe(0);
    expect(tell.stops[0].leave).not.toBeNull();
    expect(tell.stops[1].leave).toBeNull();
  });

  it("says when a partner sitting in our way must be gone, a margin before we touch it", () => {
    // Parked on our own start: our robot is there from the first moment.
    const { x, y } = ours.doc.startPoint;
    const route = { ...STILL_PRESET, name: "", start: { x, y, h: 270 } };
    const partner = routeRobot(route, values);
    const result = runBeside(ours, partner, plain, values);
    const [s] = tellThem(ours, partner, route, result).stops;
    expect(s.goneBy).toBe(0);
    expect(s.ok).toBe(false);
  });

  it("says nothing is needed from a partner out of our way", () => {
    const route = {
      ...STILL_PRESET,
      name: "",
      start: { x: 120, y: 70, h: 180 },
    };
    const partner = routeRobot(route, values);
    const result = runBeside(ours, partner, plain, values);
    const [s] = tellThem(ours, partner, route, result).stops;
    expect(s.goneBy).toBeNull();
    expect(s.ok).toBe(true);
  });

  it("puts a timer shot the worst filmed TIP lag after our last ball", () => {
    const route = {
      ...STILL_PRESET,
      name: "",
      start: { x: 120, y: 70, h: 180 },
    };
    const partner = routeRobot(route, values);
    const result = runBeside(solo, partner, plain, values);
    const { tips } = tellThem(solo, partner, route, result);
    expect(tips.length).toBeGreaterThan(0);
    for (const tip of tips) {
      expect(tip.shootFrom).toBeCloseTo(tip.lastBall + TIP_LAG_WORST_S, 6);
      expect(tip.up).toBeGreaterThan(tip.lastBall);
    }
    expect(GONE_MARGIN_S).toBeGreaterThan(0);
  });
});
