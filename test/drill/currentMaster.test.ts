// @vitest-environment happy-dom
import { describe, expect, test } from "vitest";
import {
  loadControls,
  validate,
  type ControlsFile,
} from "../../src/drill/controls";
import {
  loadMatchPage,
  matchPageLines,
  type MatchPageFile,
} from "../../src/drill/matchPage";
import { DrillSession } from "../../src/drill/session";
import controlsJson from "../fixtures/biobuzz/master-2026-12-05/controls.json";
import pageJson from "../fixtures/biobuzz/master-2026-12-05/match-page.json";
import { pad, rapier } from "./helpers";

// The drill against biobuzz master as of 5 Dec 2026 (ff8f019): the launcher idles by itself in a
// match, so LAUNCHER_TOGGLE is bench-only and not in the layout; the Match page gained a "range"
// row, lost "ourCell", and its header reads (1/4).

const CONTROLS = controlsJson as unknown as ControlsFile;
const PAGE = pageJson as unknown as MatchPageFile;
const text = (html: string) => html.replace(/<[^>]*>/g, "");

/** A fetch that serves these files by name. */
const serve =
  (files: Record<string, unknown>): typeof fetch =>
  async (url) => {
    const name = Object.keys(files).find((n) => String(url).endsWith(n));
    return name
      ? new Response(JSON.stringify(files[name]))
      : new Response("", { status: 404 });
  };

describe("biobuzz master's current controls and Match page", () => {
  test("the layout has no LAUNCHER_TOGGLE, and the drill takes it", async () => {
    const actions = CONTROLS.layouts.turretAiming.map((b) => b.action);
    expect(actions).not.toContain("LAUNCHER_TOGGLE");
    expect(() => validate(CONTROLS)).not.toThrow();
    const loaded = await loadControls(
      serve({ "cheat-sheets/controls.json": CONTROLS }),
    );
    expect(loaded.file.layouts.turretAiming.length).toBe(actions.length);
  });

  test("the Match page loads with its new rows and header", async () => {
    expect(PAGE.header).toContain("(1/4");
    const ids = PAGE.rows.map((r) => r.id);
    expect(ids).toContain("range");
    expect(ids).not.toContain("ourCell");
    expect(
      await loadMatchPage(serve({ "cheat-sheets/match-page.json": PAGE })),
    ).not.toBeNull();
  });

  test("a match runs: the launcher idles, and the driver's fire spins it up", async () => {
    const s = new DrillSession(await rapier(), CONTROLS, 20245, "two", 1);
    s.openingAuto = null;
    s.start();
    s.advance(0.1);
    // The operator's Cross (the old toggle) does nothing to the launcher now.
    s.advance(0.05, pad(), pad(["CROSS"]));
    s.advance(0.5);
    expect(s.teleop.status().launcher).toBe("IDLE");
    const page = () => {
      const st = s.teleop.status();
      return matchPageLines(PAGE, {
        status: st,
        lane: st.lane,
        laneFull: st.lane >= s.presets[0].laneCapacity,
        intakeRunning: true,
      }).map(text);
    };
    const first = page();
    expect(first[0]).toBe("MATCH  (1/4 · Share (Back) for next page)");
    expect(first.some((l) => l.includes("OUR CELL"))).toBe(false);
    expect(first).toContain("AIM · IDLE · 0 IN");
    // Circle held: the launcher spins up.
    s.advance(0.3, pad(["CIRCLE"]));
    expect(s.teleop.status().launcher).not.toBe("IDLE");
  }, 60000);
});
