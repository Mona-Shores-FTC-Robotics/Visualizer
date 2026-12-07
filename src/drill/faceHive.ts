/**
 * The driver's Square, held, in a controls file that binds `FACE_HIVE` (biobuzz #994, 7 Dec 2026): the
 * robot turns to face our near CELL so the Limelight sees its tags, and shoots from where it is once
 * the camera has a range from two or more of them and the turret is on the CELL at speed. The left
 * stick still drives; only the heading is taken over. A port of biobuzz's `opmodes/HiveFace`, on the
 * numbers `controls.json` gives under `teleOp` (`squareFaceOffsetDeg`, `squareSearchAfterS`,
 * `squareSearchSpanDeg`, `squareSearchTurn`).
 *
 * Where the heading comes from, each loop, in order: the camera's bearing while it sees the CELL; a
 * referenced pose's (always, in the drill: its pose is exact); and with neither, or an odometry turn
 * that ends with no tags in view for `searchAfterS`, a sweep `spanDeg` either side of where the
 * search began until a tag shows. Once searching, a press keeps searching until the camera sees the
 * CELL.
 *
 * Headings and bearings in degrees, + left (counter-clockwise), as the robot's.
 */

export type FaceSource = "NONE" | "CAMERA" | "ODOMETRY" | "SEARCH";

/**
 * The drill's Limelight: it sees a CELL's tags within this many degrees of the robot's forward. A
 * drill model, not a measurement: about half a Limelight 3's 62.5° horizontal field of view. The
 * camera is on the chassis, pitched up at the HIVE (biobuzz CLAUDE.md, "Cameras").
 */
export const CAMERA_HALF_FOV_DEG = 31;
/**
 * Two or more of the CELL's tags are in view within this many degrees: the CELL's tags spread either
 * side of its row centre, so near the frame's edge one falls out. A drill model, not a measurement.
 */
export const TWO_TAGS_HALF_FOV_DEG = 24;

const wrap180 = (d: number) => ((((d + 180) % 360) + 360) % 360) - 180;

/** What the drill's camera sees of a CELL at `bearingDeg` from the robot's forward. */
export function cameraView(bearingDeg: number): {
  sees: boolean;
  twoTags: boolean;
} {
  const b = Math.abs(wrap180(bearingDeg));
  return {
    sees: b <= CAMERA_HALF_FOV_DEG,
    twoTags: b <= TWO_TAGS_HALF_FOV_DEG,
  };
}

export class HiveFace {
  private searching = false;
  private searchCentreDeg = NaN;
  private searchDir = 1;
  private odometryDoneS = NaN;
  source: FaceSource = "NONE";
  errorDeg = NaN;

  /**
   * One loop. Returns how far to turn, degrees, + left; NaN when not held.
   *
   * @param cameraBearingDeg the CELL's bearing from forward while the camera sees it, else NaN
   * @param odometryBearingDeg the same from a referenced pose, else NaN
   * @param headingDeg the robot's heading, NaN without one
   */
  update(
    held: boolean,
    cameraBearingDeg: number,
    odometryBearingDeg: number,
    headingDeg: number,
    nowS: number,
    offsetDeg: number,
    doneDeg: number,
    searchAfterS: number,
    spanDeg: number,
  ): number {
    if (!held) {
      this.searching = false;
      this.searchCentreDeg = NaN;
      this.searchDir = 1;
      this.odometryDoneS = NaN;
      this.source = "NONE";
      this.errorDeg = NaN;
      return this.errorDeg;
    }
    const offset = Number.isNaN(offsetDeg) ? 0 : offsetDeg;
    const done = Number.isNaN(doneDeg) || doneDeg < 0 ? 0 : doneDeg;
    if (!Number.isNaN(cameraBearingDeg)) {
      this.searching = false;
      this.searchCentreDeg = NaN;
      this.odometryDoneS = NaN;
      this.source = "CAMERA";
      this.errorDeg = wrap180(cameraBearingDeg - offset);
      return this.errorDeg;
    }
    if (!this.searching && !Number.isNaN(odometryBearingDeg)) {
      this.errorDeg = wrap180(odometryBearingDeg - offset);
      this.source = "ODOMETRY";
      if (Math.abs(this.errorDeg) > done) {
        this.odometryDoneS = NaN;
        return this.errorDeg;
      }
      if (Number.isNaN(this.odometryDoneS)) this.odometryDoneS = nowS;
      if (nowS - this.odometryDoneS < (searchAfterS > 0 ? searchAfterS : 0))
        return this.errorDeg;
    }
    if (!this.searching) {
      this.searching = true;
      this.searchCentreDeg = headingDeg;
      this.searchDir = 1;
    }
    this.source = "SEARCH";
    const span =
      Number.isNaN(spanDeg) || spanDeg < 0 ? 0 : Math.min(spanDeg, 180);
    if (Number.isNaN(headingDeg) || Number.isNaN(this.searchCentreDeg)) {
      this.searchCentreDeg = headingDeg;
      this.errorDeg = 90; // no heading to sweep about: creep left
      return this.errorDeg;
    }
    this.errorDeg = wrap180(
      this.searchCentreDeg + this.searchDir * span - headingDeg,
    );
    if (Math.abs(this.errorDeg) <= done) {
      this.searchDir = -this.searchDir;
      this.errorDeg = wrap180(
        this.searchCentreDeg + this.searchDir * span - headingDeg,
      );
    }
    return this.errorDeg;
  }

  get isSearching(): boolean {
    return this.source === "SEARCH";
  }
}

/**
 * `HiveFace.mayFeed`: Square feeds only with the turret aiming, the camera's range from two or more
 * tags, the turret on the CELL, and the launcher at speed. The TeleOp's other gates still hold.
 */
export function squareMayFeed(
  turretAims: boolean,
  cameraRange: boolean,
  turretOnTarget: boolean,
  atSpeed: boolean,
): boolean {
  return turretAims && cameraRange && turretOnTarget && atSpeed;
}

/** The guarded tunables, as `BasicDriveTeleOp`'s `square…()` helpers clamp them. */
export function squareNumbers(t: Record<string, number | boolean>): {
  offsetDeg: number;
  searchAfterS: number;
  spanDeg: number;
  searchTurn: number;
} {
  const n = (k: string, d: number) => {
    const v = t[k];
    return typeof v === "number" && !Number.isNaN(v) ? v : d;
  };
  const clamp = (v: number, lo: number, hi: number) =>
    Math.max(lo, Math.min(hi, v));
  const lo = clamp(n("chassisAimMinTurn", 0.2), 0, 1);
  const hi = Math.max(lo, clamp(n("chassisAimMaxTurn", 0.5), 0, 1));
  return {
    offsetDeg: clamp(n("squareFaceOffsetDeg", 0), -30, 30),
    searchAfterS: clamp(n("squareSearchAfterS", 0.5), 0, 3),
    spanDeg: clamp(n("squareSearchSpanDeg", 45), 5, 180),
    searchTurn: clamp(n("squareSearchTurn", lo), lo, hi),
  };
}
