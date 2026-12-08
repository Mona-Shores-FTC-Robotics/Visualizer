// Each FLOWER's push depth follows its wall, as biobuzz FlowerPicker.contactStandoffIn(flower) does.
import { describe, expect, it } from "vitest";
import {
  CONTACT_STANDOFF_IN,
  END_WALL_CONTACT_STANDOFF_IN,
  FLOWERS,
  contactPose,
  contactStandoffIn,
} from "../src/lib/simple/flowers";

describe("FLOWER push depth", () => {
  it("is the side wall's for the WALL FLOWERs and the end wall's for the others", () => {
    const byName = Object.fromEntries(FLOWERS.map((f) => [f.name, f]));
    expect(contactStandoffIn(byName["WALL FLOWER"])).toBe(CONTACT_STANDOFF_IN);
    expect(contactStandoffIn(byName["blue WALL FLOWER"])).toBe(
      CONTACT_STANDOFF_IN,
    );
    expect(contactStandoffIn(byName["FAR FLOWER"])).toBe(
      END_WALL_CONTACT_STANDOFF_IN,
    );
    expect(contactStandoffIn(byName["blue FAR FLOWER"])).toBe(
      END_WALL_CONTACT_STANDOFF_IN,
    );
  });

  it("puts the contact pose that far out along the FLOWER's line", () => {
    for (const f of FLOWERS) {
      const p = contactPose(f);
      expect(Math.hypot(p.x - f.x, p.y - f.y)).toBeCloseTo(
        contactStandoffIn(f),
        9,
      );
    }
  });
});
