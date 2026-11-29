import { describe, expect, test } from "vitest";
import {
  DrillSession,
  SETTLE_MAX_S,
  SETTLE_QUIET_S,
  TELEOP_S,
} from "../../src/drill/session";
import { CONTROLS, rapier } from "./helpers";

describe("after the buzzer (manual §10.5 A)", () => {
  test("the run settles before it ends: robots stopped, the HIVE still assessed", async () => {
    const s = new DrillSession(await rapier(), CONTROLS, 20245, "two", 1);
    s.openingAuto = null;
    s.start();
    s.advance(TELEOP_S + 0.1);
    expect(s.phase).toBe("settling");
    expect(s.over).toBe(true);
    expect(s.finished).toBe(false);
    s.advance(SETTLE_MAX_S);
    expect(s.finished).toBe(true);
    expect(s.phase).toBe("ended");
  }, 60000);

  test("a still HIVE ends the settle after the quiet time, well before the cap", async () => {
    const s = new DrillSession(await rapier(), CONTROLS, 20245, "two", 1);
    s.openingAuto = null;
    s.start();
    s.advance(TELEOP_S + 0.1);
    s.advance(SETTLE_QUIET_S + 0.5);
    expect(s.finished).toBe(true);
  }, 60000);
});
