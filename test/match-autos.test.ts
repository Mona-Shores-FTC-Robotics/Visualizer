// Auto Match Planning's base (src/match): our Autos built in from biobuzz master, one per start,
// run together.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { parseTimingFile, simRobotFacts } from "../src/lib/timing/model";
import { ourAutos, ourValues, SOURCE } from "../src/match/autos";
import { runBeside } from "../src/partner/beside";
import { marksOf } from "../src/partner/field";

const autos = ourAutos();
const values = ourValues();
const plain = { choices: {}, tips: {} };

describe("our Autos, built in", () => {
  it("has Autos for both starts, each on its own side by its file name", () => {
    const left = autos.filter((a) => a.side === "L");
    const right = autos.filter((a) => a.side === "R");
    expect(left.length).toBeGreaterThan(0);
    expect(right.length).toBeGreaterThan(0);
    for (const a of left) expect(a.file).toMatch(/^l-.*\.pp$/);
    for (const a of right) expect(a.file).toMatch(/^r-.*\.pp$/);
    expect(autos.map((a) => a.file)).toEqual(
      expect.arrayContaining(["l-no-cross.pp", "r-no-cross.pp"]),
    );
    // Clockwise is not offered.
    expect(autos.some((a) => /clockwise/.test(a.file))).toBe(false);
  });

  it("says which commit of biobuzz master they are", () => {
    expect(SOURCE.commit).toMatch(/^[0-9a-f]{40}$/);
    expect(Number.isNaN(Date.parse(SOURCE.date))).toBe(false);
  });

  it("uses the team's timing facts, not only the preview's own", () => {
    expect(Object.keys(values).length).toBeGreaterThan(0);
  });

  it("runs every left Auto beside every right one, with a mark every 5 s", () => {
    for (const l of autos.filter((a) => a.side === "L"))
      for (const r of autos.filter((a) => a.side === "R")) {
        const result = runBeside(l.robot, r.robot, plain, values, false);
        expect(result.previews).toHaveLength(2);
        const marks = marksOf([l.robot, r.robot], result.previews, result.span);
        expect(marks[0].map((m) => m.t)).toEqual([5, 10, 15, 20, 25, 30]);
      }
  });
});

describe("a TIP that misses", () => {
  const find = (file: string) => autos.find((a) => a.file === file)!;
  const l = find("l-no-cross.pp").robot;
  const r = find("r-no-cross.pp").robot;

  it("is offered for each TIP the pair tries for, named by the volley that tries first", () => {
    const planned = runBeside(l, r, plain, values, true);
    expect(planned.toggles.length).toBeGreaterThan(0);
    expect(planned.toggles[0].tip).toBe(1);
    expect(planned.toggles[0].tryList[0].what).toBe("preloads");
  });

  it("changes the match: TIP 1 missing moves TIP 1 later or loses it", () => {
    const planned = runBeside(l, r, plain, values, false);
    const missed = runBeside(
      l,
      r,
      { choices: {}, tips: { 1: false } },
      values,
      false,
    );
    const first = (res: typeof planned) => res.tips[0]?.settled ?? Infinity;
    expect(first(missed)).toBeGreaterThan(first(planned));
  });
});

describe("each Auto's own timings", () => {
  it("runs each of our Autos on its own simulator facts, as the main Visualizer does", () => {
    const file = parseTimingFile(
      readFileSync(`${__dirname}/../src/match/autos/timing.json`, "utf8"),
    );
    for (const a of autos) {
      const lane = a.file.replace(/\.pp$/, "");
      expect(a.robot.own).toEqual(simRobotFacts(file, lane));
      if (file.autos?.[lane]) expect(a.robot.own).toBeDefined();
    }
  });
});

describe("experiment branches' Autos (experiments.json)", () => {
  it("are listed apart, marked (exp), with their branch, and never as master's", async () => {
    const { experimentAutos } = await import("../src/match/autos");
    const text = readFileSync("src/match/autos/r-no-cross.pp", "utf8");
    const exp = experimentAutos(
      { "./autos/experiments/My-Branch/r-no-cross.pp": text },
      { "./autos/experiments/My-Branch/branch.json": { branch: "my/branch" } },
    );
    expect(exp).toHaveLength(1);
    expect(exp[0].experiment).toBe("my/branch");
    expect(exp[0].file).toBe("experiments/My-Branch/r-no-cross.pp");
    expect(exp[0].name).toMatch(/\(exp\)$/);
    expect(exp[0].side).toBe("R");
    // Master's list holds none.
    expect(ourAutos().some((a) => a.experiment)).toBe(false);
  });
});
