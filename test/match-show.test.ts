// The pit show (match.html#show): every pair it plays is on the page and runs with no contact.
import { describe, expect, it } from "vitest";
import { ourAutos, ourValues, standIns } from "../src/match/autos";
import { SHOW_PAIRS } from "../src/match/show";
import { runBeside } from "../src/partner/beside";

const all = [...ourAutos(), ...standIns()];
const values = ourValues();

describe("the pit show", () => {
  for (const pair of SHOW_PAIRS)
    it(`${pair.lSays} beside ${pair.rSays}: on the page, no contact, a TIP`, () => {
      const l = all.find(
        (a) => a.file === pair.l && (a.corner || a.side === "L"),
      );
      const r = all.find(
        (a) => a.file === pair.r && (a.corner || a.side === "R"),
      );
      expect(l, pair.l).toBeDefined();
      expect(r, pair.r).toBeDefined();
      const result = runBeside(
        l!.robot,
        r!.robot,
        { choices: {}, tips: {} },
        values,
        false,
      );
      expect(result.contact).toBeNull();
      expect(result.tipsInAuto.length).toBeGreaterThan(0);
    });
});
