/**
 * A stand-in's times, as the page lets the students set them to what the partner says: each wait
 * in its Auto (a `firstOf` card with a time row) is a knob. "Leaves at 1 s", "Parks at 15 s",
 * "Hold clear … until 12 s" set the time; a wait for its CELL up can also be switched to a timer,
 * for a partner that shoots at a time without watching the HIVE. Nothing in the file changes: the
 * robot is rebuilt with the times set (`withKnobs`).
 */
import type { AfterMsRow, AutoCard, FirstOfCard } from "../lib/auto/types";
import type { Robot } from "../partner/beside";

export interface Knob {
  cardId: string;
  /** The wait's label in the drawing ("Parks at 15 s: change this to when the partner parks"). */
  label: string;
  /** Its time as drawn, seconds. */
  s: number;
  /** The time is on the match clock ("until 12 s"), not since the wait began. */
  matchClock: boolean;
  /** It waits for the CELL up, so it can be switched to shooting on a timer. */
  watchesCell: boolean;
}

/** What the students set a knob to: its time, and (for a CELL wait) whether it is on a timer. */
export interface KnobSetting {
  s: number;
  timer: boolean;
}

const CELL = "CellUp";

/** The knob for where a stand-in parks: its park drive's end, moved along the alliance wall. */
export const PARK_KEY = "park";
/** How far along the wall (Pedro y, inches) a park may be slid: past the LOADING ZONE both ways. */
export const PARK_Y_MIN = 88;
export const PARK_Y_MAX = 134;

/** A stand-in's park: the drive marked as its park, and where it ends as drawn; null if none. */
export function parkOf(
  robot: Robot,
): { lineId: string; x: number; y: number } | null {
  let lineId: string | null = null;
  const walk = (cards: AutoCard[]) => {
    for (const card of cards) {
      if (card.kind === "path" && card.park) lineId = card.lineId;
      if (card.kind === "firstOf") for (const row of card.rows) walk(row.cards);
    }
  };
  walk(robot.doc.auto?.cards ?? []);
  const line = robot.doc.lines.find((l) => l.id === lineId);
  return line && lineId && "endPoint" in line
    ? { lineId, x: line.endPoint.x, y: line.endPoint.y }
    : null;
}

function timeRow(card: FirstOfCard): AfterMsRow | null {
  return (
    (card.rows.find((row) => "afterMs" in row) as AfterMsRow | undefined) ??
    null
  );
}

/** Each wait with a time in the Auto, in the order it runs. Route choices are not waits. */
export function knobsOf(robot: Robot): Knob[] {
  const out: Knob[] = [];
  const walk = (cards: AutoCard[]) => {
    for (const card of cards) {
      if (card.kind !== "firstOf") continue;
      const time = timeRow(card);
      if (time && !card.choice)
        out.push({
          cardId: card.id,
          label: card.label,
          s: time.afterMs / 1000,
          matchClock: !!time.matchClock,
          // Only a plain wait (no route on either row), so dropping its trigger loses no leg.
          watchesCell:
            card.rows.every((row) => !row.cards.length) &&
            card.rows.some((row) => "when" in row && row.when.includes(CELL)),
        });
      for (const row of card.rows) walk(row.cards);
    }
  };
  walk(robot.doc.auto?.cards ?? []);
  return out;
}

/**
 * The robot with its waits set. On a timer, a CELL wait drops its trigger and fires at its time on
 * the match clock: the partner shoots at that time whatever the HIVE is doing.
 */
export function withKnobs(
  robot: Robot,
  settings: Record<string, KnobSetting>,
): Robot {
  if (!Object.keys(settings).length || !robot.doc.auto) return robot;
  // Where it parks: the park drive ends further along the wall, same distance off it.
  const park = settings[PARK_KEY] ? parkOf(robot) : null;
  const lines = park
    ? robot.doc.lines.map((line) =>
        line.id === park.lineId && "endPoint" in line
          ? { ...line, endPoint: { ...line.endPoint, y: settings[PARK_KEY].s } }
          : line,
      )
    : robot.doc.lines;
  const set = (cards: AutoCard[]): AutoCard[] =>
    cards.map((card) => {
      if (card.kind !== "firstOf") return card;
      const want = settings[card.id];
      const rows = card.rows
        .filter((row) => !(want?.timer && "when" in row))
        .map((row) => ({
          ...row,
          ...(want && "afterMs" in row
            ? {
                afterMs: Math.round(want.s * 1000),
                ...(want.timer ? { matchClock: true } : {}),
              }
            : {}),
          cards: set(row.cards),
        }));
      return { ...card, rows };
    });
  const auto = robot.doc.auto;
  return {
    ...robot,
    doc: { ...robot.doc, lines, auto: { ...auto, cards: set(auto.cards) } },
  };
}
