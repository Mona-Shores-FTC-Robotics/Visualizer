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
  robot: Robot;
}

/** Which commit of biobuzz master the Autos are from, and when. */
export const SOURCE: { commit: string; date: string; subject: string } = source;

/** Our Autos the page leaves out: Clockwise is not run at States (mentor, 7 Dec 2026). */
export const HIDDEN = ["l-clockwise.pp", "r-clockwise.pp"];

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
      const name = robot.doc.auto?.exportName || displayName(file);
      return {
        file,
        standIn: false,
        name,
        side: file.startsWith("l-") ? "L" : "R",
        // Its own facts as the simulator ran it (its robot's volley and spin-up, its FLOWER pick
        // and GARDEN gather), as the main Visualizer's Match view runs it.
        robot: { ...robot, name, own: simRobotFacts(timing, laneName(file)) },
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * The stand-ins, by side, in name order: on the side its start is on (the left start is the top
 * half of the field in red's frame), named without "Partner-" and the side ("Launch-Park").
 */
export function standIns(files: Record<string, string> = STAND_INS): OurAuto[] {
  return Object.entries(files)
    .map(([path, text]): OurAuto => {
      const file = `partners/${path.replace(/^.*\//, "")}`;
      const robot = robotFromText(displayName(file), text);
      const name = (robot.doc.auto?.exportName || displayName(file))
        .replace(/^Partner-/i, "")
        .replace(/^[LR]-/, "");
      return {
        file,
        standIn: true,
        name,
        side: robot.doc.startPoint.y > FIELD_SIZE / 2 ? "L" : "R",
        robot: { ...robot, name: `Partner ${name}` },
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** The team's shared timing facts from the copied timing.json, over the preview's own. */
export function ourValues(): TimingValues {
  const values = fallbackValues();
  for (const [id, fact] of Object.entries(TIMING_FILE?.facts ?? {}))
    values[id] = fact.value;
  return values;
}
