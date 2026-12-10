/**
 * Fork: POLLEN a partner stand-in leaves on the tiles at its start, as biobuzz's simulator places them
 * (AutoStudyTest.stagedFor(Class)): a stand-in whose name holds `Stage` sets its 4 preloads in a row
 * touching its frame, along its left side; `StageFront`, across its front; `StageAllianceWall`, along its
 * right side (backed against the scoring-table wall, its POLLEN between it and the alliance wall; mentor,
 * 10 Dec 2026). They are drawn until another robot's front drives onto them, then they ride in it and
 * leave in its volleys (pollen.ts). A picture, not the simulator: no push, no miss.
 */
import type { NectarRobot } from "./nectar";

/** The real robot's half frame (biobuzz RobotDesign.REAL_FRAME_IN / 2), inches. */
const HALF_FRAME_IN = 8.1;
/** biobuzz FieldSim.POLLEN_RADIUS_IN. */
export const POLLEN_RADIUS_IN = 1.4;
/** How often the pick-up is looked for, seconds. */
const STEP_S = 0.05;

interface Pose {
  x: number;
  y: number;
  headingDeg: number;
}

/** One staged POLLEN: where it lies, and when a robot takes it (Infinity: never). */
export interface StagedPiece {
  key: string;
  x: number;
  y: number;
  takenAt: number;
}

/** A robot the field shows, with what staging needs: its Auto's name and start. */
export interface StagingRobot extends NectarRobot {
  name?: string;
  start: Pose;
  endTime: number;
}

/** The simulator's class name for an export name: "Partner-Stage-X" → "PartnerStageX". */
function className(name: string): string {
  return name.replace(/[^A-Za-z0-9]/g, "");
}

function row(
  p: Pose,
  sideways: boolean,
  flipDeg = 0,
): { x: number; y: number }[] {
  const h = ((p.headingDeg + flipDeg) * Math.PI) / 180;
  const f = { x: Math.cos(h), y: Math.sin(h) };
  const l = { x: -Math.sin(h), y: Math.cos(h) };
  const gap = HALF_FRAME_IN + POLLEN_RADIUS_IN + 0.2;
  return [0, 1, 2, 3].map((i) => {
    const along = (i - 1.5) * 2 * POLLEN_RADIUS_IN;
    // Sideways: out to the side, spread along the heading. Else: out in front, spread across it.
    const out = sideways ? l : f;
    const spread = sideways ? f : l;
    return {
      x: p.x + gap * out.x + along * spread.x,
      y: p.y + gap * out.y + along * spread.y,
    };
  });
}

/** Where a stand-in named `name` starting at `start` sets its POLLEN, or none. */
export function stagedSpots(
  name: string | undefined,
  start: Pose,
): { x: number; y: number }[] {
  const cls = className(name ?? "");
  if (!cls.includes("Stage")) return [];
  if (cls.includes("StageAllianceWall")) return row(start, true, 180);
  if (cls.includes("StageFront")) return row(start, false);
  return row(start, true);
}

/** Whether `robot`'s front, at `pose`, is on the piece at `p`: inside its mouth's width, ahead of its middle. */
function onFront(
  pose: { x: number; y: number; heading: number },
  frame: NectarRobot["frame"],
  p: { x: number; y: number },
): boolean {
  const h = (pose.heading * Math.PI) / 180;
  const dx = p.x - pose.x;
  const dy = p.y - pose.y;
  const ahead = dx * Math.cos(h) + dy * Math.sin(h);
  const aside = -dx * Math.sin(h) + dy * Math.cos(h);
  return (
    Math.abs(aside) <= frame.rWidth / 2 - 1 &&
    ahead >= 0 &&
    ahead <= frame.rLength / 2 + POLLEN_RADIUS_IN + 0.5
  );
}

/** Every staged POLLEN of the robots shown, and when another robot takes it. */
export function stagedPieces(robots: StagingRobot[]): StagedPiece[] {
  const out: StagedPiece[] = [];
  robots.forEach((stager, s) => {
    stagedSpots(stager.name, stager.start).forEach((spot, i) => {
      let takenAt = Infinity;
      const end = Math.max(0, ...robots.map((r) => r.endTime));
      for (let t = 0; t <= end + 1e-9 && takenAt === Infinity; t += STEP_S) {
        for (let r = 0; r < robots.length; r++) {
          if (r === s) continue;
          if (onFront(robots[r].poseAt(t), robots[r].frame, spot)) {
            takenAt = t;
            break;
          }
        }
      }
      out.push({ key: `${s}-${i}`, x: spot.x, y: spot.y, takenAt });
    });
  });
  return out;
}

/** The staged POLLEN still on the tiles at `t`. */
export function stagedAt(pieces: StagedPiece[], t: number): StagedPiece[] {
  return pieces.filter((p) => t < p.takenAt);
}
