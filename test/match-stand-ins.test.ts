// Auto Match Planning's partner stand-ins (biobuzz TeamCode/autos/partners, built in) and the times
// the students set on them to what a partner says (src/match/knobs.ts).
import { describe, expect, it } from "vitest";
import { ourAutos, ourValues, standIns } from "../src/match/autos";
import { knobsOf, parkOf, PARK_KEY, withKnobs } from "../src/match/knobs";
import { poseOf, previewAlone, runBeside } from "../src/partner/beside";
import { volleysOf } from "../src/lib/timing/together";

const stands = standIns();
const values = ourValues();
const plain = { choices: {}, tips: {} };
/** Every stand-in, the page's hidden ones too: their knobs are still tested. */
const every = standIns(undefined, []);
const find = (file: string) => every.find((a) => a.file === file)!;

describe("the stand-ins", () => {
  it("are all built in, each on the side its start is on", () => {
    expect(stands.length).toBeGreaterThanOrEqual(6);
    expect(stands.some((a) => /broken/i.test(a.file))).toBe(false);
    for (const a of stands) {
      expect(a.standIn).toBe(true);
      if (/partner-l-/.test(a.file)) expect(a.side).toBe("L");
      if (/partner-r-/.test(a.file)) expect(a.side).toBe("R");
    }
    expect(find("partners/partner-r-launch-park.pp").name).toBe("Launch, park");
    for (const gone of [
      "park-1",
      "park-2",
      "leave-park",
      "leave-park-hive-end",
      // The same as our L-NoCross, which the list offers (mentor, 10 Dec 2026).
      "l-tip-park",
      // A partner that only parks is one stand-in, "Park, staged POLLEN" (mentor, 10 Dec 2026).
      "corner-park-late",
      "l-stage-park",
      "push-start",
    ])
      expect(stands.some((a) => a.file === `partners/partner-${gone}.pp`)).toBe(
        false,
      );
    // The corner partner is on neither start.
    expect(find("partners/partner-still.pp").corner).toBe(true);
    expect(find("partners/partner-r-launch-park.pp").corner).toBe(false);
  });

  it("each runs beside one of ours from the other start", () => {
    const ours = ourAutos();
    for (const s of stands) {
      const other = ours.find(
        (a) => a.side !== s.side && /no-cross/.test(a.file),
      )!;
      const [l, r] = s.side === "L" ? [s, other] : [other, s];
      expect(
        runBeside(l.robot, r.robot, plain, values, false).previews,
      ).toHaveLength(2);
    }
  });
});

describe("a stand-in's times", () => {
  it("lists each wait with its time, as drawn", () => {
    const knobs = knobsOf(find("partners/partner-corner-park-late.pp").robot);
    expect(knobs).toHaveLength(1);
    expect(knobs[0].s).toBe(25.5);
    expect(knobs[0].watchesCell).toBe(false);
  });

  it("moves the robot when a time is set: parks 10 s sooner", () => {
    const robot = find("partners/partner-corner-park-late.pp").robot;
    const [knob] = knobsOf(robot);
    const end = (r: typeof robot) => previewAlone(r, plain, values).endTime;
    const sooner = withKnobs(robot, {
      [knob.cardId]: { s: 15.5, timer: false },
    });
    expect(end(robot) - end(sooner)).toBeCloseTo(10, 1);
  });

  it("on a timer, shoots at its time whatever the HIVE is doing", () => {
    const robot = find("partners/partner-r-launch-park.pp").robot;
    const knob = knobsOf(robot).find((k) => k.watchesCell)!;
    expect(knob).toBeTruthy();
    const timed = withKnobs(robot, { [knob.cardId]: { s: 7, timer: true } });
    expect(
      knobsOf(timed).find((k) => k.cardId === knob.cardId)!.watchesCell,
    ).toBe(false);
    // The volley lands when its last ball is out, a few seconds after its launch starts at 7 s.
    const [first] = volleysOf([previewAlone(timed, plain, values)]);
    expect(first.t).toBeGreaterThan(7);
    expect(first.t).toBeLessThan(11);
  });

  it("leaves the robot as drawn with nothing set", () => {
    const robot = find("partners/partner-corner-park-late.pp").robot;
    expect(withKnobs(robot, {})).toBe(robot);
  });

  it("slides the park along the wall, the same distance off it", () => {
    const robot = find("partners/partner-r-launch-park.pp").robot;
    const drawn = parkOf(robot)!;
    expect(drawn.y).toBeCloseTo(95.7, 1);
    const moved = withKnobs(robot, { [PARK_KEY]: { s: 120, timer: false } });
    expect(parkOf(moved)).toEqual({ ...drawn, y: 120 });
    const run = previewAlone(moved, plain, values);
    const last = poseOf(moved, run, run.endTime);
    expect(last.x).toBeCloseTo(drawn.x, 0);
    expect(last.y).toBeCloseTo(120, 0);
  });

  it("has no park to slide when the stand-in never parks", () => {
    expect(parkOf(find("partners/partner-r-launch-hive.pp").robot)).toBeNull();
  });
});
