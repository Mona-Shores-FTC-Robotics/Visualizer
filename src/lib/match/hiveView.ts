/**
 * Fork: the HIVE as the field draws it, at a moment of the preview: which CELL is up, how far a TIP
 * has swung it, and what the raised CELL holds. The field image shows the HIVE as the match starts
 * (RIGHT up, its 3 NECTAR in it); the field lays this over it, so every TIP the preview computes is
 * seen to happen, and a CELL that goes down loses what was in it (the pieces spill out).
 *
 * Only the red HIVE: the Visualizer draws the red alliance. Blue is red turned half a turn about
 * the field's centre, so a blue view turns the whole drawing.
 */
import {
  NECTAR_WEIGHT,
  type CausedTip,
  type TimingValues,
  type VolleyEffect,
} from "../timing/model";

export type Cell = "right" | "left";

/** The HIVE's history in a preview (timing/model.ts hiveHistory). */
export interface HiveHistory {
  tips: CausedTip[];
  volleys: VolleyEffect[];
}

/** One CELL at a moment. */
export interface CellView {
  /** 0: up and settled; 1: down; in between while a TIP swings it. */
  down: number;
  /** POLLEN in it (rounded weight; NECTAR is apart). */
  pollen: number;
  /** Whether its 3 NECTAR are still in it (only the CELL up at the start has any, until TIP 1). */
  nectar: boolean;
  /** The human player's NECTAR shot into it since it came up (LaunchOneAimed); not in `pollen`. */
  scored: number;
}

export type HiveView = Record<Cell, CellView>;

const other = (cell: Cell): Cell => (cell === "right" ? "left" : "right");

/** The CELL up after `n` TIPs: RIGHT at the start. */
export function upAfter(n: number): Cell {
  return n % 2 === 0 ? "right" : "left";
}

/** The HIVE at `t` seconds after PLAY. */
export function hiveAt(
  history: HiveHistory,
  values: TimingValues,
  t: number,
): HiveView {
  const { tips, volleys } = history;
  const started = tips.filter((tip) => tip.start <= t + 1e-9).length;
  const swinging =
    started > 0 && t < tips[started - 1].settled - 1e-9
      ? tips[started - 1]
      : null;
  const view: HiveView = {
    right: { down: 0, pollen: 0, nectar: false, scored: 0 },
    left: { down: 0, pollen: 0, nectar: false, scored: 0 },
  };
  /**
   * The CELL raised after `n` TIPs, as at `t` (or up to the volley `until`): its weight, what landed
   * since the TIP that raised it, and how many of the human player's NECTAR are in that.
   */
  const contentsAfter = (n: number) => {
    const from = n === 0 ? -1 : tips[n - 1].cause;
    let load = n === 0 ? values.startLoad : 0;
    let scored = 0;
    let tipped = false;
    for (let i = from + 1; i < volleys.length; i++) {
      const v = volleys[i];
      if (v.t > t + 1e-9) break;
      if (!v.counted) continue;
      // A volley in the TIP lag landed in the CELL that TIP took down: this one's if it is TIP n.
      if (v.intoTip !== undefined) {
        if (v.intoTip === n) {
          load = v.load;
          scored += v.nectar ?? 0;
        }
        continue;
      }
      if (tipped) continue;
      load = v.load;
      scored += v.nectar ?? 0;
      if (v.tip !== null) tipped = true;
    }
    return { load, scored };
  };
  const pollenIn = (n: number, c: { load: number; scored: number }) =>
    Math.max(
      0,
      Math.round(
        (n === 0 ? c.load - values.startLoad : c.load) -
          c.scored * NECTAR_WEIGHT,
      ),
    );
  if (swinging) {
    // The CELL that was up goes down over the swing, with what tipped it; the other comes up empty.
    const n = started - 1;
    const from = upAfter(n);
    const p = Math.min(
      1,
      Math.max(
        0,
        (t - swinging.start) /
          Math.max(1e-6, swinging.settled - swinging.start),
      ),
    );
    const tipped = contentsAfter(n);
    view[from] = {
      down: p,
      pollen: pollenIn(n, tipped),
      nectar: n === 0,
      scored: tipped.scored,
    };
    view[other(from)] = { down: 1 - p, pollen: 0, nectar: false, scored: 0 };
    return view;
  }
  const up = upAfter(started);
  const now = contentsAfter(started);
  view[up] = {
    down: 0,
    pollen: pollenIn(started, now),
    nectar: started === 0,
    scored: now.scored,
  };
  view[other(up)] = { down: 1, pollen: 0, nectar: false, scored: 0 };
  return view;
}

/** Seconds a volley that does not count is drawn: its pieces hit the CELL's edge and fall away. */
export const MISS_S = 3;

/** A volley whose pieces did not count, as the field draws it: at which CELL, how long ago. */
export interface MissView {
  cell: Cell;
  /** 0 as it lands, 1 when it has gone (MISS_S later). */
  age: number;
  pieces: number;
}

/**
 * The volleys at `t` whose pieces do not count: a try at a TIP that misses (the Match view's
 * "Misses"), or one that lands while the HIVE swings. They are drawn at the CELL that was up when
 * they landed, which neither gains them nor TIPs.
 */
export function missesAt(
  history: HiveHistory,
  values: TimingValues,
  t: number,
): MissView[] {
  const out: MissView[] = [];
  for (const v of history.volleys) {
    if (v.counted) continue;
    const age = (t - v.t) / MISS_S;
    if (age < 0 || age > 1) continue;
    const before = history.tips.filter((tip) => tip.start <= v.t + 1e-9).length;
    out.push({
      cell: upAfter(before),
      age,
      pieces: Math.max(1, Math.round(values.volleyLoad ?? 4)),
    });
  }
  return out;
}

/**
 * The red HIVE's two CELLs on the field image, Pedro's frame, inches: the outlines the field draws
 * (measured on biobuzz-dark.webp). LEFT is the CELL at the scoring end, past the centre line.
 */
export const RED_CELLS: Record<
  Cell,
  { x: number; y: number; w: number; h: number }
> = {
  left: { x: 47.3, y: 77.5, w: 21.3, h: 18.3 },
  right: { x: 47.3, y: 50.6, w: 21.3, h: 16.8 },
};
