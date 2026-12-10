/**
 * Typical timing for the preview: a few facts about how the robot and the HIVE behave (how long a
 * volley takes, how soon a TIP follows it, how soon a FLOWER pick fills the intake), so a wait in
 * the preview ends when it typically would instead of the moment it is asked.
 *
 * The facts describe the world, not one Auto: they live in one file the team edits,
 * `TeamCode/autos/timing.json` in biobuzz, never in a `.pp`. A `.pp` says what the robot does
 * (paths, cards, and how long each wait may last); this says how the world behaves. Nothing here
 * changes what the robot does or what the exporter writes.
 *
 * TIPs come from the Autos themselves: every volley (a Launch all step, or a wait with LaunchAll
 * alongside) that ends while the HIVE is settled lands `volleyLoad` in the raised CELL. Once that CELL holds `tipLoad`
 * (the one raised at the start begins with `startLoad`, its 3 NECTAR), the HIVE starts to swing
 * `tipStartS` after the volley ends and settles the other way `tipSwingS` later; the CELL it raises
 * starts empty. With several Autos on the field together their volleys share one HIVE, so
 * the left robot's "our CELL up" waits on the right robot's volley. `CellUp` (the simple builder's
 * wait) is the CELL at the robot's end of the field, as on the robot.
 */
import type { PreviewTiming } from "../auto/simulate";
import { FIELD_SIZE } from "../../config/defaults";
import {
  NECTAR_RELEASE,
  NECTAR_ROLL_AFTER_CALL_S,
  NECTAR_ROLL_SPEED,
} from "../match/nectarField";

/** One fact the team estimates, then measures. */
export interface TimingFact {
  id: string;
  /** What it is, in plain words. */
  label: string;
  /** What in an Auto it times. */
  times: string;
  /**
   * The value before the team's file sets one: the simulator's, which the tests' fixture Autos were
   * run with. The current robot's values are in the team's `timing.json`.
   */
  fallback: number;
  /** Negative allowed (a TIP can start before the last piece lands). */
  allowNegative?: boolean;
  /** "s" (seconds, the default), "POLLEN" (weight, in POLLEN) or "×" (a factor). */
  unit?: "s" | "POLLEN" | "×";
  /** The range the breakpoint search looks in. */
  range: [number, number];
}

export const FACTS: TimingFact[] = [
  {
    id: "spinUpS",
    label: "Launcher from rest to launch speed",
    times:
      "how long the first LaunchAll waits after SpinUp (SpinUp itself finishes at once; the wheels come up while the robot drives)",
    fallback: 0.1,
    range: [0, 3],
  },
  {
    id: "volleyS",
    label: "LaunchAll with the launcher at speed: settle, then the set feed",
    times: "LaunchAll (and Empty once it ends)",
    fallback: 0.8,
    range: [0, 8],
  },
  {
    id: "tipStartS",
    label: "Volley ends → HIVE starts to swing (flight + landing)",
    times: "Tip; negative if it starts before the last shot",
    fallback: 0.6,
    range: [-2, 3],
    allowNegative: true,
  },
  {
    id: "tipSwingS",
    label: "HIVE swing, start → other CELL settled up",
    times: "LeftCellUp / RightCellUp",
    fallback: 0.7,
    range: [0, 4],
  },
  {
    id: "intakeFullS",
    label: "Intake full in a FLOWER pick: push starts → full",
    times:
      "IntakeFull, from the start of the wait; full stays full until a volley",
    fallback: 1.5,
    range: [0, 6],
  },
  {
    id: "pickFlowerS",
    label: "FLOWER pick, the whole step: square up, push, dwell and back out",
    times:
      "PickFlower; never past the step's own time limit, which ends it on the robot too",
    fallback: 4.0,
    range: [1.5, 8],
  },
  {
    id: "gardenGatherS",
    label: "GARDEN gather, the whole step: drive in, gather and drive back",
    times:
      "GardenGather; never past the step's own time limit. The preview keeps the drives in and back and gives the rest to the gather",
    fallback: 5.0,
    range: [2, 9],
  },
  {
    id: "tipLoad",
    label: "Weight that TIPs an empty raised CELL",
    times: "how many volleys a TIP needs",
    fallback: 8,
    range: [4, 16],
    unit: "POLLEN",
  },
  {
    id: "startLoad",
    label: "Weight already in the CELL raised at the start (3 NECTAR)",
    times: "TIP 1: the 3rd POLLEN tips it",
    fallback: 5,
    range: [0, 10],
    unit: "POLLEN",
  },
  {
    id: "volleyLoad",
    label: "Weight one volley lands in the CELL (4 POLLEN, less for misses)",
    times: "how much each volley adds",
    fallback: 4,
    range: [1, 8],
    unit: "POLLEN",
  },
  {
    id: "driveSpeed",
    label: "Driving speed, against the paths' planned speed",
    times: "every path (1 = as planned, 0.8 = 20% slower)",
    fallback: 1,
    unit: "×",
    range: [0.5, 1.5],
  },
];

/**
 * The facts that belong to one robot (how it drives, launches and intakes, and how many of its
 * shots land); the rest are the HIVE's, shared by every robot on the field.
 */
export const ROBOT_FACTS: readonly string[] = [
  "driveSpeed",
  "spinUpS",
  "volleyS",
  "intakeFullS",
  "volleyLoad",
  "pickFlowerS",
  "gardenGatherS",
];

/** The command whose run is a volley. */
export const VOLLEY_COMMAND = "LaunchAll";
/**
 * The volley fired from a park spot with the turret aimed (biobuzz LaunchAllAimed, AimedVolley,
 * after the park card, behind a CELL check): the same feed as a LaunchAll, so the same weight in the
 * CELL and the same time.
 */
export const AIMED_VOLLEY_COMMAND = "LaunchAllAimed";
/** The FLOWER pick and the GARDEN gather, timed by `pickFlowerS` and `gardenGatherS`. */
export const PICK_COMMAND = "PickFlower";
/**
 * Pick flower and launch (biobuzz FlowerVolley, the PickFlowerLaunch card): the robot fires its
 * load from against the FLOWER while the stick and intake bring the FLOWER's four in behind it,
 * so one step lands two volleys' worth. Its time is the push in and the back-out
 * (PICK_LAUNCH_MOVES_S, half each) and two volleys' feeds; an estimate until the robot has run it.
 * Between the two moves it stays against the FLOWER, and its feed starts there, not on the push.
 */
export const PICK_LAUNCH_COMMAND = "PickFlowerLaunch";
export const PICK_LAUNCH_MOVES_S = 1.0;
/** How many volleys' worth of pieces a command's run lands in the raised CELL; 0 for a command that launches nothing. */
export function volleysIn(command: string): number {
  if (command === VOLLEY_COMMAND || command === AIMED_VOLLEY_COMMAND) return 1;
  if (command === PICK_LAUNCH_COMMAND) return 2;
  return 0;
}
/**
 * One-ball launches (biobuzz LaunchCards: LaunchOne, and LaunchOneAimed, the human player's
 * NECTAR fired with the turret, 28 Nov 2026). Each lands one piece in the raised CELL, not a
 * volley's worth.
 */
export const ONE_SHOT_COMMANDS: ReadonlySet<string> = new Set([
  "LaunchOne",
  "LaunchOneAimed",
]);
/**
 * A NECTAR's weight toward a TIP in POLLEN (biobuzz doc/human-player-playbook.md: 1.65), the unit
 * `volleyLoad` and `tipLoad` count in. LaunchOneAimed is the NECTAR's shot, so it lands this.
 */
export const NECTAR_WEIGHT = 1.65;
/** What one run of a one-ball launch lands in the raised CELL, in POLLEN-weights; 0 for any other command. */
export function oneShotWeight(command: string): number {
  if (command === "LaunchOneAimed") return NECTAR_WEIGHT;
  return ONE_SHOT_COMMANDS.has(command) ? 1 : 0;
}
export const GATHER_COMMAND = "GardenGather";
/** The command that starts the launcher and finishes at once (biobuzz LaunchCards.spinUp). */
export const SPIN_UP_COMMAND = "SpinUp";
/** Fork: biobuzz's command that calls for the human player's NECTAR (the light), as the robot turns to the zone. */
export const NECTAR_CALL_COMMAND = "CallNectar";
/** Fork: biobuzz's one-piece aimed shot, which fires the NECTAR the lane holds. */
export const NECTAR_SHOT_COMMAND = "LaunchOneAimed";
/** Fork: biobuzz's trigger "our NECTAR is in the lane". */
export const NECTAR_IN_CONDITION = "NectarIn";

export type TimingValues = Record<string, number>;

/** One fact as the team's file has it. */
export interface TeamFact {
  value: number;
  /** Where the number came from: "sim", "estimate", "measured". */
  source?: string;
  note?: string;
}

/** `TeamCode/autos/timing.json`. */
export interface TimingFile {
  version: 1;
  facts: Record<string, TeamFact>;
  /**
   * Fork: each robot's own facts (ROBOT_FACTS only) as biobuzz's Java simulator ran it, by design
   * name ("19429", "20245"), written by biobuzz `tools/sim-timing/sim_timing.py` (4 Dec 2026). The
   * preview runs an Auto with its robot's, so its volleys, picks and gathers take the simulator's
   * time for that robot, not one shared guess.
   */
  robots?: Record<string, Record<string, TeamFact>>;
  /** Fork: the design each Auto was simulated as, by Auto name (`r-no-cross`). */
  autos?: Record<string, string>;
  /**
   * Fork: what differs by Auto rather than by robot (where its FLOWER and GARDEN are): its FLOWER
   * pick and GARDEN gather as the simulator ran them on its own design, by Auto name.
   */
  autoFacts?: Record<string, Record<string, TeamFact>>;
}

/**
 * Fork: the simulator's facts for `autoName`: its robot's (the file's `autos` and `robots`), then
 * its own (`autoFacts`) over them; undefined when the file has none for it.
 */
export function simRobotFacts(
  file: TimingFile | null | undefined,
  autoName: string,
): Partial<TimingValues> | undefined {
  const design = file?.autos?.[autoName];
  const robot = design ? file?.robots?.[design] : undefined;
  const own = file?.autoFacts?.[autoName];
  if (!robot && !own) return undefined;
  const out: Partial<TimingValues> = {};
  for (const [id, fact] of Object.entries({ ...robot, ...own }))
    out[id] = fact.value;
  return out;
}

export function fallbackValues(): TimingValues {
  return Object.fromEntries(FACTS.map((f) => [f.id, f.fallback]));
}

/** A usable number for `fact`, else null. */
export function cleanValue(fact: TimingFact, raw: unknown): number | null {
  const n = typeof raw === "string" && raw.trim() !== "" ? Number(raw) : raw;
  if (typeof n !== "number" || !Number.isFinite(n) || Math.abs(n) > 60)
    return null;
  if (n < 0 && !fact.allowNegative) return null;
  if (n <= 0 && (fact.unit === "×" || fact.id === "tipLoad")) return null;
  return n;
}

/** Reads timing.json: the facts it knows, each checked; unknown or bad entries are dropped. */
export function parseTimingFile(text: string): TimingFile {
  const data = JSON.parse(text);
  const raw =
    data &&
    typeof data === "object" &&
    data.facts &&
    typeof data.facts === "object"
      ? data.facts
      : {};
  const facts: Record<string, TeamFact> = {};
  for (const fact of FACTS) {
    const entry = raw[fact.id];
    const value = cleanValue(
      fact,
      entry && typeof entry === "object" ? entry.value : entry,
    );
    if (value === null) continue;
    facts[fact.id] = {
      value,
      source: typeof entry?.source === "string" ? entry.source : undefined,
      note: typeof entry?.note === "string" ? entry.note : undefined,
    };
  }
  // Fork: each robot's and each Auto's own facts, and the Autos' designs (see TimingFile.robots).
  const robots = robotSections(data?.robots);
  const autoFacts = robotSections(data?.autoFacts);
  const autos: Record<string, string> = {};
  if (data?.autos && typeof data.autos === "object") {
    for (const [name, design] of Object.entries(
      data.autos as Record<string, unknown>,
    ))
      if (typeof design === "string") autos[name] = design;
  }
  return {
    version: 1,
    facts,
    ...(Object.keys(robots).length ? { robots } : {}),
    ...(Object.keys(autos).length ? { autos } : {}),
    ...(Object.keys(autoFacts).length ? { autoFacts } : {}),
  };
}

/** Fork: a section of facts by robot or by Auto, ROBOT_FACTS only, each checked. */
function robotSections(raw: unknown): Record<string, Record<string, TeamFact>> {
  const robots: Record<string, Record<string, TeamFact>> = {};
  if (raw && typeof raw === "object") {
    for (const [design, rawFacts] of Object.entries(
      raw as Record<string, unknown>,
    )) {
      if (!rawFacts || typeof rawFacts !== "object") continue;
      const own: Record<string, TeamFact> = {};
      for (const fact of FACTS) {
        if (!ROBOT_FACTS.includes(fact.id)) continue;
        const entry = (rawFacts as Record<string, unknown>)[fact.id] as
          { value?: unknown; source?: unknown; note?: unknown } | undefined;
        const value = cleanValue(
          fact,
          entry && typeof entry === "object" ? entry.value : entry,
        );
        if (value === null) continue;
        own[fact.id] = {
          value,
          source: typeof entry?.source === "string" ? entry.source : undefined,
          note: typeof entry?.note === "string" ? entry.note : undefined,
        };
      }
      if (Object.keys(own).length) robots[design] = own;
    }
  }
  return robots;
}

/** The file for `values`, keeping the team file's notes and marking changed values as estimates. */
export function timingFileText(
  values: TimingValues,
  team: TimingFile | null,
): string {
  const facts: Record<string, TeamFact> = {};
  for (const fact of FACTS) {
    const before = team?.facts[fact.id];
    const value = values[fact.id] ?? fact.fallback;
    const changed = !before || Math.abs(before.value - value) > 1e-9;
    facts[fact.id] = {
      value,
      source: changed ? "estimate" : before?.source,
      ...(before?.note ? { note: before.note } : {}),
    };
  }
  // Fork: the simulator's per-robot sections are kept as the team's file has them.
  const kept = {
    ...(team?.robots ? { robots: team.robots } : {}),
    ...(team?.autos ? { autos: team.autos } : {}),
    ...(team?.autoFacts ? { autoFacts: team.autoFacts } : {}),
  };
  return JSON.stringify({ version: 1, facts, ...kept }, null, 2) + "\n";
}

/** One TIP: the HIVE leaves its stop at `start` and settles the other way at `settled`. */
export interface Tip {
  start: number;
  settled: number;
  /**
   * When the volley that TIPs it ends, its last piece out (the counted feed ends just after the
   * last ball). Unset for a TIP nothing on the field caused (an Auto alone, waiting on its partner).
   */
  lastBall?: number;
  /**
   * Set for the partner's TIP an Auto previewed alone takes to come (together.ts tipsCome): when
   * the wait that assumed it started, which is when its stand-in volley lands.
   */
  assumedAt?: number;
}

/**
 * The team's rule for a TIP that counts as AUTO (mentor, 19 Nov 2026): every ball for it has left
 * by 30 s, and it settles by 38 s (manual §10.5 B counts a TIP that completes in the transition as
 * AUTO). A TIP that settles after 30 s is shown as AUTO, not dropped.
 */
export const AUTO_TIP_LAST_BALL_S = 30;
export const AUTO_TIP_SETTLED_S = 38;

/** Whether a TIP counts as AUTO under the team's rule. */
export function countsInAuto(tip: Tip): boolean {
  return (
    (tip.lastBall ?? tip.start) <= AUTO_TIP_LAST_BALL_S + 1e-9 &&
    tip.settled <= AUTO_TIP_SETTLED_S + 1e-9
  );
}

/** A volley on the field's clock: when it ended, and which robot (its index in the entries) fired it. */
export interface Volley {
  t: number;
  robot: number;
  /** What it lands in the raised CELL, when its robot's differs from `volleyLoad`. */
  load?: number;
  /** How many volleys' worth it is, when not one (a Pick flower and launch is two). */
  volleys?: number;
  /** Fork: how many of its pieces are the human player's NECTAR (LaunchOneAimed: 1), drawn as NECTAR. */
  nectar?: number;
  /**
   * The stand-in for the partner's volley an Auto previewed alone takes to come (together.ts
   * tipsCome): it lands whatever the raised CELL still needs to TIP.
   */
  assumed?: boolean;
}

/** What one volley did to the HIVE. */
export interface VolleyEffect extends Volley {
  /** False when it landed mid-swing, or missed (`missed`), so its pieces did not count. */
  counted: boolean;
  /**
   * Fork: the TIP (index in `tips`, counting it as if it came) this volley would have started but
   * missed, because the Match view's what-if says that TIP misses this try (see {@link tipMisses}).
   */
  missed?: number;
  /** Weight in the raised CELL just after it landed (before the TIP it may start). */
  load: number;
  /** The TIP it started, by index in `tips`, or null. */
  tip: number | null;
  /**
   * Fork: the TIP (index in `tips`) whose CELL it landed in after that TIP's volley and before its
   * swing began: the CELL was still up, so its pieces count there (a NECTAR fired during the TIP
   * lag scores) and add nothing to the CELL raised next.
   */
  intoTip?: number;
}

/** A TIP and the volley that started it (index in `volleys`). */
export interface CausedTip extends Tip {
  cause: number;
}

/**
 * Fork: the Match view's TIP what-ifs ride in the facts as `tip<n>Misses`: how many of the volleys
 * that would start TIP n (1-based) miss before one TIPs it. 0 (unset): the first one does; 1: it
 * comes on the retry; Infinity: it never comes. A missed volley's pieces do not land, so the CELL
 * stays where it was and every wait reads the HIVE as it really would be.
 */
export function tipMissesKey(tip: number): string {
  return `tip${tip}Misses`;
}

/** How many tries TIP `tip` (1-based) misses in `values` (0 unless the Match view says). */
export function tipMisses(values: TimingValues, tip: number): number {
  const v = values[tipMissesKey(tip)];
  return typeof v === "number" && v > 0 ? v : 0;
}

/**
 * The HIVE over the Auto: each volley ending on a settled HIVE adds to the raised CELL, and the one
 * that brings it to `tipLoad` TIPs it, unless the Match view says that try misses
 * ({@link tipMisses}). Volleys come back sorted by time.
 */
export function hiveHistory(
  volleys: Volley[],
  values: TimingValues,
): { volleys: VolleyEffect[]; tips: CausedTip[] } {
  const tips: CausedTip[] = [];
  const effects: VolleyEffect[] = [];
  let settledAt = -Infinity;
  let load = values.startLoad;
  /** Tries the next TIP has missed so far. */
  let missed = 0;
  for (const volley of [...volleys].sort((a, b) => a.t - b.t)) {
    if (volley.t < settledAt - 1e-9) {
      const last = tips[tips.length - 1];
      if (volley.t < last.start - 1e-9) {
        // Before the swing (the TIP lag): the tipping CELL is still up and takes the pieces.
        const before = effects
          .filter((e, i) => i === last.cause || e.intoTip === tips.length - 1)
          .pop()!.load;
        effects.push({
          ...volley,
          counted: true,
          load:
            before + (volley.load ?? values.volleyLoad) * (volley.volleys ?? 1),
          tip: null,
          intoTip: tips.length - 1,
        });
        continue;
      }
      // Mid-swing: the pieces do not count.
      effects.push({ ...volley, counted: false, load, tip: null });
      continue;
    }
    const landed = volley.assumed
      ? Math.max(0, values.tipLoad - load)
      : (volley.load ?? values.volleyLoad) * (volley.volleys ?? 1);
    if (
      !volley.assumed &&
      load + landed >= values.tipLoad - 1e-9 &&
      missed < tipMisses(values, tips.length + 1)
    ) {
      // This try at the TIP misses: its pieces do not land.
      missed += 1;
      effects.push({
        ...volley,
        counted: false,
        load,
        tip: null,
        missed: tips.length,
      });
      continue;
    }
    load += landed;
    const effect: VolleyEffect = { ...volley, counted: true, load, tip: null };
    effects.push(effect);
    if (load < values.tipLoad - 1e-9) continue;
    load = 0;
    missed = 0;
    const start = Math.max(0, volley.t + values.tipStartS);
    const settled = start + Math.max(0, values.tipSwingS);
    effect.tip = tips.length;
    tips.push({
      start,
      settled,
      ...(volley.assumed ? { assumedAt: volley.t } : { lastBall: volley.t }),
      cause: effects.length - 1,
    });
    settledAt = settled;
  }
  return { volleys: effects, tips };
}

/**
 * The TIPs a set of volley end times makes: each volley ending on a settled HIVE adds to the raised
 * CELL, and the one that brings it to `tipLoad` TIPs it.
 */
export function tipsFrom(
  volleyEnds: number[],
  values: TimingValues,
): Pick<Tip, "start" | "settled" | "lastBall">[] {
  return hiveHistory(
    volleyEnds.map((t) => ({ t, robot: 0 })),
    values,
  ).tips.map(({ start, settled, lastBall }) => ({ start, settled, lastBall }));
}

/**
 * Whether a robot at `y` (Pedro frame, inches) is aimed at its LEFT CELL with the turret at home:
 * the CELL at its end of the field. The Visualizer draws RED, whose LEFT is the scoring end, past
 * the field's centre (biobuzz `AutoRegistration.aimedLeft`).
 */
export function aimedLeft(y: number): boolean {
  return y >= FIELD_SIZE / 2;
}

/** Which CELL is settled up at `t`, counting TIPs; null while one swings. The match starts right up. */
export function cellUpAt(tips: Tip[], t: number): "right" | "left" | null {
  let done = 0;
  for (const tip of tips) {
    if (t >= tip.settled - 1e-9) done += 1;
    else if (t >= tip.start - 1e-9) return null;
  }
  return done % 2 === 0 ? "right" : "left";
}

/** The first time at or after t0 the given CELL is settled up (Infinity: never). */
function cellUpFrom(tips: Tip[], t0: number, cell: "right" | "left"): number {
  const candidates = [
    t0,
    ...tips.map((tip) => tip.settled).filter((s) => s > t0),
  ];
  for (const t of candidates) if (cellUpAt(tips, t) === cell) return t;
  return Infinity;
}

/**
 * Conditions that mean "a CELL tipped". `Tip` is the camera's; the others are the tracker's, and
 * `CellUp` is the CELL the robot is aimed at (the simple builder's one wait). `CellLastSeenUp` is
 * biobuzz's check where the robot faces away from the HIVE (a NECTAR catch spot): the same CELL,
 * last seen up and not seen tipping since. The preview's camera sees the HIVE from anywhere, so
 * there it reads as `CellUp`.
 */
export const TIP_CONDITIONS = [
  "Tip",
  "LeftCellUp",
  "RightCellUp",
  "CellUp",
  "CellLastSeenUp",
];

/**
 * The preview's answers for one robot, for these values and TIPs. It keeps that robot's state (is
 * the intake full? since when has the launcher spun?), so make one per robot per preview.
 */
export function previewTiming(
  values: TimingValues,
  tips: Tip[],
): PreviewTiming {
  // The robot starts with its preloads: full.
  let full = true;
  // When the launcher was first asked to spin (SpinUp or a LaunchAll); it is left spinning after.
  let spunAt: number | null = null;
  // Fork: the human player's NECTAR, as this robot sees it (see `nectarInAt`).
  /** When each of the robot's CallNectar ended. */
  const calls: number[] = [];
  /** When the feed of each volley the robot fired began. */
  const feeds: number[] = [];
  /** The TIPs (index in `tips`) whose NECTAR this robot has taken in. */
  const taken = new Set<number>();
  /** When the NECTAR now in the lane came in; null when none is. */
  let heldNectar: number | null = null;
  /** Fork: the volley that just ended (its end and its feed start), for a CallNectar right after it. */
  let lastVolley: { t1: number; feed: number } | null = null;
  /**
   * When the feed of a launch started at `t0` begins: the launcher at speed, and for the pick that
   * fires from the FLOWER not before its push has ended, since its gate opens once the robot is
   * against the FLOWER (biobuzz FlowerVolley, feedStart CONTACT).
   */
  const feedStart = (name: string, t0: number): number =>
    Math.max(
      t0 + (name === PICK_LAUNCH_COMMAND ? PICK_LAUNCH_MOVES_S / 2 : 0),
      (spunAt ?? t0) + values.spinUpS,
    );

  /**
   * Fork: when the human player's NECTAR is in this robot's lane (biobuzz `NectarIn`: the entrance
   * colour sensor classed our NECTAR going in), asked at `t0` from `at`. As biobuzz's simulator
   * rolls it: the NECTAR of the latest TIP settled by the robot's call (else the next to settle) is
   * rolled once the call has turned the robot to the zone (NECTAR_ROLL_AFTER_CALL_S) and the NECTAR
   * is there, across the tiles to the robot, and the intake (always on in an Auto) takes it in as it
   * arrives, though not before a volley fired since the call has begun to empty the lane. So a
   * NECTAR rolled during the robot's volley is already in when the volley ends. With no call, the
   * hold itself calls (its light), from `t0`.
   */
  const nectarInAt = (t0: number, at?: { x: number; y: number }): number => {
    if (heldNectar !== null) return Math.max(t0, heldNectar);
    const call = calls.filter((c) => c <= t0 + 1e-9).pop() ?? t0;
    const open = tips
      .map((tip, index) => ({ tip, index }))
      .filter(({ index }) => !taken.has(index));
    const tip =
      open.filter(({ tip }) => tip.settled <= call + 1e-9).pop() ?? open[0];
    if (!tip) return Infinity;
    const from = NECTAR_RELEASE;
    const to = at ?? { x: 40, y: from.y };
    const rolls = Math.max(tip.tip.settled, call + NECTAR_ROLL_AFTER_CALL_S);
    const arrives =
      rolls + Math.hypot(to.x - from.x, to.y - from.y) / NECTAR_ROLL_SPEED;
    const feed = feeds.find((f) => f >= call - 1e-9);
    return Math.max(t0, feed !== undefined ? Math.max(arrives, feed) : arrives);
  };
  /** The TIP whose NECTAR a call at `t0` is for (as `nectarInAt` picks it), or -1. */
  const nectarTip = (t0: number): number => {
    const call = calls.filter((c) => c <= t0 + 1e-9).pop() ?? t0;
    const open = tips
      .map((tip, index) => ({ tip, index }))
      .filter(({ index }) => !taken.has(index));
    return (
      (open.filter(({ tip }) => tip.settled <= call + 1e-9).pop() ?? open[0])
        ?.index ?? -1
    );
  };
  return {
    commandRan(name, t0, t1, fed = true) {
      const launches = volleysIn(name) > 0 || oneShotWeight(name) > 0;
      if ((name === SPIN_UP_COMMAND || launches) && spunAt === null)
        spunAt = t0;
      // A volley drawn right before CallNectar, no card between, calls the NECTAR itself at its
      // first ball (biobuzz #1003, LaunchCards.callNectarAtShot), so the human rolls while it fires.
      if (name === NECTAR_CALL_COMMAND)
        calls.push(
          lastVolley && Math.abs(lastVolley.t1 - t0) < 1e-6
            ? lastVolley.feed
            : t1,
        );
      lastVolley =
        volleysIn(name) > 0 && fed ? { t1, feed: feedStart(name, t0) } : null;
      if (volleysIn(name) > 0 && fed) feeds.push(feedStart(name, t0));
      // The one-piece shot fires the NECTAR the lane holds.
      if (name === NECTAR_SHOT_COMMAND && fed) heldNectar = null;
      if (launches && fed) full = false;
      // A GARDEN gather that runs its step takes the row's four (biobuzz's simulator with the
      // corner wheels, PR #774): the lane is full as it ends, so an IntakeFull check right after
      // it reads full at once, as on the robot.
      if (name === GATHER_COMMAND || name === "CornerGather") full = true;
    },
    becameTrue(condition, t) {
      if (condition === "IntakeFull") full = true;
      if (condition === NECTAR_IN_CONDITION && heldNectar === null) {
        const index = nectarTip(t);
        if (index >= 0) taken.add(index);
        heldNectar = t;
      }
    },
    actionSeconds(name, t0 = 0) {
      if (name === SPIN_UP_COMMAND) return 0;
      if (name === PICK_COMMAND) return values.pickFlowerS;
      if (name === GATHER_COMMAND) return values.gardenGatherS;
      if (name === PICK_LAUNCH_COMMAND) {
        const ready = (spunAt ?? t0) + values.spinUpS;
        return (
          Math.max(0, ready - t0) + PICK_LAUNCH_MOVES_S + 2 * values.volleyS
        );
      }
      if (name === VOLLEY_COMMAND || name === AIMED_VOLLEY_COMMAND) {
        // A launch waits for speed first: the rest of the spin-up from when it was asked, or all
        // of it from rest.
        const ready = (spunAt ?? t0) + values.spinUpS;
        return Math.max(0, ready - t0) + values.volleyS;
      }
      return undefined;
    },
    feedStartsAt(name, t0) {
      // The feeder runs once the launcher is at speed (the settle is counted with the feed).
      if (volleysIn(name) === 0) return undefined;
      return feedStart(name, t0);
    },
    trueAt(condition, t0, at) {
      switch (condition) {
        case "CellUp":
        case "CellLastSeenUp":
          // With no pose (never in a preview), the robot's end is taken to be RIGHT's.
          return cellUpFrom(tips, t0, at && aimedLeft(at.y) ? "left" : "right");
        case "RightCellUp":
          return cellUpFrom(tips, t0, "right");
        case "LeftCellUp":
          return cellUpFrom(tips, t0, "left");
        case "Tip": {
          // A TIP already under way when the wait starts counts, as on the robot.
          const tip = tips.find((tip) => tip.settled > t0 + 1e-9);
          return tip ? Math.max(t0, tip.start) : Infinity;
        }
        case "CameraBlind":
          return Infinity;
        case "IntakeFull":
          return full ? t0 : t0 + values.intakeFullS;
        case "Empty":
          return full ? undefined : t0;
        case NECTAR_IN_CONDITION:
          return nectarInAt(t0, at);
      }
      return undefined;
    },
  };
}
