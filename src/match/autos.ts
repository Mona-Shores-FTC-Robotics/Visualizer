/**
 * Our Autos as the Auto Match Planning page has them: built into the page from biobuzz master
 * (scripts/refresh-match-autos.mjs writes src/match/autos/), so a pit tablet needs no internet.
 * Each Auto is on the left or right list by its file name (l-*.pp, r-*.pp).
 */
import {
  parseTimingFile,
  fallbackValues,
  simRobotFacts,
  type TimingFile,
  type TimingValues,
} from "../lib/timing/model";
import { laneName } from "../lib/match/lanes";
import { robotFromText, type Robot } from "../partner/beside";
import { displayName } from "../partner/load";
import source from "./autos/source.json";
import { FIELD_SIZE } from "../config/defaults";

const FILES = import.meta.glob("./autos/*.pp", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
/** The partner stand-ins, biobuzz TeamCode/autos/partners/: drawn as partners run. */
const STAND_INS = import.meta.glob("./autos/partners/*.pp", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
/** Experiment branches' new or changed Autos and stand-ins (experiments.json), by branch. */
const EXP_FILES = import.meta.glob(
  ["./autos/experiments/*/*.pp", "./autos/experiments/*/partners/*.pp"],
  { query: "?raw", import: "default", eager: true },
) as Record<string, string>;
const EXP_BRANCHES = import.meta.glob("./autos/experiments/*/branch.json", {
  import: "default",
  eager: true,
}) as Record<string, { branch: string }>;
const TIMING = import.meta.glob("./autos/timing.json", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

/** The copied timing.json, read once. */
const TIMING_FILE: TimingFile | null = (() => {
  const text = Object.values(TIMING)[0];
  return text ? parseTimingFile(text) : null;
})();

export type Side = "L" | "R";

export interface OurAuto {
  /** "r-no-cross.pp", or "partners/partner-leave-park.pp" for a stand-in. */
  file: string;
  /** One of ours, or a stand-in for a partner. */
  standIn: boolean;
  /** As the robot's Auto menu shows it: its export name ("R-NoCross"), else from the file. */
  name: string;
  side: Side;
  /** A stand-in that starts in the corner, on neither start: offered on the left, beside a right-start Auto of ours. */
  corner: boolean;
  robot: Robot;
  /**
   * Its INIT menu has the Endgame row (TIPS FIRST or PARK FIRST): the NoCross pair, and their
   * Plus Autos (`r-no-cross-plus.pp`, `r-no-cross-plus-19429.pp`; mentor, 12 Dec 2026). Every
   * other OpMode of ours passes biobuzz `BuiltAuto.Endgame.TIPS_FIRST_ONLY` (`EndgameRowTest`).
   */
  endgameRow?: boolean;
  /** From a biobuzz experiment branch, not master: its branch name. */
  experiment?: string;
}

/**
 * What the page calls each stand-in, in the drive coach's words (mentor, 8 Dec 2026), and where
 * it starts. A stand-in not listed keeps its export name and goes on the side its start is on.
 * The drop-downs group them by start, so the names leave the start out.
 */
const STAND_IN_NAMES: Record<string, { name: string; corner?: boolean }> = {
  "partner-leave-park.pp": { name: "Park right away" },
  "partner-leave-park-hive-end.pp": {
    name: "Park right away, at the HIVE end",
  },
  "partner-l-launch-park.pp": { name: "Launch, park" },
  // Partner styles from StatesAutoExperiment, "Launch" as the other stand-ins (mentor, 10 Dec 2026).
  "partner-l-launch-park-large.pp": { name: "Launch, park (large)" },
  "partner-l-launch-park-normal.pp": { name: "Launch, park (normal)" },
  "partner-l-launch-park-small.pp": { name: "Launch, park (small)" },
  "partner-l-launch-hide-park.pp": { name: "Launch, hide, park" },
  "partner-l-tip-park.pp": { name: "Launch, FLOWER, launch, park" },
  "partner-l-stage-park.pp": { name: "Set POLLEN down, park" },
  "partner-park-1.pp": { name: "Park at 15 s" },
  "partner-park-2.pp": { name: "Park at 15 s, from along the wall" },
  "partner-push-start.pp": { name: "Still, angled on the side wall" },
  "partner-r-launch-park.pp": { name: "Launch, park" },
  "partner-r-launch-park-clear.pp": {
    name: "Launch, park clear of our release mark",
  },
  "partner-r-launch-wait-park.pp": { name: "Launch, wait, park" },
  "partner-r-launch-hive.pp": { name: "Launch, wait, under the HIVE" },
  "partner-still.pp": { name: "Still", corner: true },
  "partner-corner-park-late.pp": { name: "Just park", corner: true },
  // The one partner that only parks (mentor, 10 Dec 2026): from the corner, its 4 POLLEN staged
  // between it and the alliance wall; its wait and its park spot are set on the page.
  "partner-stage-alliance-wall-park.pp": {
    name: "Park, staged POLLEN",
    corner: true,
  },
  // From that corner, on the alliance-wall side of the SCORING FLOWER: a long launch, then a park
  // (mentor, 11 Dec 2026).
  "partner-l-long-launch-park.pp": { name: "Long launch, park", corner: true },
};

/**
 * Stand-ins from an experiment branch the page lists with the partners, not under the branch, before
 * they reach master (mentor, 10 Dec 2026: "Park, staged POLLEN" is the one partner that only parks,
 * and the left partner styles drawn on StatesAutoExperiment are stand-ins like the rest).
 */
export const PROMOTED_STAND_INS = [
  "partner-stage-alliance-wall-park.pp",
  "partner-l-launch-park-large.pp",
  "partner-l-launch-park-normal.pp",
  "partner-l-launch-park-small.pp",
  "partner-l-launch-hide-park.pp",
  "partner-l-long-launch-park.pp",
];

/**
 * Our Autos the page names apart from their export name: the two R-NoCrossPlus, one per robot, as
 * their Driver Station names tell them apart (mentor, 12 Dec 2026). 20245's ends on the super
 * FLOWER pick; 19429's does not.
 */
const OUR_NAMES: Record<string, string> = {
  "r-no-cross-plus.pp": "R-NoCrossPlus (20245, super pick)",
  "r-no-cross-plus-19429.pp": "R-NoCrossPlus (19429)",
};

/** Which commit of biobuzz master the Autos are from, and when. */
export const SOURCE: { commit: string; date: string; subject: string } = source;

/** Our Autos the page leaves out: Clockwise is not run at States (mentor, 7 Dec 2026). */
export const HIDDEN = ["l-clockwise.pp", "r-clockwise.pp"];

/**
 * Stand-ins the page leaves out (mentor, 10 Dec 2026): no one picks "broken down" while planning
 * with a partner, and a partner that only parks is one stand-in, "Park, staged POLLEN" (from the
 * corner, its POLLEN between it and the alliance wall, its wait and its park spot set on the page). "Launch, FLOWER, launch, park" is left out
 * as the same as our L-NoCross, which the list offers (mentor, 10 Dec 2026). They stay in biobuzz.
 */
export const HIDDEN_STAND_INS = [
  "partner-l-broken-down.pp",
  "partner-r-broken-down.pp",
  "partner-park-1.pp",
  "partner-park-2.pp",
  "partner-leave-park.pp",
  "partner-leave-park-hive-end.pp",
  "partner-l-tip-park.pp",
  // "Park, staged POLLEN" covers these (mentor, 10 Dec 2026), and no one plans beside the angled one.
  "partner-corner-park-late.pp",
  "partner-l-stage-park.pp",
  "partner-push-start.pp",
  // L-DragatronWallFlower's draft before NECTAR 2; the Auto itself is on the page (mentor, 11 Dec 2026).
  "l-dragatron.pp",
];

/** Our Autos, by side, in name order, without {@link HIDDEN}. Throws for one that cannot be read. */
export function ourAutos(
  files: Record<string, string> = FILES,
  timing: TimingFile | null = TIMING_FILE,
): OurAuto[] {
  return Object.entries(files)
    .filter(([path]) => !HIDDEN.includes(path.replace(/^.*\//, "")))
    .map(([path, text]): OurAuto => {
      const file = path.replace(/^.*\//, "");
      const robot = robotFromText(displayName(file), text);
      const name =
        OUR_NAMES[file] ?? (robot.doc.auto?.exportName || displayName(file));
      return {
        file,
        standIn: false,
        name,
        side: file.startsWith("l-") ? "L" : "R",
        corner: false,
        endgameRow: /^[lr]-no-cross(-plus(-\d+)?)?\.pp$/.test(file),
        // Its own facts as the simulator ran it (its robot's volley and spin-up, its FLOWER pick
        // and GARDEN gather), as the main Visualizer's Match view runs it.
        robot: { ...robot, name, own: simRobotFacts(timing, laneName(file)) },
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * The stand-ins, in name order: each on the side its start is on (the left start is the top half
 * of the field in red's frame), or in the corner, by {@link STAND_IN_NAMES}.
 */
export function standIns(
  files: Record<string, string> = STAND_INS,
  /** Left out: the page's {@link HIDDEN_STAND_INS}; a test may pass none to reach them all. */
  hidden: string[] = HIDDEN_STAND_INS,
): OurAuto[] {
  return Object.entries(files)
    .filter(([path]) => !hidden.includes(path.replace(/^.*\//, "")))
    .map(([path, text]): OurAuto => {
      const base = path.replace(/^.*\//, "");
      const file = `partners/${base}`;
      const robot = robotFromText(displayName(file), text);
      const known = STAND_IN_NAMES[base];
      const name =
        known?.name ??
        (robot.doc.auto?.exportName || displayName(file))
          .replace(/^Partner-/i, "")
          .replace(/^[LR]-/, "");
      return {
        file,
        standIn: true,
        name,
        side: robot.doc.startPoint.y > FIELD_SIZE / 2 ? "L" : "R",
        corner: known?.corner ?? false,
        robot: { ...robot, name: `Partner: ${name}` },
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * The experiment branches' Autos and stand-ins (scripts/refresh-match-autos.mjs, experiments.json):
 * each new or changed on its branch, named with a "(exp)" mark so it is never mistaken for master's.
 */
export function experimentAutos(
  files: Record<string, string> = EXP_FILES,
  branches: Record<string, { branch: string }> = EXP_BRANCHES,
): OurAuto[] {
  const branchOf = (slug: string) =>
    branches[`./autos/experiments/${slug}/branch.json`]?.branch ?? slug;
  const out: OurAuto[] = [];
  for (const [path, text] of Object.entries(files)) {
    const m = /\/experiments\/([^/]+)\/(partners\/)?([^/]+\.pp)$/.exec(path);
    if (!m) continue;
    const [, slug, partner, base] = m;
    const experiment = branchOf(slug);
    const prefix = `experiments/${slug}/`;
    const made = partner
      ? standIns({ [`./autos/partners/${base}`]: text })[0]
      : ourAutos({ [`./autos/${base}`]: text })[0];
    if (!made) continue;
    // A promoted stand-in goes with the partners, not under its branch.
    if (partner && PROMOTED_STAND_INS.includes(base)) {
      out.push({ ...made, file: prefix + made.file });
      continue;
    }
    out.push({
      ...made,
      file: prefix + made.file,
      name: `${made.name} (exp)`,
      robot: {
        ...made.robot,
        name: made.standIn
          ? `Partner: ${made.name} (exp)`
          : `${made.name} (exp)`,
      },
      experiment,
    });
  }
  return out.sort((a, b) => a.name.localeCompare(b.name));
}

/** The team's shared timing facts from the copied timing.json, over the preview's own. */
export function ourValues(): TimingValues {
  const values = fallbackValues();
  for (const [id, fact] of Object.entries(TIMING_FILE?.facts ?? {}))
    values[id] = fact.value;
  return values;
}
