// The human player's NECTAR in the preview: where it is at each moment (nectar.ts).
import { describe, expect, it } from "vitest";
import {
  intakeMouth,
  LOADING_ZONE,
  NECTAR_FLIGHT_S,
  NECTAR_HELD_IN,
  NECTAR_RELEASE,
  NECTAR_ROLL_AFTER_CALL_S,
  NECTAR_ROLL_SPEED,
  NECTAR_SHORT,
  nectarAt,
  nectarRelease,
  nectarsAt,
  nectarTracks,
  type NectarRobot,
} from "./nectar";
import { RED_CELLS } from "./hiveView";

type Pose = { x: number; y: number; heading: number };
const FRAME = { rLength: 18, rWidth: 18, rForward: 0 };
/** At LEFT's end of the field, well clear of the zone, facing the wall the NECTAR comes from. */
const CATCH_SPOT: Pose = { x: 40, y: 120, heading: 180 };

/** A robot with one catch wait from `t0` to `t1`, and a LaunchOneAimed step if `shot` says when. */
function robot(
  opts: {
    pose?: Pose | ((t: number) => Pose);
    wait?: { t0: number; t1: number; caught: boolean };
    shot?: { t0: number; t1: number; unfired?: true };
    /** When CallNectar steps run. */
    calls?: number[];
  } = {},
): NectarRobot {
  const pose = opts.pose ?? CATCH_SPOT;
  const { wait, shot } = opts;
  return {
    frame: FRAME,
    poseAt: typeof pose === "function" ? pose : () => pose,
    preview: {
      launches: wait
        ? [
            {
              cardId: "catch",
              command: "CatchNectar",
              t0: wait.t0,
              t1: wait.t1,
            },
          ]
        : [],
      waits: wait
        ? [
            {
              cardId: "catch",
              label: "Hold for the NECTAR",
              t0: wait.t0,
              t1: wait.t1,
              limitAt: wait.t0 + 2.5,
              ended: wait.caught ? "trigger" : "time",
              condition: wait.caught ? "NectarIn" : null,
              branched: false,
            },
          ]
        : [],
      actions: [
        ...(opts.calls ?? []).map((t, i) => ({
          cardId: `call-${i}`,
          command: "CallNectar",
          t0: t - 0.1,
          t1: t,
        })),
        ...(shot
          ? [{ cardId: "shot", command: "LaunchOneAimed", ...shot }]
          : []),
      ],
    },
  };
}

const TIP = [{ settled: 6 }];

describe("the human player's NECTAR", () => {
  it("is let go at our human player's release mark, at the zone's HIVE end, as biobuzz's sim rolls it", () => {
    expect(NECTAR_RELEASE).toEqual({ x: 8, y: 98.3 });
    for (let i = 0; i < 5; i++) {
      const at = nectarRelease(i);
      expect(at.y).toBeGreaterThan(LOADING_ZONE.y);
      expect(at.y).toBeLessThan(LOADING_ZONE.y + LOADING_ZONE.h);
    }
    // Successive ones do not sit on each other.
    expect(nectarRelease(1).y).not.toBe(nectarRelease(0).y);
    expect(nectarRelease(2).y).not.toBe(nectarRelease(1).y);
  });

  it("appears when its TIP settles, and stays if nobody catches it", () => {
    const tracks = nectarTracks(TIP, [robot()]);
    expect(nectarsAt(tracks, 5.9)).toEqual([]);
    expect(nectarsAt(tracks, 6)).toEqual([
      { ...NECTAR_RELEASE, tip: 0, state: "zone" },
    ]);
    expect(nectarsAt(tracks, 30)).toEqual([
      { ...NECTAR_RELEASE, tip: 0, state: "zone" },
    ]);
  });

  it("one per TIP", () => {
    const tracks = nectarTracks([{ settled: 6 }, { settled: 14 }], [robot()]);
    expect(nectarsAt(tracks, 10).length).toBe(1);
    expect(nectarsAt(tracks, 15).length).toBe(2);
  });

  it("rolls straight to the intake mouth and arrives as the wait ends on NectarIn", () => {
    const r = robot({ wait: { t0: 8, t1: 8.6, caught: true } });
    const [track] = nectarTracks(TIP, [r]);
    const mouth = intakeMouth(r, 8.6);
    // The front of the frame, facing the wall: 9 in toward it from the centre.
    expect(mouth.x).toBeCloseTo(31);
    expect(mouth.y).toBeCloseTo(120);
    const { x: rx, y: ry } = NECTAR_RELEASE;
    const rollS = Math.hypot(mouth.x - rx, mouth.y - ry) / NECTAR_ROLL_SPEED;
    expect(track.roll).toMatchObject({ t1: 8.6, caught: true, robot: 0 });
    expect(track.roll!.t0).toBeCloseTo(8.6 - rollS);
    // In the zone until the roll starts, then on the line, in step with the clock.
    expect(nectarAt(track, 8.6 - rollS - 0.01)).toMatchObject({
      ...NECTAR_RELEASE,
      state: "zone",
    });
    const mid = nectarAt(track, 8.6 - rollS / 2)!;
    expect(mid.state).toBe("rolling");
    expect(mid.x).toBeCloseTo((rx + mouth.x) / 2);
    expect(mid.y).toBeCloseTo((ry + mouth.y) / 2);
    const justBefore = nectarAt(track, 8.6 - 1e-4)!;
    expect(justBefore.state).toBe("rolling");
    expect(justBefore.x).toBeCloseTo(mouth.x, 1);
    expect(justBefore.y).toBeCloseTo(mouth.y, 1);
  });

  it("never rolls before it appears: a late TIP shortens the roll, not the wait", () => {
    const r = robot({ wait: { t0: 6, t1: 6.2, caught: true } });
    const [track] = nectarTracks(TIP, [r]);
    expect(track.roll!.t0).toBe(6);
    expect(track.roll!.t1).toBe(6.2);
    expect(nectarAt(track, 5.99)).toBeNull();
    expect(nectarAt(track, 6.1)!.state).toBe("rolling");
  });

  it("rides in the robot once caught, then flies from the turret to the CELL at the robot's end and lands as the launch ends", () => {
    // The robot drives on after the catch; the NECTAR goes with it.
    const pose = (t: number): Pose =>
      t <= 9
        ? CATCH_SPOT
        : { x: 40 + 10 * Math.min(1, t - 9), y: 120, heading: 180 };
    const r = robot({
      pose,
      wait: { t0: 8, t1: 8.6, caught: true },
      shot: { t0: 11, t1: 12.2 },
    });
    const [track] = nectarTracks(TIP, [r]);
    expect(nectarAt(track, 8.6)).toMatchObject({
      state: "held",
      x: 31 + NECTAR_HELD_IN,
      y: 120,
    });
    expect(nectarAt(track, 10.5)).toMatchObject({
      state: "held",
      x: 41 + NECTAR_HELD_IN,
    });
    // Held through the launch's spin-up, then the flight over its last NECTAR_FLIGHT_S.
    expect(nectarAt(track, 11.2)!.state).toBe("held");
    const cell = RED_CELLS.left;
    const target = { x: cell.x + cell.w / 2, y: cell.y + cell.h / 2 };
    expect(track.flight).toMatchObject({
      t0: 12.2 - NECTAR_FLIGHT_S,
      t1: 12.2,
      to: target,
    });
    const flying = nectarAt(track, 12.2 - NECTAR_FLIGHT_S / 2)!;
    expect(flying.state).toBe("flying");
    // It leaves from the turret (behind and right of centre: facing 180°, that is +x and +y).
    const turret = { x: 50 + 3.33, y: 120 + 2.68 };
    expect(track.flight!.from.x).toBeCloseTo(turret.x);
    expect(track.flight!.from.y).toBeCloseTo(turret.y);
    expect(flying.x).toBeCloseTo((turret.x + target.x) / 2);
    expect(flying.y).toBeCloseTo((turret.y + target.y) / 2);
    // Landed: it is the CELL's now (the preview's HIVE counts it from here).
    expect(nectarAt(track, 12.2)).toBeNull();
  });

  it("fires at RIGHT from RIGHT's end", () => {
    const spot: Pose = { x: 40, y: 20, heading: 180 };
    const r = robot({
      pose: spot,
      wait: { t0: 8, t1: 9, caught: true },
      shot: { t0: 9, t1: 10 },
    });
    const [track] = nectarTracks(TIP, [r]);
    const cell = RED_CELLS.right;
    expect(track.flight!.to).toEqual({
      x: cell.x + cell.w / 2,
      y: cell.y + cell.h / 2,
    });
  });

  it("stays in the robot when no LaunchOneAimed fires it", () => {
    for (const shot of [
      undefined,
      { t0: 11, t1: 11.2, unfired: true as const },
    ]) {
      const r = robot({ wait: { t0: 8, t1: 8.6, caught: true }, shot });
      const [track] = nectarTracks(TIP, [r]);
      expect(track.flight).toBeUndefined();
      expect(nectarAt(track, 29)!.state).toBe("held");
    }
  });

  it("with NectarIn ✗ it rolls toward the robot, stops short and stays there", () => {
    const r = robot({
      wait: { t0: 8, t1: 10.5, caught: false },
      shot: { t0: 11, t1: 12.2 },
    });
    const [track] = nectarTracks(TIP, [r]);
    const mouth = intakeMouth(r, 10.5);
    const { x: rx, y: ry } = NECTAR_RELEASE;
    const stop = {
      x: rx + (mouth.x - rx) * NECTAR_SHORT,
      y: ry + (mouth.y - ry) * NECTAR_SHORT,
    };
    expect(track.roll).toMatchObject({ t0: 8, caught: false });
    expect(nectarAt(track, 7.9)!.state).toBe("zone");
    expect(nectarAt(track, 8.1)!.state).toBe("rolling");
    for (const t of [10.5, 12, 30]) {
      const at = nectarAt(track, t)!;
      expect(at.state).toBe("stopped");
      expect(at.x).toBeCloseTo(stop.x);
      expect(at.y).toBeCloseTo(stop.y);
    }
    // Nothing was caught, so nothing flies.
    expect(track.flight).toBeUndefined();
  });

  it("is caught by a hold that runs its time asking something else, when it reaches the robot first", () => {
    // L-NoCross's NECTAR 2 hold (4 Dec 2026): NECTAR 1 kept, so it waits on CellLastSeenUp to 28.3 s
    // with the intake on, and the NECTAR rolled to it comes in.
    const r = robot({ wait: { t0: 8, t1: 12, caught: false } });
    r.preview.waits[0].asks = ["CellLastSeenUp"];
    const [track] = nectarTracks(TIP, [r]);
    expect(track.roll).toMatchObject({ caught: true });
    expect(track.roll!.t1).toBeLessThan(12);
    expect(nectarAt(track, 12.5)!.state).toBe("held");
  });

  it("is not let go while a robot is on the release mark: it appears once the robot has left", () => {
    // A robot on the mark until 9 s, then gone in a second.
    const inZone = (t: number): Pose => ({
      x: t < 9 ? 14 : 14 + 40 * Math.min(1, t - 9),
      y: NECTAR_RELEASE.y,
      heading: 0,
    });
    const blocker: NectarRobot = { ...robot(), poseAt: inZone };
    const catcher = robot({ wait: { t0: 8, t1: 12, caught: true } });
    const tracks = nectarTracks(TIP, [catcher, blocker]);
    const [track] = tracks;
    // Its centre is 12 in from the mark (x 8) once x passes 20: 0.15 s after 9 s.
    expect(track.appearAt).toBeGreaterThan(9.05);
    expect(track.appearAt).toBeLessThan(9.35);
    expect(nectarsAt(tracks, 9)).toEqual([]);
    expect(nectarAt(track, track.appearAt)!.state).toBe("zone");
    // And the roll does not start before that.
    expect(track.roll!.t0).toBeGreaterThanOrEqual(track.appearAt);
    expect(track.roll!.t1).toBe(12);
  });

  it("never appears for a robot that stays on the release mark, and a catch then has nothing to draw", () => {
    const parked: Pose = { x: 14.5, y: 98.7, heading: 0 };
    const r = robot({ pose: parked, wait: { t0: 8, t1: 8.6, caught: true } });
    expect(nectarTracks(TIP, [r])).toEqual([]);
  });

  it("is let go beside a partner parked at the zone's far end (R-Solo beside Park right away)", () => {
    const partner: NectarRobot = {
      ...robot(),
      poseAt: () => ({ x: 9.8, y: 117.4, heading: 0 }),
    };
    const catcher = robot({ wait: { t0: 8, t1: 8.6, caught: true } });
    const [track] = nectarTracks(TIP, [catcher, partner]);
    expect(track.appearAt).toBe(6);
    expect(track.roll).toMatchObject({ caught: true, robot: 0 });
  });

  it("a catch takes the earliest NECTAR waiting, and a second catch the next", () => {
    const first = robot({ wait: { t0: 8, t1: 8.6, caught: true } });
    const second: NectarRobot = {
      ...robot({ wait: { t0: 16, t1: 16.6, caught: true } }),
      poseAt: () => ({ x: 44, y: 100, heading: 180 }),
    };
    const tracks = nectarTracks(
      [{ settled: 6 }, { settled: 14 }],
      [second, first],
    );
    expect(tracks[0].roll).toMatchObject({ robot: 1, t1: 8.6 });
    expect(tracks[1].roll).toMatchObject({ robot: 0, t1: 16.6 });
  });

  it("a catch takes the NECTAR its robot called for, not one another robot called for", () => {
    // Biobuzz L-RightUnderHive on a late TIP 1: L calls for NECTAR 1 and skips its hold, then
    // calls for NECTAR 2 and catches it. R never calls.
    const at = { x: 40, y: 120, heading: 215 };
    const l = robot({
      pose: at,
      calls: [6.1],
      wait: { t0: 22, t1: 22.6, caught: true },
    });
    l.preview.actions.push({
      cardId: "call-1",
      command: "CallNectar",
      t0: 19,
      t1: 19.1,
    });
    const r = robot({ pose: { x: 60, y: 20, heading: 90 } });
    const [n1, n2] = nectarTracks([{ settled: 6 }, { settled: 19 }], [r, l]);
    expect(n1.call).toEqual({ robot: 1, t: 6.1 });
    expect(n2.call).toEqual({ robot: 1, t: 19.1 });
    // NECTAR 2 is the one caught at 22.6 and NECTAR 1 is not taken in its place.
    expect(n2.roll).toMatchObject({ robot: 1, t1: 22.6, caught: true });
    expect(n1.roll!.caught).toBe(false);
  });

  it("a NECTAR called for and never held for is rolled to the caller all the same, and stops at its intake", () => {
    // The robot turns to face the zone after its call (6 to 7 s), then stands.
    const pose = (t: number): Pose => ({
      x: 40,
      y: 120,
      heading: 300 - 85 * Math.min(1, Math.max(0, t - 6)),
    });
    const caller = robot({ pose, calls: [6] });
    const [track] = nectarTracks([{ settled: 6.5 }], [caller]);
    const mouth = intakeMouth(caller, 7.5);
    expect(track.roll!.caught).toBe(false);
    expect(track.roll!.robot).toBe(0);
    // Aimed once the caller has turned to face the zone, and never before the NECTAR is there.
    expect(track.roll!.t0).toBeGreaterThanOrEqual(7 - 1e-6);
    expect(track.roll!.t0).toBeLessThan(7.2);
    expect(track.roll!.to.x).toBeCloseTo(mouth.x, 6);
    expect(track.roll!.to.y).toBeCloseTo(mouth.y, 6);
    const t1 = track.roll!.t1;
    expect(t1 - track.roll!.t0).toBeCloseTo(
      Math.hypot(mouth.x - track.from.x, mouth.y - track.from.y) /
        NECTAR_ROLL_SPEED,
      6,
    );
    expect(nectarAt(track, (track.roll!.t0 + t1) / 2)!.state).toBe("rolling");
    expect(nectarAt(track, t1 + 5)).toMatchObject({
      state: "stopped",
      x: track.roll!.to.x,
    });
  });

  it("a wait that ended before the NECTAR appeared leaves it in the zone", () => {
    const r = robot({ wait: { t0: 3, t1: 5, caught: false } });
    const [track] = nectarTracks(TIP, [r]);
    expect(track.roll).toBeUndefined();
    expect(nectarAt(track, 20)!.state).toBe("zone");
  });
  it("a NECTAR already in when the volley ends (NectarIn ✓ at once, no hold) is drawn caught during the volley and fired", () => {
    // Biobuzz's Autos ask NectarIn right after the volley (3 Dec 2026): the roll came during it.
    const r = robot({ calls: [7.9], shot: { t0: 11.1, t1: 12.3 } });
    r.preview.waits.push({
      cardId: "in",
      label: "NECTAR 1 already in?",
      t0: 11.1,
      t1: 11.1,
      limitAt: 11.1,
      ended: "trigger",
      condition: "NectarIn",
      branched: true,
    });
    const [track] = nectarTracks([{ settled: 7.8 }], [r]);
    const mouth = intakeMouth(r, 11.1);
    const arrives =
      7.9 +
      NECTAR_ROLL_AFTER_CALL_S +
      Math.hypot(mouth.x - track.from.x, mouth.y - track.from.y) /
        NECTAR_ROLL_SPEED;
    expect(track.roll).toMatchObject({ robot: 0, caught: true });
    expect(track.roll!.t1).toBeCloseTo(arrives, 6);
    expect(track.roll!.t1).toBeLessThan(11.1);
    expect(nectarAt(track, 10.9)!.state).toBe("held");
    expect(track.flight?.t1).toBe(12.3);
  });
});
