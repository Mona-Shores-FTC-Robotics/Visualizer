# Real data from biobuzz

Copied by `scripts/refresh-biobuzz-fixtures.mjs`; do not edit by hand.

- `autos/`: `TeamCode/autos/*.pp` on biobuzz `master` at 10112c72.
- `sim/<auto>.pp`: the exact file the simulator ran; `sim/<auto>.json`: a summary of its runs on the `sim-results` branch (median drive time per path, median time of each TIP).
- `real/<auto>.pp`: the drawings robot 20245 ran on 25 Oct 2026 (biobuzz d11eb1af); `real/timing.json`: the team's timing facts (`claude/simulator` at cb16642b); `real/2026-10-25.json`: what the robot did, by hand from `doc/real-vs-sim-25-oct.md` there.
- `controls-heading-lock.json`: `TeamCode/cheat-sheets/controls.json` on biobuzz `claude/heading-lock-r1` at fd4e6448 (PR #748, not yet merged): the driver's R1 is HEADING_LOCK and TURRET_LOCK is the operator's Triangle held `turretModeHoldMs`. Once #748 merges, `controls.json` is refreshed from master and this copy can go.
- `match-page.json`: `TeamCode/cheat-sheets/match-page.json` from biobuzz PR #907 (`claude/project-thread-gb5i26` at d1a817d, the one-screen Match page; not yet merged): the TeleOp's Match page, row by row, for the drill's Driver Station panel. Once #907 merges, refresh it from master.- `master-2026-12-05/`: `TeamCode/cheat-sheets/controls.json` and `match-page.json` on biobuzz `master` at ff8f019 (5 Dec 2026), copied by hand for `test/drill/currentMaster.test.ts`: LAUNCHER_TOGGLE bench-only (not in the match layout); the Match page with a `range` row, no `ourCell` row, header (1/4).
- `master-2026-12-07/`: `TeamCode/cheat-sheets/controls.json` and `match-page.json` on biobuzz `master` at fbff32d (7 Dec 2026, #994), copied by hand for `test/drill/faceHive.test.ts`: the driver's Square is FACE_HIVE (face the near CELL and shoot from here), `launchSpots` is gone, the `square…` numbers are under `teleOp`, and the Match page has a `squareRange` row and the `SQUARE: AIM TURRET` alert.
