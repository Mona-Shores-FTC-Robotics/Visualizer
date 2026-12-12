// Auto Match Planning's INIT menu for our Autos (src/match/knobs.ts): the rows the drive team has on
// the Driver Station (biobuzz InitOptions), each one changing what the page's preview runs; and a
// stand-in's launch and leave times.
import { describe, expect, it } from "vitest";
import {
  experimentAutos,
  ourAutos,
  ourValues,
  standIns,
} from "../src/match/autos";
import {
  ENDGAME_OPTION,
  LEAVE_KEY,
  initKnobsOf,
  knobsOf,
  leaveOf,
  menuChoicesOf,
  parkOf,
  withKnobs,
} from "../src/match/knobs";
import { runBeside } from "../src/partner/beside";

const ours = ourAutos();
const every = standIns(undefined, []);
const values = ourValues();
const auto = (file: string) => ours.find((a) => a.file === file)!;
const stand = (file: string) => every.find((a) => a.file === file)!;
const L = auto("l-no-cross.pp");
const R = auto("r-no-cross.pp");
const drives = (ids: string[]) => ids.join(" ");

describe("our Autos' INIT menu", () => {
  it("is the Driver Station's rows: the wait, the route choice, and Endgame on the NoCross pair", () => {
    expect(initKnobsOf(L.robot)).toMatchObject([
      { s: 9, matchClock: true, label: "Gives up waiting for TIP 1" },
    ]);
    expect(initKnobsOf(R.robot)).toMatchObject([{ s: 20 }]);
    expect(menuChoicesOf(L.robot)).toMatchObject([
      {
        option: "if no TIP 1",
        legs: ["CROSS AND FIX IT", "WAIT FOR PARTNER FIX"],
      },
    ]);
    expect(menuChoicesOf(R.robot)).toMatchObject([
      { option: "if no TIP 2", legs: ["WAIT FOR PARTNER", "CROSS AND FIX IT"] },
    ]);
    expect(ours.filter((a) => a.endgameRow).map((a) => a.file)).toEqual([
      "l-no-cross.pp",
      "r-no-cross.pp",
      "r-no-cross-plus.pp",
    ]);
    // R-Solo's drawn NECTAR choice is no row: both robots always do NECTAR.
    expect(menuChoicesOf(auto("r-solo.pp").robot)).toEqual([]);
    expect(initKnobsOf(auto("r-solo.pp").robot)).toEqual([]);
  });

  it("the left robot's route choice is driven when TIP 1 misses", () => {
    const run = (choices: Record<string, boolean>) =>
      runBeside(
        L.robot,
        R.robot,
        { choices, tips: { 1: false } },
        values,
        false,
      ).previews[0].drives.map((d) => d.pathId);
    const [choice] = menuChoicesOf(L.robot);
    expect(drives(run({ [choice.condition]: false }))).not.toBe(
      drives(run({})),
    );
  });

  it("the right robot's route choice is driven when TIP 2 misses", () => {
    const run = (partnerChoices: Record<string, boolean>) =>
      runBeside(
        L.robot,
        R.robot,
        { choices: {}, partnerChoices, tips: { 2: false } },
        values,
        false,
      ).previews[1].drives.map((d) => d.pathId);
    const [choice] = menuChoicesOf(R.robot);
    expect(drives(run({ [choice.condition]: false }))).not.toBe(
      drives(run({})),
    );
  });

  it("the wait's second moves when the robot gives up on a TIP that misses", () => {
    const [knob] = initKnobsOf(L.robot);
    const gaveUp = (s: number) => {
      const robot = withKnobs(L.robot, {
        [knob.cardId]: { s, timer: false },
      });
      const run = runBeside(
        robot,
        R.robot,
        { choices: {}, tips: { 1: false } },
        values,
        false,
      ).previews[0];
      return run.waits.find((w) => w.cardId === knob.cardId)!.t1;
    };
    expect(gaveUp(9)).toBeCloseTo(9, 1);
    expect(gaveUp(12)).toBeCloseTo(12, 1);
  });

  it("Endgame PARK FIRST reaches the preview of either robot", () => {
    const run = (look: object) =>
      runBeside(
        L.robot,
        R.robot,
        { choices: {}, tips: {}, ...look },
        values,
        false,
      );
    const tips = run({});
    const lPark = run({ choices: { [ENDGAME_OPTION]: false } });
    const rPark = run({ partnerChoices: { [ENDGAME_OPTION]: false } });
    // PARK FIRST never parks later than TIPS FIRST, and it parks.
    for (const [i, r] of [
      [0, lPark],
      [1, rPark],
    ] as const) {
      expect(r.ends[i].parkedAt).not.toBeNull();
      if (tips.ends[i].parkedAt !== null)
        expect(r.ends[i].parkedAt!).toBeLessThanOrEqual(
          tips.ends[i].parkedAt! + 1e-6,
        );
    }
  });
});

describe("the two R-NoCrossPlus, one per robot", () => {
  it("are both listed, named by robot, each with its INIT menu and the Endgame row", () => {
    const m20245 = auto("r-no-cross-plus.pp");
    const m19429 = experimentAutos().find((a) =>
      a.file.endsWith("/r-no-cross-plus-19429.pp"),
    )!;
    expect(m20245.name).toBe("R-NoCrossPlus (20245, super pick)");
    expect(m19429.name).toBe("R-NoCrossPlus (19429) (exp)");
    expect(m19429.experiment).toBe("StatesDay2");
    for (const a of [m20245, m19429]) {
      expect(a.side).toBe("R");
      expect(a.endgameRow).toBe(true);
      expect(initKnobsOf(a.robot)).toHaveLength(1);
      expect(menuChoicesOf(a.robot)).toHaveLength(1);
      expect(
        runBeside(L.robot, a.robot, { choices: {}, tips: {} }, values, false)
          .previews,
      ).toHaveLength(2);
    }
  });
});

describe("a stand-in's launch and leave times", () => {
  const launchPark = stand("partners/partner-l-launch-park.pp").robot;

  it("Launch, park can be held on its spot until a set time, then parks", () => {
    const leave = leaveOf(launchPark)!;
    expect(leave).toBeTruthy();
    const parkStart = (robot: typeof launchPark) =>
      runBeside(
        robot,
        R.robot,
        { choices: {}, tips: {} },
        values,
        false,
      ).previews[0].drives.find((d) => d.cardId === leave.parkCardId)!.t0;
    const drawn = parkStart(launchPark);
    expect(drawn).toBeLessThan(18);
    const held = withKnobs(launchPark, {
      [LEAVE_KEY]: { s: 20, timer: false },
    });
    expect(parkStart(held)).toBeCloseTo(20, 1);
    // Set earlier than its launch ends, it leaves when the launch is over.
    const early = withKnobs(launchPark, {
      [LEAVE_KEY]: { s: 1, timer: false },
    });
    expect(parkStart(early)).toBeCloseTo(drawn, 1);
  });

  it("its launch starts at a set time on the match clock", () => {
    const knob = knobsOf(launchPark).find((k) => k.watchesCell)!;
    const launchAt = (s: number) =>
      runBeside(
        withKnobs(launchPark, { [knob.cardId]: { s, timer: true } }),
        R.robot,
        { choices: {}, tips: {} },
        values,
        false,
      ).previews[0].actions.find((a) => a.command === "LaunchAll")!.t0;
    expect(launchAt(6)).toBeCloseTo(6, 1);
    expect(launchAt(11)).toBeCloseTo(11, 1);
  });

  it("only a stand-in that parks straight from a launch has the leave time", () => {
    // Its own drawing waits before its park: that wait is its knob.
    expect(
      leaveOf(stand("partners/partner-l-launch-park-normal.pp").robot),
    ).toBeNull();
    expect(leaveOf(stand("partners/partner-still.pp").robot)).toBeNull();
    expect(
      leaveOf(stand("partners/partner-r-launch-park.pp").robot),
    ).toBeTruthy();
  });

  it("a stand-in's own choice picks which park is slid", () => {
    const robot = stand("partners/partner-l-launch-park-normal.pp").robot;
    const [choice] = menuChoicesOf(robot);
    expect(choice.legs).toEqual(["LEFT", "RIGHT"]);
    const left = parkOf(robot)!;
    const right = parkOf(robot, { [choice.condition]: false })!;
    expect(left.lineId).not.toBe(right.lineId);
    expect(left.y).toBeGreaterThan(right.y);
  });
});
