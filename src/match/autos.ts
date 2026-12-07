/**
 * Our Autos as the Auto Match Planning page has them: built into the page from biobuzz master
 * (scripts/refresh-match-autos.mjs writes src/match/autos/), so a pit tablet needs no internet.
 * Each Auto is on the left or right list by its file name (l-*.pp, r-*.pp).
 */
import {
  parseTimingFile,
  fallbackValues,
  type TimingValues,
} from "../lib/timing/model";
import { robotFromText, type Robot } from "../partner/beside";
import { displayName } from "../partner/load";
import source from "./autos/source.json";

const FILES = import.meta.glob("./autos/*.pp", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;
const TIMING = import.meta.glob("./autos/timing.json", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export type Side = "L" | "R";

export interface OurAuto {
  /** "r-no-cross.pp" */
  file: string;
  /** As the robot's Auto menu shows it: its export name ("R-NoCross"), else from the file. */
  name: string;
  side: Side;
  robot: Robot;
}

/** Which commit of biobuzz master the Autos are from, and when. */
export const SOURCE: { commit: string; date: string; subject: string } = source;

/** Our Autos, by side, in name order. Throws for an Auto that cannot be read. */
export function ourAutos(files: Record<string, string> = FILES): OurAuto[] {
  return Object.entries(files)
    .map(([path, text]): OurAuto => {
      const file = path.replace(/^.*\//, "");
      const robot = robotFromText(displayName(file), text);
      return {
        file,
        name: robot.doc.auto?.exportName || displayName(file),
        side: file.startsWith("l-") ? "L" : "R",
        robot: { ...robot, name: robot.doc.auto?.exportName || robot.name },
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

/** The team's timing facts from the copied timing.json, over the preview's own. */
export function ourValues(): TimingValues {
  const values = fallbackValues();
  const text = Object.values(TIMING)[0];
  if (text)
    for (const [id, fact] of Object.entries(parseTimingFile(text).facts))
      values[id] = fact.value;
  return values;
}
