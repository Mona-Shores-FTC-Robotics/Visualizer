/**
 * A stand-in's times, as the page lets the students set them to what the partner says: each wait
 * in its Auto (a `firstOf` card with a time row) is a knob. "Leaves at 1 s", "Parks at 15 s",
 * "Hold clear … until 12 s" set the time; a wait for its CELL up can also be switched to a timer,
 * for a partner that shoots at a time without watching the HIVE. Nothing in the file changes: the
 * robot is rebuilt with the times set (`withKnobs`).
 */
import {
  ENDGAME_OPTION,
  NECTAR_OPTION,
  PRIORITY_OPTION,
} from "../lib/auto/simulate";
import type { AfterMsRow, AutoCard, FirstOfCard } from "../lib/auto/types";
import {
  initWait,
  routeChoices,
  type Robot,
  type RouteChoice,
} from "../partner/beside";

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

/** A robot's picks: by route choice condition (or {@link ENDGAME_OPTION}), false its other leg. */
export type Picks = Record<string, boolean>;

/**
 * A stand-in's park: the drive marked as its park, and where it ends as drawn; null if none. Where
 * a route choice holds a park on each leg ("Parks: LEFT or RIGHT"), the picked leg's.
 */
export function parkOf(
  robot: Robot,
  picks: Picks = {},
): { lineId: string; x: number; y: number } | null {
  let lineId: string | null = null;
  const walk = (cards: AutoCard[]) => {
    for (const card of cards) {
      if (card.kind === "path" && card.park) lineId = card.lineId;
      if (card.kind !== "firstOf") continue;
      const yes = card.rows.find((row) => "when" in row);
      const drawn =
        card.choice && yes && "when" in yes
          ? (picks[yes.when[0]] ?? card.choice !== NECTAR_OPTION)
          : null;
      for (const row of card.rows)
        if (drawn === null || (row === yes) === drawn) walk(row.cards);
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
 * One of our Autos' time on its INIT menu (biobuzz `AutoOption.matchSeconds`, the Driver Station's
 * "waiting for TIP 1 until 9 s"): the one wait the drive team may move, as a knob. None: [].
 */
export function initKnobsOf(robot: Robot): Knob[] {
  const wait = robot.doc.auto ? initWait(robot.doc.auto) : null;
  return wait
    ? [
        {
          cardId: wait.cardId,
          label: `Gives up waiting for ${wait.tip ? `TIP ${wait.tip}` : "the partner's TIP"}`,
          s: wait.s,
          matchClock: true,
          watchesCell: false,
        },
      ]
    : [];
}

/**
 * The route choices on a robot's INIT menu, the drawing's leg first. A NECTAR choice and a
 * Priority choice are no rows on the robot (biobuzz `AutoOption.NECTAR`, always its ON leg;
 * `AutoOption.PRIORITY`, which follows the Endgame row), so they are none here.
 */
export function menuChoicesOf(robot: Robot): RouteChoice[] {
  return robot.doc.auto
    ? routeChoices(robot.doc.auto).filter(
        (c) => c.option !== NECTAR_OPTION && c.option !== PRIORITY_OPTION,
      )
    : [];
}

/** The Endgame row's two picks, the default first (biobuzz `AutoOption.ENDGAME`). */
export const ENDGAME_LEGS: [string, string] = ["TIPS FIRST", "PARK FIRST"];
export { ENDGAME_OPTION };

/** The knob for when a stand-in leaves its launch spot for its park: a time on the match clock. */
export const LEAVE_KEY = "leave";
const LEAVE_CARD = "knob-leave";

/**
 * A stand-in that drives to its park right after a launch ("Launch, park"): that park card, so
 * the page can hold it on its spot until a set time. Null for one that does not, or whose own
 * drawing already waits before its park (that wait is a knob of its own).
 */
export function leaveOf(robot: Robot): { parkCardId: string } | null {
  const cards = robot.doc.auto?.cards ?? [];
  for (let i = 1; i < cards.length; i++) {
    const card = cards[i];
    const before = cards[i - 1];
    if (card.kind === "path" && card.park && before.kind === "action")
      return { parkCardId: card.id };
  }
  return null;
}

/**
 * The robot with its waits set. On a timer, a CELL wait drops its trigger and fires at its time on
 * the match clock: the partner shoots at that time whatever the HIVE is doing.
 */
export function withKnobs(
  robot: Robot,
  settings: Record<string, KnobSetting>,
  /** The route choices picked, for which leg's park is slid. */
  picks: Picks = {},
): Robot {
  if (!Object.keys(settings).length || !robot.doc.auto) return robot;
  // Where it parks: the park drive ends further along the wall, same distance off it.
  const park = settings[PARK_KEY] ? parkOf(robot, picks) : null;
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
  let cards = set(auto.cards);
  // Leaves for its park at a set time: a wait until then, before the park drive.
  const leave = settings[LEAVE_KEY] ? leaveOf(robot) : null;
  if (leave) {
    const at = cards.findIndex((card) => card.id === leave.parkCardId);
    const wait: FirstOfCard = {
      id: LEAVE_CARD,
      kind: "firstOf",
      label: "Leaves to park",
      rows: [
        {
          afterMs: Math.round(settings[LEAVE_KEY].s * 1000),
          matchClock: true,
          cards: [],
        },
      ],
    };
    cards = [...cards.slice(0, at), wait, ...cards.slice(at)];
  }
  return {
    ...robot,
    doc: { ...robot.doc, lines, auto: { ...auto, cards } },
  };
}
