import { describe, expect, test } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  NECTAR_OFF_SUFFIX,
  loadNectarTrace,
  nectarIndexEntry,
  nectarTraceFile,
  type AutoIndexEntry,
  type AutoTrace,
} from "../../src/drill/fullMatch";
import { toPedro } from "../../src/drill/launchSpot";
import { DrillSession } from "../../src/drill/session";
import { autoFellBack, intakeWords, rowFromRun } from "../../src/drill/stats";
import { CONTROLS, rapier } from "./helpers";

// The NECTAR switch, as the INIT menu's NECTAR row (biobuzz AutoOption.NECTAR, 36c461f70): OFF (the
// default) plays each Auto's NECTAR OFF run and the TeleOp rejects every NECTAR; ON plays it as drawn.

const dir = resolve(import.meta.dirname, "../../public/drill/autos");
const read = <T>(file: string) =>
  JSON.parse(readFileSync(resolve(dir, file), "utf8")) as T;
const index = read<{ autos: AutoIndexEntry[] }>("index.json").autos;
const entry = (auto: string) => index.find((a) => a.auto === auto)!;
const trace = (file: string) => read<AutoTrace>(`${file}.json`);

/** Where R-Solo receives the human player's NECTAR (NECTAR_LEFT_CATCH), and where it is rolled from. */
const CATCH = [40.2, 120.8, 215];
const RELEASE = [8, 98.3];

describe("the NECTAR OFF traces (scripts/drill-auto-traces.py)", () => {
  test("the six Autos with the NECTAR row, as biobuzz master has them", () => {
    expect(
      index
        .filter((a) => a.nectarRow)
        .map((a) => a.auto)
        .sort(),
    ).toEqual([
      "l-clockwise",
      "l-no-cross",
      "l-right-under-hive",
      "r-clockwise",
      "r-left-under-hive",
      "r-solo",
    ]);
  });

  test.each(index.map((a) => a.auto))(
    "%s: an OFF trace from the NECTAR OFF entry, beside the ON one",
    (auto) => {
      const a = entry(auto);
      // Every pair has a half with the row, so every Auto takes NECTAR (its own or its partner's).
      expect(a.nectarRow || a.partnerNectarRow).toBe(true);
      expect(a.nectar).toBe("ON");
      expect(a.nectarOff?.file).toBe(auto + NECTAR_OFF_SUFFIX);
      expect(existsSync(resolve(dir, `${a.nectarOff!.file}.json`))).toBe(true);
      const on = trace(auto),
        off = trace(a.nectarOff!.file);
      expect(on.nectar).toBe("ON");
      expect(on.entry).not.toMatch(/^NECTAR OFF/);
      expect(off.nectar).toBe("OFF");
      expect(off.entry).toMatch(/^NECTAR OFF \(POLLEN only/);
      expect(off.entry).toBe(a.nectarOff!.entry);
      expect(off.autoTips).toBe(a.nectarOff!.autoTips);
      // The same choice rules: master's .pp, the pair partner where there is one.
      expect(off.master?.fresh).toBe(on.master?.fresh);
      if (auto !== "r-solo") expect(off.partnerAuto).toBe(on.partnerAuto);
    },
  );

  test("R-Solo OFF: no NECTAR rolled, none caught at NECTAR_LEFT_CATCH; ON has both", () => {
    const rolled = (t: AutoTrace) =>
      t.pieceFrames!.nectarRed.some((f) => {
        for (let k = 0; k + 2 < f.length; k += 3) {
          const x = f[k] / 2.54 + 72,
            y = 72 - f[k + 2] / 2.54;
          if (Math.hypot(x - RELEASE[0], y - RELEASE[1]) < 6) return true;
        }
        return false;
      });
    const caught = (t: AutoTrace) =>
      t.frames.some(
        (f) =>
          f[10] > 0 &&
          Math.hypot(f[1] - CATCH[0], f[2] - CATCH[1]) < 2 &&
          Math.abs(f[3] - CATCH[2]) < 5,
      );
    const on = trace("r-solo"),
      off = trace("r-solo" + NECTAR_OFF_SUFFIX);
    expect(rolled(on)).toBe(true);
    expect(caught(on)).toBe(true);
    expect(rolled(off)).toBe(false);
    expect(caught(off)).toBe(false);
  });
});

describe("which trace the switch picks (fullMatch.nectarTraceFile)", () => {
  const solo = entry("r-solo");

  test("ON: the Auto's own; OFF: its NECTAR OFF trace", () => {
    expect(nectarTraceFile("r-solo", "ON", solo)).toEqual({
      file: "r-solo",
      missing: false,
    });
    expect(nectarTraceFile("r-solo", "OFF", solo)).toEqual({
      file: "r-solo--nectar-off",
      missing: false,
    });
    const shown = nectarIndexEntry(solo, "OFF");
    expect(shown.entry).toBe(solo.nectarOff!.entry);
    expect(shown.auto).toBe("r-solo");
    expect(nectarIndexEntry(solo, "ON")).toBe(solo);
  });

  test("OFF with no OFF run: the ON trace, said to be missing; an Auto with no row: one trace", () => {
    expect(
      nectarTraceFile("r-solo", "OFF", { ...solo, nectarOff: null }),
    ).toEqual({ file: "r-solo", missing: true });
    expect(
      nectarTraceFile("x-plain", "OFF", {
        ...solo,
        auto: "x-plain",
        nectarRow: false,
        partnerNectarRow: null,
        nectarOff: undefined,
      }),
    ).toEqual({ file: "x-plain", missing: false });
  });

  test("an OFF file that does not load falls back to the ON one", async () => {
    const asked: string[] = [];
    const fetcher = (async (url: string) => {
      asked.push(url);
      if (url.includes(NECTAR_OFF_SUFFIX))
        return new Response("", { status: 404 });
      return new Response(JSON.stringify(trace("r-solo")));
    }) as unknown as typeof fetch;
    const got = await loadNectarTrace("r-solo", "OFF", undefined, fetcher);
    expect(asked).toEqual([
      "autos/r-solo--nectar-off.json",
      "autos/r-solo.json",
    ]);
    expect(got.missing).toBe(true);
    expect(got.trace.nectar).toBe("ON");
  });
});

describe("Full Match with NECTAR OFF", () => {
  test("R-Solo plays the OFF run (leaving NECTAR_LEFT_CATCH by 22 s), TeleOp POLLEN only, and the row says so", async () => {
    const off = trace("r-solo" + NECTAR_OFF_SUFFIX),
      on = trace("r-solo");
    const s = new DrillSession(await rapier(), CONTROLS, 20245, "two", 1);
    s.nectar = "OFF";
    s.playAuto(off);
    s.start();
    s.advance(22);
    const p = s.sim.robot.translation();
    const at = toPedro(p.x, p.z, s.sim.heading);
    const f = off.frames[220];
    expect(at[0]).toBeCloseTo(f[1], 1);
    expect(at[1]).toBeCloseTo(f[2], 1);
    // The ON run is still holding for the roll there.
    expect(
      Math.hypot(on.frames[220][1] - CATCH[0], on.frames[220][2] - CATCH[1]),
    ).toBeLessThan(1);
    expect(Math.hypot(f[1] - CATCH[0], f[2] - CATCH[1])).toBeGreaterThan(5);
    expect(s.teleop.rejectAllNectar).toBe(true);
    const r = s.result();
    expect(r.nectar).toBe("OFF");
    expect(r.auto?.nectar).toBe("OFF");
    const row = rowFromRun(r, { driver: "", operator: "" }, "lap");
    expect(row.intake).toBe("POLLEN only");
    expect(row.match).toBe("full match: r-solo");
  }, 60000);

  test("the intake column keeps the sheet's words; a fallen-back AUTO is said in the match column", () => {
    expect(intakeWords({ nectar: "ON" })).toBe("colour gate");
    expect(intakeWords({ nectar: "OFF" })).toBe("POLLEN only");
    expect(intakeWords({ pollenOnly: true })).toBe("POLLEN only");
    expect(intakeWords({})).toBe("colour gate");
    const r = {
      nectar: "OFF" as const,
      pollenOnly: true,
      auto: {
        name: "r-solo",
        tips: 2,
        design: null,
        seed: 5,
        nectar: "ON" as const,
      },
    };
    expect(autoFellBack(r)).toBe(true);
    expect(autoFellBack({ ...r, auto: { ...r.auto, nectar: "OFF" } })).toBe(
      false,
    );
    expect(autoFellBack({ ...r, auto: { ...r.auto, nectar: null } })).toBe(
      false,
    );
  });
});
