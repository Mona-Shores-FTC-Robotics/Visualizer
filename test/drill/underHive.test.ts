import { describe, expect, it } from "vitest";
import { underAnyHive } from "../../src/drill/teleop";
import { HIVE } from "../../sim/src/sim/config";

describe("underAnyHive", () => {
  it("is true below either HIVE's CELLs", () => {
    for (const a of ["red", "blue"] as const) {
      expect(underAnyHive(HIVE.pivotX[a], 0)).toBe(true);
      expect(underAnyHive(HIVE.pivotX[a], HIVE.cellMouth - 0.01)).toBe(true);
      expect(underAnyHive(HIVE.pivotX[a], -HIVE.cellMouth + 0.01)).toBe(true);
    }
  });
  it("is false in the open field and in front of a CELL's mouth", () => {
    expect(underAnyHive(0, HIVE.cellMouth + 0.3)).toBe(false);
    expect(underAnyHive(HIVE.pivotX.red, -(HIVE.cellMouth + 0.3))).toBe(false);
    expect(underAnyHive(1.2, 0)).toBe(false);
    expect(underAnyHive(-1.2, 0)).toBe(false);
  });
});
