/**
 * "Tell them": what the drive coach says to a partner, worked out from our Auto and their route
 * run together (beside.ts). Two kinds of line:
 *
 * - For each place the partner stands (its start S, then each drive's end, numbered as the field
 *   draws them), the last moment it can still be there: the first time our robot, as previewed,
 *   would touch a robot standing on that spot, less {@link GONE_MARGIN_S}. Their own route says
 *   when they leave it, so each line is also a check.
 * - For each TIP our volleys make, the last ball out and the CELL up, and the earliest a partner
 *   shooting on a timer should fire at that CELL: our last ball plus the worst TIP lag filmed,
 *   {@link TIP_LAG_WORST_S}, so a team that cannot watch the HIVE never fires at a CELL mid-swing.
 */
import { robotFootprint } from "../model/collision";
import { polygonsOverlap } from "../utils/geometry";
import type { BasePoint } from "../types";
import {
  AUTO_S,
  CONTACT_STEP_S,
  poseOf,
  type BesideResult,
  type Robot,
} from "./beside";
import type { PartnerRoute, Spot } from "./route";

/** Seconds a partner should be gone before our robot would reach it. */
export const GONE_MARGIN_S = 1;
/**
 * The worst TIP lag filmed: last ball leaves to CELL read up, for a CELL at its tipping weight
 * (biobuzz TeamCode/autos/timing-terms.md: about 4.1 s, up to 6.7).
 */
export const TIP_LAG_WORST_S = 6.7;

export interface StopLine {
  /** As the field labels it: "S" for the start, then the drive's number. */
  label: string;
  at: Spot;
  /** When the partner gets there (0 for the start). */
  arrive: number;
  /** When its route drives off again; null when it stays to the end. */
  leave: number | null;
  /** The last moment it may still be there; null when our robot never comes near. */
  goneBy: number | null;
  /** Its route leaves in time (or our robot never comes). */
  ok: boolean;
}

export interface TipLine {
  /** TIP number on the field, 1-based. */
  n: number;
  lastBall: number;
  /** When the preview has the other CELL settled up. */
  up: number;
  /** The earliest a partner on a timer should fire at the CELL it raises. */
  shootFrom: number;
}

export interface TellThem {
  stops: StopLine[];
  tips: TipLine[];
}

/** Each place the partner stands, with when it gets there and leaves, from its preview. */
function stopsOf(
  route: PartnerRoute,
  result: BesideResult,
): Omit<StopLine, "goneBy" | "ok">[] {
  const drives = new Map<number, { t0: number; t1: number }>();
  for (const d of result.previews[1]?.drives ?? []) {
    const m = /^c-r(\d+)$/.exec(d.cardId);
    if (m) drives.set(Number(m[1]), { t0: d.t0, t1: d.t1 });
  }
  const out: Omit<StopLine, "goneBy" | "ok">[] = [];
  let here: Omit<StopLine, "goneBy" | "ok"> = {
    label: "S",
    at: route.start,
    arrive: 0,
    leave: null,
  };
  let n = 0;
  route.steps.forEach((step, i) => {
    if (step.kind !== "drive") return;
    n++;
    const d = drives.get(i);
    if (!d) return;
    out.push({ ...here, leave: d.t0 });
    here = { label: String(n), at: step.to, arrive: d.t1, leave: null };
  });
  out.push(here);
  return out;
}

/** The first time from `from` that our robot touches a robot standing at `at`; null if never. */
function firstTouch(
  ours: Robot,
  partner: Robot,
  result: BesideResult,
  at: Spot,
  from: number,
): number | null {
  const theirs: BasePoint[] = robotFootprint(
    { x: at.x, y: at.y, heading: at.h },
    { ...partner.settings, safetyMargin: 0 },
  );
  const end = Math.min(result.span, AUTO_S);
  for (
    let k = Math.ceil(from / CONTACT_STEP_S);
    k * CONTACT_STEP_S <= end + 1e-9;
    k++
  ) {
    const t = k * CONTACT_STEP_S;
    const frame = robotFootprint(poseOf(ours, result.previews[0], t), {
      ...ours.settings,
      safetyMargin: 0,
    });
    if (polygonsOverlap(frame, theirs)) return t;
  }
  return null;
}

/** The lines for our Auto (`ours`, first in `result`) beside the partner's route. */
export function tellThem(
  ours: Robot,
  partner: Robot,
  route: PartnerRoute,
  result: BesideResult,
): TellThem {
  const stops = stopsOf(route, result).map((s): StopLine => {
    const touch = firstTouch(ours, partner, result, s.at, s.arrive);
    const goneBy = touch === null ? null : Math.max(0, touch - GONE_MARGIN_S);
    const ok =
      goneBy === null || (s.leave !== null && s.leave <= goneBy + 1e-9);
    return { ...s, goneBy, ok };
  });
  const tips: TipLine[] = [];
  for (const v of result.lanes?.hive.volleys ?? []) {
    if (v.robot !== 0 || v.tip === null) continue;
    const tip = result.tips[v.tip];
    if (!tip || tip.lastBall === undefined) continue;
    tips.push({
      n: v.tip + 1,
      lastBall: tip.lastBall,
      up: tip.settled,
      shootFrom: tip.lastBall + TIP_LAG_WORST_S,
    });
  }
  tips.sort((a, b) => a.n - b.n);
  return { stops, tips };
}
