// Fork: the preview times biobuzz's NectarIn from the human player's roll (model.ts previewTiming),
// so a NECTAR rolled during the robot's volley is already in when the volley ends (mentor, 3 Dec 2026).
import { describe, expect, it } from "vitest";
import { fallbackValues, previewTiming } from "./model";
import {
  NECTAR_RELEASE,
  NECTAR_ROLL_AFTER_CALL_S,
  NECTAR_ROLL_SPEED,
} from "../match/nectarField";

const values = { ...fallbackValues(), spinUpS: 1.1 };
/** NECTAR_LEFT_CATCH, where the robot stands facing the LOADING ZONE. */
const at = { x: 40.2, y: 120.8 };
const rollS =
  Math.hypot(at.x - NECTAR_RELEASE.x, at.y - NECTAR_RELEASE.y) /
  NECTAR_ROLL_SPEED;

describe("NectarIn in the preview", () => {
  it("a NECTAR rolled during the volley is in when the volley ends", () => {
    const timing = previewTiming(values, [{ start: 6.2, settled: 7.8 }]);
    timing.commandRan?.("CallNectar", 7.8, 7.9);
    timing.commandRan?.("LaunchAllAimed", 8.6, 11.1);
    const arrives = 7.9 + NECTAR_ROLL_AFTER_CALL_S + rollS;
    expect(arrives).toBeLessThan(11.1);
    expect(timing.trueAt("NectarIn", 11.1, at)).toBe(11.1);
  });

  it("one that arrives after the volley comes in when it reaches the robot, not when a hold's time runs out", () => {
    const timing = previewTiming(values, [{ start: 6.2, settled: 7.8 }]);
    timing.commandRan?.("CallNectar", 12.2, 12.3);
    timing.commandRan?.("LaunchAllAimed", 13.0, 14.0);
    expect(timing.trueAt("NectarIn", 14.0, at)).toBeCloseTo(
      12.3 + NECTAR_ROLL_AFTER_CALL_S + rollS,
      6,
    );
  });

  it("is never in before the NECTAR is entered (its TIP settled), nor before the volley starts to empty the lane", () => {
    const late = previewTiming(values, [{ start: 9, settled: 10.6 }]);
    late.commandRan?.("CallNectar", 7.8, 7.9);
    expect(late.trueAt("NectarIn", 8, at)).toBeCloseTo(10.6 + rollS, 6);
    const full = previewTiming(values, [{ start: 6.2, settled: 7.8 }]);
    full.commandRan?.("CallNectar", 7.8, 7.9);
    // The launcher only starts at 9.5: its feed begins 9.5 + spin-up, after the NECTAR got there.
    full.commandRan?.("LaunchAllAimed", 9.5, 12.0);
    expect(full.trueAt("NectarIn", 12.0, at)).toBe(12.0);
    expect(full.trueAt("NectarIn", 9.0, at)).toBeCloseTo(9.5 + 1.1, 6);
  });

  it("fired, it is out of the lane; the next call is for the next TIP's NECTAR", () => {
    const timing = previewTiming(values, [
      { start: 6.2, settled: 7.8 },
      { start: 17.7, settled: 19.3 },
    ]);
    timing.commandRan?.("CallNectar", 7.8, 7.9);
    timing.commandRan?.("LaunchAllAimed", 8.6, 11.1);
    timing.becameTrue?.("NectarIn", 11.1);
    expect(timing.trueAt("NectarIn", 11.5, at)).toBe(11.5);
    timing.commandRan?.("LaunchOneAimed", 11.1, 12.3);
    timing.commandRan?.("CallNectar", 20.5, 20.6);
    expect(timing.trueAt("NectarIn", 23.5, at)).toBe(23.5);
    timing.commandRan?.("LaunchAllAimed", 21.0, 23.5);
    expect(timing.trueAt("NectarIn", 21.0, at)).toBeCloseTo(
      Math.max(20.6 + NECTAR_ROLL_AFTER_CALL_S + rollS, 21.0),
      6,
    );
    // No third TIP: no NECTAR for a third call.
    timing.becameTrue?.("NectarIn", 23.5);
    timing.commandRan?.("LaunchOneAimed", 24.7, 25.9);
    timing.commandRan?.("CallNectar", 26, 26.1);
    expect(timing.trueAt("NectarIn", 27, at)).toBe(Infinity);
  });

  it("a volley right before CallNectar calls it at its first ball (biobuzz #1003)", () => {
    const timing = previewTiming(values, [{ start: 6.2, settled: 7.8 }]);
    timing.commandRan?.("LaunchAllAimed", 10.0, 13.0);
    timing.commandRan?.("CallNectar", 13.0, 13.1);
    // Spun from rest at 10.0: the feed (first ball) at 11.1, the roll a second later.
    expect(timing.trueAt("NectarIn", 13.1, at)).toBeCloseTo(
      Math.max(13.1, 11.1 + NECTAR_ROLL_AFTER_CALL_S + rollS),
      6,
    );
  });

  it("a card between the volley and CallNectar leaves the call where it is", () => {
    const timing = previewTiming(values, [{ start: 6.2, settled: 7.8 }]);
    timing.commandRan?.("LaunchAllAimed", 10.0, 13.0);
    timing.commandRan?.("CallNectar", 13.5, 13.6);
    expect(timing.trueAt("NectarIn", 13.6, at)).toBeCloseTo(
      13.6 + NECTAR_ROLL_AFTER_CALL_S + rollS,
      6,
    );
  });
});
