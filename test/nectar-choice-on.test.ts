// A NECTAR route choice (biobuzz AutoOption.NECTAR: first leg OFF, second ON). The robot always drives
// ON (mentor, 7 Dec 2026: both robots always do NECTAR), so the editor's preview and the Auto Match
// Planning page do too, and they agree; OFF is drawn only when someone opens it in the editor.
import { describe, expect, it } from "vitest";
import { ourAutos, ourValues, standIns } from "../src/match/autos";
import { previewAlone, runBeside } from "../src/partner/beside";
import {
  answerFor,
  defaultAnswer,
  NECTAR_OPTION,
  switchKey,
  type PreviewResult,
} from "../src/lib/auto/simulate";
import type { AutoCard, FirstOfCard } from "../src/lib/auto/types";

const values = ourValues();
const plain = { choices: {}, tips: {} };
const solo = ourAutos().find((a) => a.file.endsWith("r-solo.pp"))!;
// Hidden from the page's picker since 10 Dec 2026, still a partner that parks late.
const parkLate = standIns(undefined, []).find((a) =>
  a.file.endsWith("partner-corner-park-late.pp"),
)!;

/** The human player's NECTAR called for, caught (NectarIn ✓) and fired. */
function takesNectar(p: PreviewResult): boolean {
  const commands = p.actions.map((a) => a.command);
  return (
    commands.includes("CallNectar") &&
    commands.includes("LaunchOneAimed") &&
    p.waits.some((w) => w.ended === "trigger" && w.condition === "NectarIn")
  );
}

function nectarChoice(cards: AutoCard[]): FirstOfCard | undefined {
  for (const card of cards) {
    if (card.kind === "firstOf") {
      if (card.choice === NECTAR_OPTION) return card;
      for (const row of card.rows) {
        const found = nectarChoice(row.cards);
        if (found) return found;
      }
    }
  }
  return undefined;
}

describe("a NECTAR route choice", () => {
  it("R-Solo draws one", () => {
    expect(nectarChoice(solo.robot.doc.auto!.cards)).toBeDefined();
  });

  it("takes the NECTAR in the editor's preview of R-Solo alone", () => {
    expect(takesNectar(previewAlone(solo.robot, plain, values))).toBe(true);
  });

  it("takes the NECTAR on the Auto Match Planning page, beside Just park", () => {
    const beside = runBeside(solo.robot, parkLate.robot, plain, values, false);
    expect(takesNectar(beside.previews[0])).toBe(true);
  });

  it("the editor and the planning page run the same steps", () => {
    const alone = previewAlone(solo.robot, plain, values);
    const beside = runBeside(solo.robot, parkLate.robot, plain, values, false)
      .previews[0];
    const steps = (p: PreviewResult) => p.actions.map((a) => a.command);
    expect(steps(beside)).toEqual(steps(alone));
  });

  it("defaults to ON, and draws OFF only when its own switch opens it", () => {
    const card = nectarChoice(solo.robot.doc.auto!.cards)!;
    const off = card.rows.find((r) => "when" in r)!;
    const trigger = "when" in off ? off.when[0] : "";
    expect(defaultAnswer(NECTAR_OPTION)).toBe(false);
    expect(defaultAnswer("Pickup")).toBe(true);
    expect(answerFor({}, card, trigger)).toBe(false);
    expect(answerFor({ [switchKey(card.id)]: true }, card, trigger)).toBe(true);
  });
});
