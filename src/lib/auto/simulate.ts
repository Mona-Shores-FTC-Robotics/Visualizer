import type { BasePoint, StartPose, TimelineEvent } from "../../types";
import {
  chainInfo,
  pointAlong,
  timeAtFraction,
  type PathCatalog,
  type PathInfo,
} from "./geometry";
import {
  allCards,
  cardTitle,
  describeRow,
  isPlainWait,
  parkCardOf,
  rejoinTail,
  rowLabel,
  waitParkLine,
} from "./tree";
import { poseAlong, type Motion } from "./motion";
import { LOWER_WITHIN_IN, pickFrom, pickMotions } from "../simple/flowers";
import { CORNERS, GARDENS, gatherPlan } from "../simple/garden";
import { isGuardedAuto } from "../simple/steps";
import { PICK_LAUNCH_COMMAND, PICK_LAUNCH_MOVES_S } from "../timing/model";
import {
  DEFAULT_TIMEOUT_S,
  rowKind,
  timeRowFiresAt,
  type ActionCard,
  type AfterMsRow,
  type AutoCard,
  type AutoRow,
  type AutoSection,
  type FirstOfCard,
  type PathCard,
} from "./types";

/**
 * Fork: the robot's feeding launches (biobuzz LaunchCards). No time limit ends one once its feeder
 * runs (AutoRegistry.holdTimeLimitsWhile): the limit only guards the wait for spin-up, and the feed
 * then runs its own set time, so the preview never shortens one to its limit.
 */
export const FEEDING_LAUNCHES: ReadonlySet<string> = new Set([
  "LaunchAll",
  "LaunchAllAimed",
  "LaunchOne",
  "LaunchOneAimed",
  "PickFlowerLaunch",
]);

/**
 * Fork: the robot's triggers about something that happens after a wait starts (biobuzz
 * AutoRegistry.triggerSince), not true while something is so: a drive never reads one ahead.
 */
const SINCE_TRIGGERS: ReadonlySet<string> = new Set(["Empty", "Tip"]);

/**
 * Fork: the commands that are the robot's FLOWER pick (biobuzz FlowerPicker): the pick itself, and
 * the pick that fires from the FLOWER (FlowerVolley). Both square up, push in and back out.
 */
export const FLOWER_PICKS: ReadonlySet<string> = new Set([
  "PickFlower",
  "PickFlowerLaunch",
]);

/**
 * How long a command step keeps the robot busy in the preview, started at `t0`: the timing model's
 * answer, else the command's typical time from the robot's list, else an older file's preview
 * time, else instant; never past its timeout. A feeding launch is the exception: once it feeds
 * it runs its whole time, and it ends at its timeout only when that passes before the feed starts.
 */
export function commandSeconds(
  auto: AutoSection,
  card: ActionCard,
  timing?: PreviewTiming,
  t0?: number,
): number {
  const typical =
    timing?.actionSeconds(card.name, t0) ??
    auto.registry.typicalS?.[card.name] ??
    (card.previewMs ?? 0) / 1000;
  const limit = card.timeoutS ?? DEFAULT_TIMEOUT_S;
  if (FEEDING_LAUNCHES.has(card.name))
    return launchFeeds(card, timing, t0) ? typical : limit;
  return Math.min(typical, limit);
}

/**
 * Whether a feeding launch step started at `t0` gets to feed: its time limit guards the wait for
 * spin-up, so a limit that passes before the launcher is at speed ends the step with nothing
 * launched. With no timing model the feed starts at once.
 */
export function launchFeeds(
  card: ActionCard,
  timing?: PreviewTiming,
  t0 = 0,
): boolean {
  const feedStart = timing?.feedStartsAt?.(card.name, t0) ?? t0;
  return feedStart - t0 <= (card.timeoutS ?? DEFAULT_TIMEOUT_S) + 1e-9;
}

/**
 * How long a wait's `alongside` command runs in the preview: its typical time, capped at the
 * default timeout (the robot runs it with `kit.command(name)`) unless it is a feeding launch.
 * 0 with none.
 */
export function alongsideSeconds(
  auto: AutoSection,
  card: FirstOfCard,
  timing?: PreviewTiming,
  t0?: number,
): number {
  if (!card.alongside) return 0;
  const typical =
    timing?.actionSeconds(card.alongside, t0) ??
    auto.registry.typicalS?.[card.alongside] ??
    0;
  if (FEEDING_LAUNCHES.has(card.alongside)) return typical;
  return Math.min(typical, DEFAULT_TIMEOUT_S);
}

/**
 * When `row`, a time row of `card`, ends a wait begun at `t0`. Fork: with a feeding launch
 * alongside, the robot holds every time limit while the feeder runs (biobuzz AutoKit.firstOf,
 * AutoRegistry.holdTimeLimitsWhile), so a limit that falls inside the feed waits for the feed's
 * end. A limit that passes before the feed starts (the launcher still spinning up) ends the wait
 * on time, with nothing launched. A trigger row is not held.
 */
export function timeRowEndsAt(
  auto: AutoSection,
  card: FirstOfCard,
  row: AfterMsRow,
  t0: number,
  timing?: PreviewTiming,
): number {
  const limit = timeRowFiresAt(row, t0);
  if (!card.alongside || !FEEDING_LAUNCHES.has(card.alongside)) return limit;
  const feedStart = timing?.feedStartsAt?.(card.alongside, t0) ?? t0;
  const feedEnd = t0 + alongsideSeconds(auto, card, timing, t0);
  return limit > feedStart - 1e-9 && limit < feedEnd ? feedEnd : limit;
}

/**
 * Typical timing for the preview (see lib/timing): when each trigger answered ✓ actually becomes
 * true, and how long commands take. Without it a ✓ trigger is true the moment it is asked.
 */
export interface PreviewTiming {
  /** Seconds a command started at `t0` typically takes, or undefined to use the robot's list. */
  actionSeconds(name: string, t0?: number): number | undefined;
  /**
   * When the feeder of a feeding launch started at `t0` begins to run (the launcher is at speed),
   * or undefined for "at once". From then no time limit ends the launch.
   */
  feedStartsAt?(name: string, t0: number): number | undefined;
  /**
   * The first time at or after `t0` that `condition` is true (Infinity: never), or undefined for
   * "at once". `at` is where the robot is when it asks (CellUp is the CELL at its end).
   */
  trueAt(
    condition: string,
    t0: number,
    at?: { x: number; y: number },
  ): number | undefined;
  /**
   * Told when a command runs (from t0 to t1), so state such as a full intake can change. `fed` is
   * false for a launch whose time limit passed before its feed started: nothing left the robot.
   */
  commandRan?(name: string, t0: number, t1: number, fed?: boolean): void;
  /** Told when a wait ends because `condition` became true at `t`. */
  becameTrue?(condition: string, t: number): void;
}

/** Length of the Autonomous period, as `AutoKit.AUTO_LENGTH_S`. */
export const AUTO_LENGTH_S = 30;

/**
 * The preview's answers. Each wait that branches has its own switch, keyed by `switchKey(card)`:
 * true, its trigger fires (✓); false, its time limit passes. A plain wait (no cards on either row)
 * is not a switch: its trigger's answer, keyed by the trigger's name, holds for every plain wait on
 * it (IntakeFull ✓ or ✗). A branching wait with no switch of its own falls back to its trigger's
 * answer, so setting a trigger sets every wait on it. Unanswered questions are true.
 */
export type Scenario = Record<string, boolean>;

/** What a question is before anyone answers it: the happy path. */
export const DEFAULT_ANSWER = true;

/** Where a branching wait's own answer is kept. */
export function switchKey(cardId: string): string {
  return `wait:${cardId}`;
}

/**
 * Fork: the reserved name of a drawn route choice between taking the human player's NECTAR and not
 * (biobuzz `AutoOption.NECTAR`): its first leg OFF, its second ON. The robot always drives ON (mentor,
 * 7 Dec 2026: both robots always do NECTAR), so every preview does too unless someone opens OFF.
 */
export const NECTAR_OPTION = "NECTAR";

/**
 * What a wait answers before anyone sets it: the happy path, except a NECTAR choice, whose first
 * (trigger) leg is OFF, answers false so its ON leg is drawn, as the robot runs it.
 */
export function defaultAnswer(choice: string | undefined): boolean {
  return choice === NECTAR_OPTION ? false : DEFAULT_ANSWER;
}

/** Whether `card`'s trigger fires in `scenario`. */
export function answerFor(
  scenario: Scenario,
  card: FirstOfCard,
  condition: string,
): boolean {
  const own = isPlainWait(card) ? undefined : scenario[switchKey(card.id)];
  return own ?? scenario[condition] ?? defaultAnswer(card.choice);
}

/** A question the preview asks: a wait's trigger. */
export interface PreviewQuestion {
  cardId: string;
  condition: string;
  /** The card asking, as the list names it. */
  card: string;
  /** True when the wait branches, so it has a switch of its own. */
  branching: boolean;
}

/** Every question in the Auto, in the order the Auto reaches the cards. */
export function previewQuestions(auto: AutoSection): PreviewQuestion[] {
  const questions: PreviewQuestion[] = [];
  for (const card of allCards(auto.cards)) {
    if (card.kind !== "firstOf") continue;
    for (const row of card.rows) {
      if (!("when" in row)) continue;
      for (const condition of row.when) {
        if (
          questions.some(
            (q) => q.cardId === card.id && q.condition === condition,
          )
        )
          continue;
        questions.push({
          cardId: card.id,
          condition,
          card: cardTitle(card),
          branching: !isPlainWait(card),
        });
      }
    }
  }
  return questions;
}

/** A scenario where every wait on `condition` answers `yes`: its own switches cleared. */
export function setTrigger(
  scenario: Scenario,
  auto: AutoSection,
  condition: string,
  yes: boolean,
): Scenario {
  const next: Scenario = { ...scenario, [condition]: yes };
  for (const q of previewQuestions(auto)) {
    if (q.condition === condition) delete next[switchKey(q.cardId)];
  }
  return next;
}

export type LogKind = "card" | "row" | "event" | "guard" | "warn" | "end";

export interface LogEntry {
  t: number;
  text: string;
  kind: LogKind;
  cardId?: string;
}

export interface DriveRecord {
  cardId: string;
  pathId: string;
  t0: number;
  t1: number;
}

/** A command run alongside a wait, from its start until it finished or the wait ended. */
export interface LaunchRecord {
  cardId: string;
  command: string;
  t0: number;
  t1: number;
  /** A launch whose time limit passed before its feed started: nothing was launched. */
  unfired?: true;
}

/** An action card that ran (a LaunchAll step is a volley), from its start until it finished. */
export interface ActionRecord {
  cardId: string;
  command: string;
  t0: number;
  t1: number;
  /** A launch whose time limit passed before its feed started: nothing was launched. */
  unfired?: true;
  /** Fork: a feeding launch's feed start (its first ball), as the timing model has it. */
  feedAt?: number;
  /**
   * Fork: the pick that fires from the FLOWER (PickFlowerLaunch): while it is against the FLOWER,
   * between its push and its back-out, which is when its balls leave.
   */
  fires?: { t0: number; t1: number };
}

/** A wait (a firstOf card), and how it ended. */
export interface WaitRecord {
  cardId: string;
  label: string;
  t0: number;
  t1: number;
  /** When its time row would have ended it (its "at most"), or null with no time row. */
  limitAt: number | null;
  /** "trigger": a condition came true; "time": a time row; "guard": the endgame guard cut it. */
  ended: "trigger" | "time" | "guard";
  /** The condition that ended it, for "trigger". */
  condition: string | null;
  /** Its Otherwise (time) row's cards ran: a branch, not a plain wait. */
  branched: boolean;
  /** Fork: the conditions its trigger rows ask, whether or not one ended it. */
  asks?: string[];
}

/** A drive that is not a project path (routine pattern, exit, goTo). */
export interface MotionRecord {
  cardId: string;
  t0: number;
  t1: number;
  motion: Motion;
}

export interface PreviewResult {
  /** Robot motion in the app's own timeline format, for the playback bar. */
  timeline: TimelineEvent[];
  log: LogEntry[];
  endTime: number;
  /** Cards that started in this preview. */
  ran: Set<string>;
  /** Decision id → index of the row that fired. */
  taken: Map<string, number>;
  drives: DriveRecord[];
  /**
   * Drives that are not project paths. The timeline holds a stand-in wait
   * for each; `motionPoseAt` gives the robot's pose during them.
   */
  motions: MotionRecord[];
  /** Commands run alongside a wait (a volley is LaunchAll), for the timing model's TIPs. */
  launches: LaunchRecord[];
  /** Action cards that ran, in order (a LaunchAll step is a volley too). */
  actions: ActionRecord[];
  /** Waits, in order, and how each ended. */
  waits: WaitRecord[];
  /** Set when the endgame guard cut a branch short. */
  guard: { t: number; label: string } | null;
  /** True when a wait had no row that could ever fire. */
  stalled: boolean;
  /**
   * Fork: AUTO ended with the robot on its way to the park, the drive team's Priority having put
   * the TIP first (see tipBeforePark). Optional for previews built elsewhere.
   */
  unparked?: boolean;
}

interface Guard {
  deadline: number;
  park: PathCard;
  path: PathInfo;
  /** The guard's own park, for when the robot leaves a spot that had its own (types.ts parkFrom). */
  ownPark: PathCard;
  ownPath: PathInfo;
  label: string;
  parked: boolean;
}

/**
 * Fork: the commands registered as grabs on the robot (biobuzz AutoRegistry.grab): they drive the
 * robot off its spot and back, so the endgame guard never cuts one, and does not start one unless
 * its typical time and the park both fit.
 */
export const GRAB_COMMANDS: ReadonlySet<string> = new Set([
  "PickFlower",
  "PickFlowerLaunch",
  "GardenGather",
  "CornerGather",
]);

type Signal = { abortTo: Guard } | null;

/** How many rejoins one preview follows before calling it a loop. */
const MAX_REJOINS = 20;

/**
 * Extra seconds the robot's endgame guard leaves on top of a park path's time
 * (biobuzz `AutoKit.GUARD_MARGIN_S`).
 */
export const GUARD_MARGIN_S = 1.0;

/**
 * Fork: the INIT row that puts a third TIP before the park (biobuzz `AutoOption.PRIORITY`). Its
 * first leg is the TIP.
 */
export const PRIORITY_OPTION = "Priority";

/**
 * Fork: whether the drive team's Priority picks the TIP for this Auto (biobuzz `AutoKit.route`
 * sets `tipBeforePark` as the Auto is built, so it holds for the whole Auto, wherever the choice
 * sits). Then the endgame guard asks of a volley only that its last piece is out by 30 s: it goes
 * for one that is, cuts nothing on the way, and the robot ends AUTO where it shot, on its way to
 * the park (`AutoKit.parkComesFirst`, `goForVolleyIfItFits`).
 */
export function tipBeforePark(auto: AutoSection, scenario: Scenario): boolean {
  // biobuzz AutoOption.ENDGAME (27 Nov 2026, PR #772): every Auto's INIT menu has the Endgame row,
  // TIPS FIRST the default, PARK FIRST the drive team's pick; the Priority row follows it.
  if (scenario[ENDGAME_OPTION] === false) return false;
  for (const card of allCards(auto.cards)) {
    if (card.kind !== "firstOf" || card.choice !== PRIORITY_OPTION) continue;
    const drawn = card.rows.find((row) => "when" in row);
    const trigger = drawn && "when" in drawn ? drawn.when[0] : undefined;
    if (trigger) return answerFor(scenario, card, trigger);
  }
  return true;
}

/**
 * The Endgame row every Auto gets on its INIT menu (biobuzz `AutoOption.ENDGAME`, never drawn):
 * a scenario's `Endgame` false is PARK FIRST; unset or true, TIPS FIRST, the default.
 */
export const ENDGAME_OPTION = "Endgame";

/** Seconds the export writes for a park path: its drive time at the drawing's speed, rounded up to 0.1 s. */
export function parkSeconds(seconds: number): number {
  return Math.ceil(Math.round(seconds * 1000) / 100) / 10;
}

/**
 * Seconds the endgame guard reserves for a park path, as the robot does: the time the export
 * wrote for it, plus the margin. The reserve is fixed when the Auto is exported, so it does not
 * shrink when the preview drives faster than the drawing.
 */
export function guardSeconds(path: PathInfo): number {
  return parkSeconds(path.drawnSeconds ?? path.seconds) + GUARD_MARGIN_S;
}

export function simulateAuto(
  auto: AutoSection,
  catalog: PathCatalog,
  startPoint: StartPose,
  scenario: Scenario,
  timing?: PreviewTiming,
): PreviewResult {
  const timeline: TimelineEvent[] = [];
  const log: LogEntry[] = [];
  const ran = new Set<string>();
  const taken = new Map<string, number>();
  const drives: DriveRecord[] = [];
  const motions: MotionRecord[] = [];
  const launches: LaunchRecord[] = [];
  const actions: ActionRecord[] = [];
  const waits: WaitRecord[] = [];
  let guardFired: PreviewResult["guard"] = null;
  let stalled = false;
  /** Fork: Priority on the TIP (see tipBeforePark). */
  const tipFirst = tipBeforePark(auto, scenario);
  /**
   * Fork: with `tipFirst`, the volley card the guard is going for: until it has run, no guard
   * parks, refuses or cuts anything (biobuzz AutoKit.tooLateToContinue while goingForVolley).
   */
  let goingFor: string | null = null;
  /** Fork: AUTO ended with the robot on its way to the park (Priority on the TIP). */
  let unparked = false;
  /**
   * Fork: an Auto made of builder steps guards a list that ends in a wait that parks with that
   * wait's park, as the export does (javaAuto.ts, tree.ts waitParkLine).
   */
  const builderAuto = isGuardedAuto(auto);

  let t = 0;
  let pos: BasePoint = { x: startPoint.x, y: startPoint.y };
  let heading = startPoint.headingDeg;

  const note = (text: string, kind: LogKind, cardId?: string, at = t) =>
    log.push({ t: at, text, kind, cardId });

  const stay = (seconds: number) => {
    if (!(seconds > 1e-6)) return;
    timeline.push({
      type: "wait",
      duration: seconds,
      startTime: t,
      endTime: t + seconds,
      startHeading: heading,
      targetHeading: heading,
      atPoint: { ...pos },
    });
    t += seconds;
  };

  /** Drive the path, or only its first `until` seconds when cut short. */
  /**
   * Fork: the park path the robot last drove to its end, while it has not driven since: it stands
   * on that park, so a guard whose park is the same path has nothing left to do (biobuzz
   * AutoRegistry.parkedVolley: the guard adds no park after a parked volley).
   */
  let parkedOn: string | null = null;
  const drive = (card: PathCard, path: PathInfo, until = Infinity) => {
    // Fork: the preview turns the robot in place first, from where the last path left its heading
    // to where this one starts, at the simulator's rate (timing/simDrive.ts; preview only).
    const turnRate = catalog.settings.maxTurnRadPerS;
    const jump = Math.abs(
      ((((path.startHeadingDeg - heading) % 360) + 540) % 360) - 180,
    );
    if (turnRate && jump > 0.5) {
      const turnS = (jump * Math.PI) / 180 / turnRate;
      timeline.push({
        type: "wait",
        duration: turnS,
        startTime: t,
        endTime: t + turnS,
        startHeading: heading,
        targetHeading: path.startHeadingDeg,
        atPoint: { ...pos },
      });
      t += turnS;
      heading = path.startHeadingDeg;
    }
    const t0 = t;
    const stop = Math.min(path.seconds, until);
    for (const event of path.travel) {
      if (event.startTime >= stop - 1e-9) break;
      const end = Math.min(event.endTime, stop);
      timeline.push({
        ...event,
        startTime: event.startTime + t0,
        endTime: end + t0,
        duration: end - event.startTime,
      });
    }
    note(`Drive ${path.name}${card.park ? " · park" : ""}`, "card", card.id);
    t = t0 + stop;
    drives.push({ cardId: card.id, pathId: path.id, t0, t1: t });
    if (stop < path.seconds) {
      // Where the robot was when the guard stopped it.
      const along = path.distanceAt(stop);
      pos = pointAlong(path, path.length > 0 ? along / path.length : 1);
    } else {
      pos = { ...path.end };
      heading = path.endHeadingDeg;
    }
    parkedOn = card.park && stop >= path.seconds - 1e-9 ? path.id : null;
  };

  /**
   * A row asking conditions fires the moment it is asked if any is answered true; while a command
   * runs alongside, answered true means "by the time it finishes" (the launch is what tips the
   * HIVE), so ✓ never looks faster than the command it waits on. Fork: SpinUp only starts the
   * wheels, so it makes nothing happen and a wait beside it is answered as if it ran alone.
   */
  const fireTime = (card: FirstOfCard, row: AutoRow, t0: number): number => {
    // Fork: CatchNectar only runs the intake; the human player's roll brings the NECTAR, and the
    // timing says when it is in (NectarIn). Without timing the robot's list times it, as before.
    const causes =
      !!card.alongside &&
      card.alongside !== "SpinUp" &&
      !(card.alongside === "CatchNectar" && timing);
    const alongEnd = causes
      ? t0 + alongsideSeconds(auto, card, timing, t0)
      : Infinity;
    if ("when" in row) {
      let soonest = Infinity;
      for (const name of row.when) {
        // Fork: Empty is "a LaunchAll finished since the wait began" (biobuzz LaunchCards), so a
        // wait with no LaunchAll alongside never sees it: it is a plain wait for its time limit.
        if (name === "Empty" && card.alongside !== "LaunchAll") continue;
        if (!answerFor(scenario, card, name)) continue;
        const at = Math.max(
          timing?.trueAt(name, t0, pos) ?? t0,
          causes ? alongEnd : t0,
        );
        soonest = Math.min(soonest, at);
      }
      return soonest;
    }
    return timeRowEndsAt(auto, card, row, t0, timing);
  };

  const whyRow = (card: FirstOfCard, row: AutoRow): string => {
    if (rowKind(row) === "when") {
      const first = (row as { when: string[] }).when.find((name) =>
        answerFor(scenario, card, name),
      );
      return `${first ?? "condition"} true`;
    }
    return describeRow(row);
  };

  /** The park from the spot the robot last arrived at, if that spot has one (biobuzz AutoKit.spotPark). */
  let spot: { park: PathCard; path: PathInfo } | null = null;

  /** Points a guard at the spot's park, else its own, and sets its deadline to match. */
  const parkFromHere = (guard: Guard) => {
    guard.park = spot?.park ?? guard.ownPark;
    guard.path = spot?.path ?? guard.ownPath;
    guard.deadline = AUTO_LENGTH_S - guardSeconds(guard.path);
  };

  /**
   * Fork: the robot stands on a park (it drove a park path to its end and has not driven since),
   * so no guard has anything left to do: not this block's, and not an outer one whose own park is
   * drawn from somewhere else (biobuzz AutoRegistry.parkedVolley: the guard adds no park after a
   * parked volley). Before 20 Nov 2026 only a guard whose park was that same path stood down, so
   * L-Clockwise's Auto-wide guard drove its catch park from LEFT_AUTO_HIVE after L had parked on
   * LEFT_AIMED_PARK: L jumped back across the field and its park shot was cut.
   */
  const standsOn = (_guard: Guard) => parkedOn !== null;

  const pendingDeadline = (guards: Guard[]): Guard | null => {
    if (goingFor) return null;
    let soonest: Guard | null = null;
    for (const guard of guards) {
      if (guard.parked || standsOn(guard)) continue;
      if (!soonest || guard.deadline < soonest.deadline) soonest = guard;
    }
    return soonest;
  };

  const passedGuard = (guards: Guard[]): Guard | null => {
    // The innermost guard whose deadline has passed parks the robot.
    if (goingFor) return null;
    for (let i = guards.length - 1; i >= 0; i--) {
      const guard = guards[i];
      if (!guard.parked && !standsOn(guard) && t >= guard.deadline - 1e-9)
        return guard;
    }
    return null;
  };

  const park = (guard: Guard) => {
    guard.parked = true;
    guardFired ??= { t, label: guard.label };
    note(
      `Endgame (${guard.label}): ${(AUTO_LENGTH_S - t).toFixed(1)} s left, ${guard.path.name} needs ${guardSeconds(guard.path).toFixed(1)} s → park now`,
      "guard",
      guard.park.id,
    );
    ran.add(guard.park.id);
    drive(guard.park, guard.path);
  };

  const runFirstOf = (card: FirstOfCard, guards: Guard[]): Signal => {
    const t0 = t;
    let winner = -1;
    let at = Infinity;
    card.rows.forEach((row, index) => {
      const fire = fireTime(card, row, t0);
      if (fire < at - 1e-9) {
        at = fire;
        winner = index;
      }
    });
    const label = card.label || "Wait";
    let limitAt: number | null = null;
    for (const row of card.rows) {
      if (!("when" in row)) {
        const end = timeRowEndsAt(auto, card, row, t0, timing);
        limitAt = limitAt === null ? end : Math.min(limitAt, end);
      }
    }
    const deadline = pendingDeadline(guards);
    if (deadline && deadline.deadline < at) {
      stay(Math.max(0, deadline.deadline - t0));
      waits.push({
        cardId: card.id,
        label,
        t0,
        t1: t,
        limitAt,
        ended: "guard",
        condition: null,
        branched: false,
        asks: card.rows.flatMap((row) => ("when" in row ? row.when : [])),
      });
      note(`${label}: cut short by the endgame guard`, "warn", card.id);
      return { abortTo: deadline };
    }
    if (winner < 0) {
      note(
        `${label}: no row can ever fire; the robot would wait here forever`,
        "warn",
        card.id,
      );
      stalled = true;
      return null;
    }
    // A launch alongside that the wait ends before its feed starts launches nothing.
    const unfed =
      !!card.alongside &&
      FEEDING_LAUNCHES.has(card.alongside) &&
      at < (timing?.feedStartsAt?.(card.alongside, t0) ?? t0) - 1e-9;
    if (card.alongside) {
      const along = alongsideSeconds(auto, card, timing, t0);
      launches.push({
        cardId: card.id,
        command: card.alongside,
        t0,
        t1: Math.min(at, t0 + along),
        ...(unfed ? { unfired: true as const } : {}),
      });
      note(`${label}: ${card.alongside} alongside`, "card", card.id);
      if (unfed)
        note(
          `${card.alongside}: the wait ends before the launcher is at speed; nothing launched`,
          "warn",
          card.id,
        );
      else if (at < t0 + along - 1e-9)
        note(
          `${card.alongside} stopped after ${(at - t0).toFixed(2)} s`,
          "event",
          card.id,
        );
    }
    stay(at - t0);
    const row = card.rows[winner];
    taken.set(card.id, winner);
    if (card.alongside) timing?.commandRan?.(card.alongside, t0, at, !unfed);
    let fired: string | null = null;
    if ("when" in row) {
      for (const name of row.when) {
        if (
          answerFor(scenario, card, name) &&
          fireTime(card, { ...row, when: [name] }, t0) <= at + 1e-9
        ) {
          fired ??= name;
          timing?.becameTrue?.(name, at);
        }
      }
    }
    waits.push({
      cardId: card.id,
      label,
      t0,
      t1: at,
      limitAt,
      ended: "when" in row ? "trigger" : "time",
      condition: fired,
      asks: card.rows.flatMap((r) => ("when" in r ? r.when : [])),
      branched: !("when" in row) && row.cards.length > 0,
    });
    const hasCards = card.rows.some((r) => r.cards.length > 0);
    note(
      hasCards
        ? `${label} → ${rowLabel(row)} (${whyRow(card, row)})`
        : `${label}: ${whyRow(card, row)}`,
      "row",
      card.id,
    );
    return runList(row.cards, guards, rowLabel(row));
  };

  /**
   * Fork: the drive card right before a PickFlower card lowers the stick over its last
   * LOWER_WITHIN_IN (biobuzz AutoKit pairs the two; FlowerPicker.approach), so the pick has no
   * stick pause. `prev` is the card before this one in its list, as the robot pairs them: a card in
   * between, or a block boundary, means no pairing. Returns when the stick went down on that
   * drive, or null when the pick does not follow a drive that ran.
   */
  const stickDownOnDriveBefore = (
    prev: AutoCard | undefined,
  ): number | null => {
    if (!prev || prev.kind !== "path") return null;
    const drove = drives[drives.length - 1];
    if (!drove || drove.cardId !== prev.id) return null;
    const path = catalog.byId.get(drove.pathId);
    if (!path) return null;
    if (path.length <= LOWER_WITHIN_IN) return drove.t0;
    return drove.t0 + timeAtFraction(path, 1 - LOWER_WITHIN_IN / path.length);
  };

  /**
   * Fork: the drive card right before a CELL check runs the check's volley's approach through the
   * check, while the check's trigger reads true (biobuzz AutoKit.CheckApproach). For a check on
   * the pick that fires from the FLOWER that lowers the stick on the drive in, as a drive right
   * before the pick itself does: 20245's R-Solo-3TIP run of 9 Dec 2026 (00-04-24) had it down
   * 0.93 s before its pick, drawn inside an "Always" wait, started. Returns the pick's card and
   * when the stick went down, or null: not such a check, no drive before it, or a trigger that
   * was not yet true where the stick would come down.
   */
  const stickDownThroughCheck = (
    card: FirstOfCard,
    prev: AutoCard | undefined,
  ): { cardId: string; at: number } | null => {
    const volley = volleyOf(card);
    if (!volley || volley.name !== PICK_LAUNCH_COMMAND) return null;
    const row = card.rows.find((r) => "when" in r);
    if (!row || !("when" in row)) return null;
    // Only a trigger that is true while something is so reads the same on the drive as in the wait.
    if (row.when.some((name) => SINCE_TRIGGERS.has(name))) return null;
    const at = stickDownOnDriveBefore(prev);
    if (at === null || fireTime(card, row, at) > at + 1e-9) return null;
    return { cardId: volley.id, at };
  };
  /** The pick the check being run got ready for on the drive in (stickDownThroughCheck). */
  let readiedPick: { cardId: string; at: number } | null = null;

  const runCard = (
    card: AutoCard,
    guards: Guard[],
    prev?: AutoCard,
  ): Signal => {
    ran.add(card.id);
    switch (card.kind) {
      case "action": {
        note(card.name || "(no action)", "card", card.id);
        const deadline = pendingDeadline(guards);
        // Fork: a GardenGather takes as long as its drive in and back (lib/simple/garden.ts).
        // Fork: its whole time from the timing (gardenGatherS), never past the step's limit.
        // Fork: a CornerGather is the same gather in a scoring-table corner (garden.ts CORNERS).
        const gathers =
          card.name === "GardenGather" || card.name === "CornerGather";
        const gatherTotal = gathers
          ? timing?.actionSeconds(card.name, t)
          : undefined;
        const gather = gathers
          ? gatherPlan(
              card.id,
              { ...pos, headingDeg: heading },
              t,
              gatherTotal === undefined
                ? undefined
                : Math.min(gatherTotal, card.timeoutS ?? DEFAULT_TIMEOUT_S),
              catalog.settings.rWidth / 2,
              card.name === "CornerGather" ? CORNERS : GARDENS,
            )
          : null;
        const busy = gather
          ? gather.seconds
          : commandSeconds(auto, card, timing, t);
        if (GRAB_COMMANDS.has(card.name)) {
          // Never cut, so not started unless its typical time and the park both fit; else the
          // guard parks now, from the spot the robot is on.
          if (
            deadline &&
            deadline.deadline < t + commandSeconds(auto, card, timing, t)
          ) {
            note(
              `${card.name}: not started, it and the park no longer fit`,
              "guard",
              card.id,
            );
            return { abortTo: deadline };
          }
        } else if (deadline && deadline.deadline < t + busy) {
          stay(Math.max(0, deadline.deadline - t));
          return { abortTo: deadline };
        }
        // Fork: a PickFlower is the robot's FlowerPicker (lib/simple/flowers.ts): square up onto
        // its FLOWER's line if needed, push and back out, in the command's own time. A pick the robot
        // would refuse just takes its time here; the builder marks it.
        const pick = FLOWER_PICKS.has(card.name)
          ? pickFrom(pos.x, pos.y, heading)
          : null;
        const stickDownAt = !pick
          ? null
          : readiedPick?.cardId === card.id
            ? readiedPick.at
            : stickDownOnDriveBefore(prev);
        if (gather) motions.push(...gather.motions);
        let atFlower: MotionRecord | undefined;
        if (pick?.ok) {
          if (stickDownAt !== null) {
            note(
              `Stick down on the drive in, ${LOWER_WITHIN_IN} in from its end (the pick's wait is over when it starts)`,
              "event",
              card.id,
              stickDownAt,
            );
          }
          const picture = pickMotions(
            card.id,
            { ...pos, headingDeg: heading },
            pick,
            t,
            busy,
            stickDownAt !== null,
            // The pick that fires from the FLOWER stays against it until its balls are out.
            card.name === PICK_LAUNCH_COMMAND ? PICK_LAUNCH_MOVES_S : null,
          );
          motions.push(...picture);
          // Its last three records are the push, the stay and the back-out.
          if (card.name === PICK_LAUNCH_COMMAND)
            atFlower = picture[picture.length - 2];
        }
        const unfired =
          FEEDING_LAUNCHES.has(card.name) && !launchFeeds(card, timing, t);
        if (unfired)
          note(
            `${card.name}: its ${busy.toFixed(2)} s limit passes before the launcher is at speed; nothing launched`,
            "warn",
            card.id,
          );
        stay(busy);
        const feedAt = FEEDING_LAUNCHES.has(card.name)
          ? timing?.feedStartsAt?.(card.name, t - busy)
          : undefined;
        actions.push({
          cardId: card.id,
          command: card.name,
          t0: t - busy,
          t1: t,
          ...(unfired ? { unfired: true as const } : {}),
          ...(feedAt !== undefined ? { feedAt } : {}),
          ...(atFlower && !unfired
            ? { fires: { t0: atFlower.t0, t1: atFlower.t1 } }
            : {}),
        });
        // A pick that squared up ends on the FLOWER's line, where its push started.
        if (pick?.ok && pick.squares) {
          pos = { x: pick.start.x, y: pick.start.y };
          heading = pick.start.headingDeg;
        }
        timing?.commandRan?.(card.name, t - busy, t, !unfired);
        if (goingFor === card.id) goingFor = null;
        return null;
      }
      case "path": {
        const path = catalog.byId.get(card.lineId);
        if (!path) {
          note("Path card with no path: skipped", "warn", card.id);
          return null;
        }
        // Fork: before it sets off, a drive asks the guard: can I get there and still park from
        // there? If not it does not start, and the guard parks now, from the spot the robot is
        // on (biobuzz AutoKit.path(label, path, seconds, ...)).
        const guard = guards[guards.length - 1];
        const parkId = auto.parkFrom?.[card.id];
        const spotPath = parkId ? catalog.byId.get(parkId) : undefined;
        if (guard && !guard.parked && !card.park && !goingFor) {
          const after = spotPath ?? guard.ownPath;
          if (
            t + parkSeconds(path.seconds) + guardSeconds(after) >
            AUTO_LENGTH_S + 1e-9
          ) {
            note(
              `${path.name}: not started, it and the park from there no longer fit`,
              "guard",
              card.id,
            );
            return { abortTo: guard };
          }
        }
        // Fork: with the TIP before the park, the park after the volley may not fit: AUTO ends
        // with the robot on its way (biobuzz AutoKit: the park is the last card, never refused).
        if (card.park && tipFirst && t + path.seconds > AUTO_LENGTH_S + 1e-9) {
          // AUTO ends on this park: no guard drives a park after it (before 11 Dec 2026 the guard
          // drove this same park again from its start, and the robot jumped back on the page).
          for (const watching of guards) watching.parked = true;
          if (t >= AUTO_LENGTH_S - 1e-9) {
            unparked = true;
            return null;
          }
          drive(card, path, AUTO_LENGTH_S - t);
          unparked = true;
          return null;
        }
        // The guard never cuts a path short (biobuzz AutoKit.guarded): a path it let start
        // runs to its end, and the check before the next card parks from there.
        drive(card, path);
        // Fork: arriving at a spot with its own park makes that every guard's park, with its own
        // time; arriving anywhere else, each guard's own again (types.ts parkFrom). The robot
        // remembers the spot whether or not a guard is watching (biobuzz AutoKit.spotPark), so a
        // block entered on that spot parks from it, not from where its own Park path starts.
        spot = spotPath
          ? {
              park: {
                id: `${card.id}#park`,
                kind: "path",
                lineId: spotPath.id,
                park: true,
              },
              path: spotPath,
            }
          : null;
        for (const watching of guards)
          if (!watching.parked) parkFromHere(watching);
        return null;
      }
      case "firstOf": {
        const outer = readiedPick;
        readiedPick = stickDownThroughCheck(card, prev);
        const signal = runFirstOf(card, guards);
        readiedPick = outer;
        if (goingFor === card.id) goingFor = null;
        return signal;
      }
      case "rejoin": {
        const own: PathCard = {
          id: card.id,
          kind: "path",
          lineId: card.lineId,
          park: false,
        };
        const tail = rejoinTail(auto.cards, card.target);
        // Joining a drive-through: drive on through the rest of its chain without stopping.
        const signal = tail?.through.length
          ? runChain([{ ...own, through: true }, ...tail.through], guards)
          : runCard(own, guards);
        if (signal) return signal;
        if (!tail) {
          note("Rejoin: its target stop is missing", "warn", card.id);
          return null;
        }
        if (++rejoins > MAX_REJOINS) {
          note("Rejoin: the routes loop; stopped", "warn", card.id);
          stalled = true;
          return null;
        }
        note(`Rejoin at ${pathName(tail.target.lineId)}`, "row", card.id);
        return runList(
          tail.list.slice(tail.index),
          guards,
          `Rejoined at ${pathName(tail.target.lineId)}`,
        );
      }
    }
  };

  const pathName = (lineId: string) => catalog.byId.get(lineId)?.name ?? lineId;
  let rejoins = 0;

  /** Drive a chain of paths as one: the robot passes the ends between them without stopping. */
  const runChain = (cards: PathCard[], guards: Guard[]): Signal => {
    if (cards.some((card) => !catalog.byId.get(card.lineId))) {
      for (const card of cards) {
        const signal = runCard(card, guards);
        if (signal) return signal;
      }
      return null;
    }
    cards.forEach((card) => ran.add(card.id));
    const chain = chainInfo(
      catalog,
      cards.map((card) => card.lineId),
    );
    // Driven as one path, so like one it is never cut short by the guard.
    const t0 = t;
    const stop = chain.seconds;
    for (const event of chain.travel) {
      if (event.startTime >= stop - 1e-9) break;
      const end = Math.min(event.endTime, stop);
      timeline.push({
        ...event,
        startTime: event.startTime + t0,
        endTime: end + t0,
        duration: end - event.startTime,
      });
    }
    for (const [i, card] of cards.entries()) {
      const path = catalog.byId.get(card.lineId)!;
      const at = chain.times.get(path.id) ?? { t0: 0, t1: 0 };
      if (at.t0 >= stop - 1e-9) break;
      note(
        `Drive ${path.name}${i < cards.length - 1 ? " · through" : ""}${card.park ? " · park" : ""}`,
        "card",
        card.id,
        t0 + at.t0,
      );
      drives.push({
        cardId: card.id,
        pathId: path.id,
        t0: t0 + at.t0,
        t1: t0 + Math.min(at.t1, stop),
      });
      if (at.t1 > stop + 1e-9) {
        const fraction = at.t1 > at.t0 ? (stop - at.t0) / (at.t1 - at.t0) : 1;
        pos = pointAlong(path, fraction);
      } else {
        pos = { ...path.end };
        heading = path.endHeadingDeg;
      }
    }
    t = t0 + stop;
    return null;
  };

  /** The drive-through chain starting at `list[index]`: that path and the ones it drives on into. */
  const chainFrom = (list: AutoCard[], index: number): PathCard[] => {
    const chain: PathCard[] = [];
    for (let i = index; i < list.length; i++) {
      const card = list[i];
      if (card.kind !== "path") break;
      chain.push(card);
      if (!card.through) break;
    }
    return chain;
  };

  /**
   * The volley a card is, if any: a feeding launch, or a CELL check (a wait whose one trigger row
   * starts with a feeding launch, with a time limit), which the robot's guard counts as its volley
   * (biobuzz AutoKit.checkPlan).
   */
  const volleyOf = (card: AutoCard): ActionCard | null => {
    if (card.kind === "action")
      return FEEDING_LAUNCHES.has(card.name) ? card : null;
    if (card.kind !== "firstOf" || card.alongside || card.choice) return null;
    const triggers = card.rows.filter((row) => "when" in row);
    const limited = card.rows.some((row) => "afterMs" in row);
    if (triggers.length !== 1 || !limited) return null;
    const first = triggers[0].cards[0];
    return first?.kind === "action" && FEEDING_LAUNCHES.has(first.name)
      ? first
      : null;
  };

  /**
   * Fork: biobuzz AutoKit.goForVolleyIfItFits, with Priority on the TIP: from `list[from]`, the
   * cards up to the next feeding launch in this list, at their planned times, then that volley:
   * when it ends by 30 s the guard goes for it (`goingFor`). A card with no planned time (a wait)
   * ends the look-ahead with no, as on the robot.
   */
  const goForVolleyIfItFits = (list: AutoCard[], from: number) => {
    let at = t;
    for (let i = from; i < list.length; i++) {
      const card = list[i];
      // A CELL check counts as its volley, as if the CELL were up at once (biobuzz
      // AutoKit.checkPlan); before 4 Dec 2026 the look-ahead stopped at it, so the preview parked
      // R-NoCross before its third volley, which the robot fires.
      const volley = volleyOf(card);
      if (volley) {
        const seconds = commandSeconds(auto, volley, timing, at);
        if (at + seconds <= AUTO_LENGTH_S + 1e-9) {
          goingFor = card.id;
          note(
            `Endgame: the next volley's last piece is out at ${(at + seconds).toFixed(1)} s: going for it, not parking (Priority: the TIP before the park)`,
            "guard",
            card.id,
          );
        }
        return;
      }
      if (card.kind === "action") {
        at += commandSeconds(auto, card, timing, at);
      } else if (card.kind === "path") {
        if (card.park) return;
        const path = catalog.byId.get(card.lineId);
        if (!path) return;
        at += parkSeconds(path.drawnSeconds ?? path.seconds);
      } else if (card.kind === "firstOf" && isPlainWait(card)) {
        const limits = card.rows.flatMap((row) =>
          "afterMs" in row ? [timeRowFiresAt(row, at)] : [],
        );
        if (!limits.length) return;
        at = Math.min(...limits);
      } else return;
    }
  };

  /**
   * Fork: biobuzz AutoKit.goForVolleyIfItFits with the park after the volley (BuiltAuto
   * parkAfterVolley, on): from `list[from]`, the cards up to the next volley at their planned
   * times (a drive's exported time, a command's typical time, a plain wait's earliest limit), then
   * that volley and the guard's own park with its margin. A CELL check (a wait whose one trigger
   * row starts with a launch, with a time limit) counts as its volley, even as the list's last
   * card; a card that cannot be timed ends the look-ahead with no answer. Returns why the robot
   * parks now, or null when it goes on.
   */
  const volleyLeavesNoPark = (
    list: AutoCard[],
    from: number,
    guard: Guard,
  ): string | null => {
    const now = t;
    let at = t;
    const last = list[list.length - 1];
    const end =
      last && last.kind === "firstOf" && volleyOf(last)
        ? list.length
        : list.length - 1;
    for (let i = from; i < end; i++) {
      const card = list[i];
      const volley = volleyOf(card);
      if (volley) {
        const volleyS = commandSeconds(auto, volley, timing, at);
        const parkS = parkSeconds(
          guard.ownPath.drawnSeconds ?? guard.ownPath.seconds,
        );
        const parkedAt = at + volleyS + parkS + GUARD_MARGIN_S;
        return parkedAt > AUTO_LENGTH_S + 1e-9
          ? `${(at - now).toFixed(1)} s of cards to the next volley, the volley (${volleyS.toFixed(1)} s) and the park (${parkS.toFixed(1)} s + ${GUARD_MARGIN_S.toFixed(1)} s margin) end at ${parkedAt.toFixed(1)} s`
          : null;
      }
      if (card.kind === "action") {
        at += commandSeconds(auto, card, timing, at);
      } else if (card.kind === "path") {
        if (card.park) return null;
        const path = catalog.byId.get(card.lineId);
        if (!path) return null;
        at += parkSeconds(path.drawnSeconds ?? path.seconds);
      } else if (card.kind === "firstOf" && isPlainWait(card)) {
        const limits = card.rows.flatMap((row) =>
          "afterMs" in row ? [timeRowFiresAt(row, at)] : [],
        );
        if (!limits.length) return null;
        at = Math.min(...limits);
      } else return null;
    }
    return null;
  };

  const runList = (list: AutoCard[], outer: Guard[], label: string): Signal => {
    const parkCard = parkCardOf(list);
    const parkPath = parkCard ? catalog.byId.get(parkCard.lineId) : undefined;
    // Fork: a builder Auto's list with no park of its own that ends in a wait that parks is
    // guarded by that wait's park, as the export guards it.
    const waitLine = !parkCard && builderAuto ? waitParkLine(auto, list) : null;
    const waitPath = waitLine ? catalog.byId.get(waitLine) : undefined;
    const waitCard: PathCard | null =
      waitLine && waitPath
        ? {
            id: `guard:${label}:${waitLine}`,
            kind: "path",
            lineId: waitLine,
            park: true,
          }
        : null;
    const own: Guard | null =
      waitCard && waitPath
        ? {
            deadline: AUTO_LENGTH_S - guardSeconds(waitPath),
            park: waitCard,
            path: waitPath,
            ownPark: waitCard,
            ownPath: waitPath,
            label,
            parked: false,
          }
        : parkCard && parkPath
          ? {
              deadline: AUTO_LENGTH_S - guardSeconds(parkPath),
              park: parkCard,
              path: parkPath,
              ownPark: parkCard,
              ownPath: parkPath,
              label,
              parked: false,
            }
          : null;
    // A block entered on a spot with its own park parks from it until the robot drives away
    // (biobuzz AutoKit.guarded: watchFromHere).
    if (own) parkFromHere(own);
    const guards = own ? [...outer, own] : outer;

    for (let i = 0; i < list.length; i++) {
      const card = list[i];
      if (stalled) return null;
      if (card === parkCard && own) {
        own.parked = true;
        const signal = runCard(card, outer);
        if (signal) return signal;
        continue;
      }
      if (tipFirst && !goingFor) goForVolleyIfItFits(list, i);
      // Fork: the park after the volley (biobuzz AutoKit.advance): a trip toward a volley that
      // would leave no time to park is not begun; the guard parks now instead.
      const watching = own ?? guards[guards.length - 1];
      if (!tipFirst && watching && !watching.parked && i < list.length - 1) {
        const why = volleyLeavesNoPark(list, i, watching);
        if (why) {
          note(
            `${label}: ${why}: no time to park after it, parking now`,
            "guard",
            card.id,
          );
          if (watching === own) {
            park(own);
            return null;
          }
          return { abortTo: watching };
        }
      }
      const due = passedGuard(guards);
      if (due) {
        if (due === own) {
          park(own);
          return null;
        }
        return { abortTo: due };
      }
      const chain =
        card.kind === "path" && card.through ? chainFrom(list, i) : [];
      if (chain.length > 1) i += chain.length - 1;
      if (chain.length > 1 && own && chain.includes(parkCard!))
        own.parked = true;
      const signal =
        chain.length > 1
          ? runChain(chain, own?.parked ? outer : guards)
          : runCard(card, guards, list[i - 1]);
      if (signal) {
        if (signal.abortTo === own && own) {
          park(own);
          return null;
        }
        return signal;
      }
    }
    return null;
  };

  note("Auto start", "end");
  runList(auto.cards, [], "Auto");
  note(
    stalled
      ? "Stopped: a wait can never finish"
      : unparked
        ? "AUTO over on the way to the park: not parked (Priority: the TIP before the park)"
        : t <= AUTO_LENGTH_S
          ? `Done · ${(AUTO_LENGTH_S - t).toFixed(1)} s spare`
          : `Over the 30 s Auto by ${(t - AUTO_LENGTH_S).toFixed(1)} s`,
    t <= AUTO_LENGTH_S && !stalled ? "end" : "warn",
  );
  log.sort((a, b) => a.t - b.t);
  return {
    timeline,
    log,
    endTime: t,
    ran,
    taken,
    drives,
    motions,
    launches,
    actions,
    waits,
    guard: guardFired,
    stalled,
    unparked,
  };
}

/** The robot's pose during a preview motion that is not a project path (a pick's or a gather's), else null. */
export function motionPoseAt(
  preview: PreviewResult,
  time: number,
): { x: number; y: number; headingDeg: number } | null {
  for (const record of preview.motions) {
    if (time >= record.t0 - 1e-9 && time <= record.t1 + 1e-9) {
      return poseAlong(
        record.motion,
        record.motion.distanceAt(time - record.t0),
      );
    }
  }
  return null;
}

// --- worst case -------------------------------------------------------------

/**
 * Worst-case timing: every wait runs until its time row fires (the robot's
 * conditions never help), and each decision may take any row that can fire.
 */
export interface WorstCase {
  /** The Auto's latest possible end time. */
  total: number;
  /** Decision id → per row: the latest end of the Auto when that row is taken (null: can never fire). */
  rows: Map<string, (number | null)[]>;
}

function waitLimit(auto: AutoSection, card: FirstOfCard, t0: number): number {
  let limit = Infinity;
  for (const row of card.rows) {
    if ("afterMs" in row)
      limit = Math.min(limit, timeRowEndsAt(auto, card, row, t0));
  }
  return limit;
}

export function worstCase(auto: AutoSection, catalog: PathCatalog): WorstCase {
  const rows = new Map<string, (number | null)[]>();
  const record = (
    id: string,
    index: number,
    count: number,
    value: number | null,
  ) => {
    const list = rows.get(id) ?? new Array<number | null>(count).fill(null);
    const current = list[index];
    if (value !== null && (current === null || value > current))
      list[index] = value;
    rows.set(id, list);
  };

  // Every duration here is a fixed number of seconds, so whatever follows a card
  // ends a fixed time after it starts: starting later only shifts it. Each
  // decision therefore works out the cards after it once, from the latest any of
  // its rows reaches them, instead of once per row and per combination of the
  // decisions before it (that is 2^n for n two-row waits in a row, and froze the
  // page for an Auto with twenty). `recording` is off for the pass that only
  // finds that latest time, so the table keeps each row's true worst end.
  const endOf = (
    list: AutoCard[],
    start: number,
    index: number,
    rest: (t: number) => number,
    rejoins: number,
    recording: boolean,
  ): number => {
    let t = start;
    for (let i = index; i < list.length; i++) {
      const card = list[i];
      if (card.kind === "action") t += commandSeconds(auto, card);
      else if (card.kind === "path") {
        // A drive-through chain is one drive.
        const ids = [card.lineId];
        let j = i;
        while (
          list[j]?.kind === "path" &&
          (list[j] as { through?: boolean }).through &&
          list[j + 1]?.kind === "path"
        ) {
          j++;
          ids.push((list[j] as { lineId: string }).lineId);
        }
        t +=
          ids.length > 1
            ? chainInfo(catalog, ids).seconds
            : (catalog.byId.get(card.lineId)?.seconds ?? 0);
        i = j;
      } else if (card.kind === "rejoin") {
        const tail = rejoinTail(auto.cards, card.target);
        t += tail?.through.length
          ? chainInfo(catalog, [
              card.lineId,
              ...tail.through.map((c) => c.lineId),
            ]).seconds
          : (catalog.byId.get(card.lineId)?.seconds ?? 0);
        if (!tail || rejoins + 1 > MAX_REJOINS) return rest(t);
        return endOf(
          tail.list,
          t,
          tail.index,
          (x) => x,
          rejoins + 1,
          recording,
        );
      } else {
        const limit = waitLimit(auto, card, t);
        if (!Number.isFinite(limit)) return Infinity;
        // The trigger may fire as late as the limit; a time row later than the
        // earliest one never wins (null).
        const times = card.rows.map((row) => {
          const time =
            "afterMs" in row ? timeRowEndsAt(auto, card, row, t) : limit;
          return time > limit + 1e-9 ? null : time;
        });
        // The latest any row comes back to the cards after this one…
        let latest = -Infinity;
        times.forEach((time, k) => {
          if (time === null) return;
          const fallsThrough = (x: number) => {
            latest = Math.max(latest, x);
            return x;
          };
          endOf(card.rows[k].cards, time, 0, fallsThrough, rejoins, false);
        });
        // …so those cards are worked out once, from there.
        const afterwards =
          latest === -Infinity
            ? 0
            : endOf(list, latest, i + 1, rest, rejoins, recording) - latest;
        let worst = -Infinity;
        times.forEach((time, k) => {
          if (time === null) {
            if (recording) record(card.id, k, card.rows.length, null);
            return;
          }
          const end = endOf(
            card.rows[k].cards,
            time,
            0,
            (x) => x + afterwards,
            rejoins,
            recording,
          );
          if (recording) record(card.id, k, card.rows.length, end);
          worst = Math.max(worst, end);
        });
        return worst;
      }
    }
    return rest(t);
  };

  const total = endOf(auto.cards, 0, 0, (t) => t, 0, true);
  return { total, rows };
}
