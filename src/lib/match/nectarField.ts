/**
 * Fork: where the human player's NECTAR comes from and how it rolls (biobuzz PR #782), shared by the
 * field's drawing (nectar.ts) and the preview's timing of `NectarIn` (lib/timing/model.ts), so the
 * NECTAR is drawn in the robot's intake when the preview says it came in. Pedro's frame, inches; red.
 */

/** Red's LOADING ZONE, Pedro's frame, inches (biobuzz PR #782). */
export const LOADING_ZONE = { x: 0, y: 94, w: 11, h: 24 };
/**
 * Where the human lets a NECTAR go: our human player's release mark, at the LOADING ZONE's HIVE end
 * by the alliance wall, as biobuzz's simulator rolls it (sim-requests `humanAimRolls` "…|8,98.3|…").
 */
export const NECTAR_RELEASE = { x: 8, y: 98.3 };
/**
 * The human waits while a robot's centre is this close to the release mark (biobuzz AutoSim
 * `HUMAN_AIM_CLEAR_IN`); a robot elsewhere in the zone, such as a partner parked at its far end,
 * does not hold the NECTAR back.
 */
export const RELEASE_CLEAR_IN = 12;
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
