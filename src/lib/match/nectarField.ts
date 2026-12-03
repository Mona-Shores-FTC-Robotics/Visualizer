/**
 * Fork: where the human player's NECTAR comes from and how it rolls (biobuzz PR #782), shared by the
 * field's drawing (nectar.ts) and the preview's timing of `NectarIn` (lib/timing/model.ts), so the
 * NECTAR is drawn in the robot's intake when the preview says it came in. Pedro's frame, inches; red.
 */

/** Red's LOADING ZONE, Pedro's frame, inches (biobuzz PR #782). */
export const LOADING_ZONE = { x: 0, y: 94, w: 11, h: 24 };
/**
 * Where the human lets a NECTAR go: the zone's middle, 5 in off the wall. A placeholder until the
 * human player's release is measured.
 */
export const NECTAR_RELEASE = {
  x: 5,
  y: LOADING_ZONE.y + LOADING_ZONE.h / 2,
};
/**
 * Inches a second a NECTAR rolls across the tiles; a placeholder. A caught one arrives as its wait
 * ends whatever this says, so it only sets when the roll starts (never before the piece appears).
 */
export const NECTAR_ROLL_SPEED = 30;
/**
 * Seconds from a robot's `CallNectar` to the human player's roll: the robot's turn to the LOADING
 * ZONE (about 0.5 s) and the human's 0.5 s after it faces, as biobuzz's simulator rolls it
 * (`humanAimRolls` "…|facing|0.5"). A placeholder until a match shows it.
 */
export const NECTAR_ROLL_AFTER_CALL_S = 1.0;
