/**
 * The driver drill page (drill/index.html): a 2:00 TeleOp toward 7 TIPs, on our robot's controls
 * and numbers. Solo, gamepad 1 is the driver and gamepad 2 the operator. As an alliance, our two
 * robots share one field: gamepad 1 drives the robot picked under Robot, gamepad 2 its partner,
 * each a driver alone with the turret aiming (AIM).
 */
import RAPIER from "@dimforge/rapier3d-compat";
import {
  Controls,
  loadControls,
  type ControlsFile,
  type Pad,
} from "./controls";
import {
  bestRun,
  loadHistory,
  saveRun,
  summarize,
  type StoredRun,
} from "./history";
import {
  loadPeople,
  rowFromRun,
  rowFromStored,
  rowPeople,
  savePeople,
  saveRobotPeople,
  type Who,
  sendRows,
  sheetUrl,
} from "./stats";
import { PRESETS, IN, type TeamNumber } from "./presets";
import {
  BUDGET_PIECES,
  BUDGET_S,
  fullPickUps,
  lockComparison,
  type CycleResult,
} from "./readout";
import {
  dsHtml,
  loadMatchPage,
  matchPageLines,
  type MatchPageFile,
} from "./matchPage";
import {
  DrillSession,
  GOAL_TIPS,
  TEAM_NAMES,
  TIP_TIMINGS,
  HUMAN_PLAYERS,
  type HumanPlayerKind,
  type TipTiming,
  type DrillMode,
  type OpponentSkill,
  type Population,
  type OpeningKind,
  type RobotRunResult,
  type RunResult,
} from "./session";
import { DrillView, CAMERAS, type CameraMode } from "./view";
import {
  loadAutoIndex,
  loadNectarTrace,
  nectarIndexEntry,
  nectarTraceFile,
  autoDisplayName,
  autoFreshness,
  type AutoIndexEntry,
  partnerAutoFor,
  type AutoTrace,
  type NectarSwitch,
} from "./fullMatch";
import {
  PadBinder,
  PadDecoder,
  connectedPads,
  type DecodedPad,
} from "./gamepads";

const $ = <T extends HTMLElement>(id: string) =>
  document.getElementById(id) as T;
const f1 = (v: number) => (Number.isFinite(v) ? v.toFixed(1) : "–");
const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const esc = (s: string) =>
  s.replace(
    /[&<>"]/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!,
  );

const prefs = (() => {
  try {
    return JSON.parse(localStorage.getItem("biobuzz-drill-prefs") ?? "{}") as {
      team?: string;
      mode?: string;
      camera?: string;
      tipTiming?: string;
      humanPlayer?: string;
      match?: string;
      population?: string;
      opening?: string;
      nectar?: string;
      /** Was `cornerWheels` while the wheels were an experiment (off by default); renamed so that choice is not kept. */
      cornerWheelsFitted?: string;
      look?: string;
      labels?: string;
      muted?: boolean;
      /** The bottom-left cycle-times box is open; collapsed by default. */
      readoutOpen?: boolean;
    };
  } catch {
    return {};
  }
})();
/** The cycle-times box (bottom left): collapsed unless opened, remembered per laptop. */
let readoutOpen = prefs.readoutOpen ?? false;
function showReadoutOpen() {
  const toggle = $("readout-toggle");
  toggle.textContent = readoutOpen ? "Cycle times ▾" : "Cycle times ▸";
  toggle.setAttribute("aria-expanded", String(readoutOpen));
  $("readout-body").hidden = !readoutOpen;
}
showReadoutOpen();
$("readout-toggle").onclick = () => {
  readoutOpen = !readoutOpen;
  showReadoutOpen();
  savePrefs();
};

function savePrefs() {
  try {
    localStorage.setItem(
      "biobuzz-drill-prefs",
      JSON.stringify({
        team: teamSel.value,
        mode: modeSel.value,
        camera: camSel.value,
        tipTiming: tipSel.value,
        humanPlayer: hpSel.value,
        match: matchSel.value,
        population: popSel.value,
        opening: openSel.value,
        nectar: nectarSel.value,
        cornerWheelsFitted: wheelSel.value,
        look: lookSel.value,
        labels: labelSel.value,
        muted,
        readoutOpen,
      }),
    );
  } catch {
    /* not kept */
  }
}

const teamSel = $<HTMLSelectElement>("team");
const modeSel = $<HTMLSelectElement>("mode");
const camSel = $<HTMLSelectElement>("camera");
const tipSel = $<HTMLSelectElement>("tip-timing");
tipSel.innerHTML = TIP_TIMINGS.map(
  (t) => `<option value="${t.value}">${t.label}</option>`,
).join("");
if (prefs.tipTiming) tipSel.value = prefs.tipTiming;
const hpSel = $<HTMLSelectElement>("human-player");
/** Full Match: "" for the 2:00 drill, else the Auto to play first (public/drill/autos/). */
const matchSel = $<HTMLSelectElement>("match");
/** Who else is on the field: empty, or a match (dead partner, two planner opponents). */
const popSel = $<HTMLSelectElement>("population");
function population(): Population {
  const v = popSel.value;
  if (v === "empty") return { kind: "empty" };
  return {
    kind: "match",
    skill: v === "random" ? "random" : (Number(v) as OpponentSkill),
  };
}
/** The 2:00 drill's opening: R-Solo's 2-TIP or 1-TIP outcome, or either one by turns. */
const openSel = $<HTMLSelectElement>("opening");
/**
 * The NECTAR switch, as the INIT menu's NECTAR row (biobuzz AutoOption.NECTAR): "off" (the default)
 * plays the Auto's NECTAR OFF run and the TeleOp rejects every NECTAR (POLLEN only); "on" plays the
 * Auto as drawn and the TeleOp keeps our NECTAR (the colour gate).
 */
const nectarSel = $<HTMLSelectElement>("nectar");
const nectar = (): NectarSwitch => (nectarSel.value === "on" ? "ON" : "OFF");
/** Corner wheels on the intake: "on" is the robot as it is (both robots, 26 Nov 2026). */
const wheelSel = $<HTMLSelectElement>("corner-wheels");
/** The Autos' traces as loaded, by Auto and NECTAR switch (traceKey). */
const traces = new Map<string, { trace: AutoTrace; missing: boolean }>();
const traceKey = (auto: string, n = nectar()) => `${auto}|${n}`;
/** An Auto's trace for the NECTAR switch as it is, once loaded. */
const traceOf = (auto: string) => traces.get(traceKey(auto))?.trace;
hpSel.innerHTML = HUMAN_PLAYERS.map(
  (t) => `<option value="${t.value}">${t.label}</option>`,
).join("");
if (prefs.humanPlayer) hpSel.value = prefs.humanPlayer;
if (prefs.team) teamSel.value = prefs.team;
if (prefs.mode) modeSel.value = prefs.mode;
if (prefs.camera) camSel.value = prefs.camera;
if (prefs.opening) openSel.value = prefs.opening;
if (!openSel.value) openSel.value = "varied";
// Before the switch (29 Nov 2026) the pref was the TeleOp's intake: "pollen" (every NECTAR rejected,
// the default) is NECTAR OFF, "ours" (the colour gate) is ON.
if (prefs.nectar)
  nectarSel.value =
    ({ pollen: "off", ours: "on" } as Record<string, string>)[prefs.nectar] ??
    prefs.nectar;
if (!nectarSel.value) nectarSel.value = "off";
if (prefs.cornerWheelsFitted) wheelSel.value = prefs.cornerWheelsFitted;
if (!wheelSel.value) wheelSel.value = "on";
/** How our robots are drawn: the toy (as they look in match video) or the team's CAD. */
const lookSel = $<HTMLSelectElement>("robot-look");
/** The floating team-number labels: off by default (the toy's number plates name the robots). */
const labelSel = $<HTMLSelectElement>("labels");
if (prefs.look) lookSel.value = prefs.look;
if (!lookSel.value) lookSel.value = "toy";
if (prefs.labels) labelSel.value = prefs.labels;
if (!labelSel.value) labelSel.value = "off";

let file: ControlsFile;
let session: DrillSession;
let view: DrillView;
let saved = false;
let startWas = false;
let viewWas = false;
let driveBtnWas = false;

// ---------- layout: the side panel and drive mode ----------

/** The side panel's state the user chose (Setup ⚙), or null to follow the run: closed while driving. */
let panelChoice: boolean | null = null;
let wasRunning = false;
const running = () => {
  const ph = session?.phase;
  return !!ph && ph !== "pre" && ph !== "ended";
};
function layout() {
  const r = running();
  // A run starting or ending hands the panel back to the run's own rule.
  if (r !== wasRunning) {
    wasRunning = r;
    panelChoice = null;
  }
  const open =
    !document.body.classList.contains("drive") && (panelChoice ?? !r);
  document.body.classList.toggle("panel-closed", !open);
  $("panel-btn").setAttribute("aria-expanded", String(open));
}
function togglePanel() {
  panelChoice = document.body.classList.contains("panel-closed");
  layout();
}

/**
 * Drive mode: only the field, the robots and a minimal HUD (clock, TIPs, lane, launcher, last cycle),
 * full screen where the browser allows it (a key or a click does; a controller button can't, so
 * from the controller it fills the window). F, the button, or the controller's touchpad toggle it;
 * leaving full screen (Esc) leaves it too.
 */
function setDrive(on: boolean) {
  document.body.classList.toggle("drive", on);
  if (on && !document.fullscreenElement)
    void document.documentElement.requestFullscreen?.().catch(() => {});
  if (!on && document.fullscreenElement)
    void document.exitFullscreen?.().catch(() => {});
  layout();
}
const toggleDrive = () => setDrive(!document.body.classList.contains("drive"));
document.addEventListener("fullscreenchange", () => {
  if (!document.fullscreenElement && document.body.classList.contains("drive"))
    setDrive(false);
});

/** Drive mode's HUD line: the lane, the launcher, and the last cycle. */
function miniBox(): string {
  const t = session.teleops[0];
  if (!t) return "";
  const st = t.status(),
    cap = session.presets[0].laneCapacity,
    c = session.readouts[0].cycles.at(-1);
  const launcher =
    st.launcher === "AT SPEED"
      ? '<span class="ready">READY</span>'
      : st.launcher === "SPINNING UP"
        ? '<span class="spinning">SPINNING</span>'
        : '<span class="idle">IDLE</span>';
  return `<div><span class="lane">${"●".repeat(st.lane)}${"○".repeat(Math.max(0, cap - st.lane))}</span><small>lane</small></div>
    <div>${launcher}<small>launcher</small></div>
    <div>${c ? `${f1(c.cycleS)} s` : "–"}<small>last cycle</small></div>`;
}

function fatal(msg: string) {
  $("fatal").hidden = false;
  $("fatal-card").innerHTML =
    `<h2>The drill cannot start</h2><p>${esc(msg)}</p><p class="dim">The controls come from biobuzz (TeamCode/cheat-sheets/controls.json). Check the connection and reload.</p>`;
}

const alliance = () => modeSel.value.startsWith("alliance");

/** The roles this mode has, in the order controllers bind to them: "robot:role". */
function roles(): string[] {
  const mode = modeSel.value;
  const ops = mode === "two" || mode === "alliance-ops";
  return teams().flatMap((_, k) =>
    ops ? [`${k}:driver`, `${k}:operator`] : [`${k}:driver`],
  );
}
const hasOperator = (k: number) => roles().includes(`${k}:operator`);
const roleName = (role: string) => {
  const [k, r] = role.split(":");
  const who = alliance() ? `${TEAM_NAMES[teams()[Number(k)]]} ` : "";
  return `${who}${r}`;
};

/** Robot 1 is the team picked under Robot; in an alliance its partner is the other. */
function teams(): TeamNumber[] {
  const first = Number(teamSel.value) as TeamNumber;
  return alliance() ? [first, first === 20245 ? 19429 : 20245] : [first];
}

const PHASE_LABEL: Record<DrillSession["phase"], string> = {
  pre: "press Options to start",
  auto: "AUTO",
  transition: "transition",
  teleop: "TeleOp",
  settling: "buzzer: HIVE settling, TIPs still count",
  ended: "ended",
};

/** The Auto the 2:00 drill opens after: ours, as the mentor asked. */
const OPENING_AUTO = "r-solo";

/** The Autos for Full Match, by name, from public/drill/autos/index.json. */
const autoIndex = new Map<string, AutoIndexEntry>();

/**
 * Under the Match picker: which run of the chosen Auto plays, whether it is master's version
 * (autoFreshness), and links to its logs on sim-results and the workflow run.
 */
function showMatchInfo() {
  const el = $("match-info");
  const loaded = matchSel.value
    ? traces.get(traceKey(matchSel.value))
    : undefined;
  const entry = autoIndex.get(matchSel.value);
  const a = loaded?.trace ?? (entry ? nectarIndexEntry(entry, nectar()) : null);
  const missing = loaded
    ? loaded.missing
    : !!entry && nectarTraceFile(matchSel.value, nectar(), entry).missing;
  if (!a) {
    el.hidden = true;
    return;
  }
  const f = autoFreshness(a);
  const tips = a.tipsAt?.length
    ? ` TIPs at ${a.tipsAt.map((t) => `${t.toFixed(1)} s`).join(", ")}.`
    : "";
  const run = [
    a.entry && a.entry !== "alone" ? esc(a.entry) : "alone",
    // A stand-in partner (R-Solo's NECTAR OFF run: partner-leave-park) is named in the entry.
    a.partnerAuto && !a.partnerAuto.startsWith("partner-")
      ? `beside ${esc(autoDisplayName({ auto: a.partnerAuto }))}`
      : "",
    a.scenario === "best" ? "best case" : "",
    `seed ${a.seed}`,
  ]
    .filter(Boolean)
    .join(", ");
  const links = [
    a.logsUrl
      ? `<a href="${esc(a.logsUrl)}" target="_blank" rel="noopener">Logs</a>`
      : "",
    a.runUrl
      ? `<a href="${esc(a.runUrl)}" target="_blank" rel="noopener">run</a>`
      : "",
  ]
    .filter(Boolean)
    .join(" · ");
  // The NECTAR switch: the OFF run's entry says NECTAR OFF; an Auto with no OFF run plays its ON run.
  const nectarNote = missing
    ? ` <span class="stale">⚠ NECTAR OFF: sim-results has no NECTAR OFF run of this Auto, so its AUTO plays the NECTAR ON run (TeleOp still rejects every NECTAR).</span>`
    : a.nectar === null
      ? " One run for both NECTAR settings (no NECTAR row on this Auto or its partner)."
      : "";
  el.innerHTML = `<b>${esc(autoDisplayName(a))}</b>, ${f.fresh === false ? `<span class="stale">⚠ ${esc(f.words)}</span>` : esc(f.words)}: the Java AutoSim's run (${run}).${tips}${nectarNote} ${links}`;
  el.hidden = false;
}

/** A Full Match option: the Auto, its AUTO TIPs and freshness, for the run the NECTAR switch plays. */
function matchLabel(entry: AutoIndexEntry): string {
  const a = nectarIndexEntry(entry, nectar());
  const f = autoFreshness(a);
  const missing = nectarTraceFile(entry.auto, nectar(), entry).missing;
  return `Full match: ${autoDisplayName(a)} (${a.autoTips} AUTO TIP${a.autoTips === 1 ? "" : "s"}${missing ? ", NECTAR ON: no OFF run" : ""}) · ${f.fresh === false ? "⚠ " : ""}${f.words}`;
}

/** Loads an Auto's trace for the NECTAR switch once; "" (the 2:00 drill) needs none. */
async function ensureTrace(auto: string) {
  const n = nectar();
  if (!auto || traces.has(traceKey(auto, n))) return;
  try {
    traces.set(
      traceKey(auto, n),
      await loadNectarTrace(auto, n, autoIndex.get(auto)),
    );
  } catch (e) {
    $("progress").textContent =
      `The Auto ${auto} did not load: ${(e as Error).message}`;
  }
}

function newSession() {
  const mode = modeSel.value as DrillMode;
  session = new DrillSession(
    RAPIER,
    file,
    teams().map((team, k) => ({
      team,
      driverOnly: !hasOperator(k),
    })),
    mode,
    undefined,
    tipSel.value as TipTiming,
    hpSel.value as HumanPlayerKind,
    population(),
  );
  session.pollenOnly = nectar() === "OFF";
  session.cornerWheels = wheelSel.value === "on";
  const trace = traceOf(matchSel.value);
  if (matchSel.value && trace) session.playAuto(trace);
  else {
    // The 2:00 drill opens on the field as our R-Solo leaves it, our robot in our LOADING ZONE
    // (the mentor, 23 Nov 2026); should its trace not load, after a 1-TIP Auto.
    const opening = traceOf(OPENING_AUTO);
    if (opening) {
      session.openingAuto = opening;
      session.openingKind = openSel.value as OpeningKind;
    } else session.opensAfterAuto = true;
  }
  // A match field's dead partner stands at the start of the Auto it would run beside ours.
  // Beside R-Solo the partner keeps out of the way, in our alliance wall's left corner; beside
  // another Auto it stands at its own Auto's start.
  const ours = matchSel.value || OPENING_AUTO;
  // (R-Solo's NECTAR OFF run has a stand-in partner beside it, which the replay poses instead.)
  if (ours === "r-solo" && !session.playback?.trace.partnerFrames)
    session.placeDeadPartnerInCorner();
  const partner = ours === "r-solo" ? null : partnerAutoFor(ours);
  const partnerTrace = partner ? traceOf(partner) : undefined;
  // A pair run poses the partner itself (it runs its half in the replay).
  if (partnerTrace && !session.playback?.trace.partnerFrames)
    session.placeDeadPartner(partnerTrace);
  showMatchInfo();
  $("start").textContent = session.playback
    ? "Start the match (Options)"
    : "Start 2:00 (Options)";
  saved = false;
  $("results").hidden = true;
  showNumbers();
  showHistory();
  Object.assign(window as unknown as Record<string, unknown>, {
    __drill: { session, file, binder },
  });
}

let muted = prefs.muted ?? false;
let audio: AudioContext | undefined;
function soundLabel() {
  $("sound").textContent =
    !muted && audio?.state === "running" ? "Mute sound" : "Enable sound";
}
function unlockSound() {
  if (muted || !window.AudioContext) return;
  audio ??= new AudioContext();
  audio.onstatechange = soundLabel;
  if (audio.state !== "running") void audio.resume().catch(soundLabel);
  soundLabel();
}
function cue(hz: number, seconds: number) {
  if (muted || !audio || audio.state !== "running") return;
  const tone = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;
  tone.frequency.value = hz;
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.1, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, now + seconds);
  tone.connect(gain).connect(audio.destination);
  tone.onended = () => {
    tone.disconnect();
    gain.disconnect();
  };
  tone.start(now);
  tone.stop(now + seconds);
}

function start() {
  if (!session || session.finished) newSession();
  if (session.phase === "pre") {
    if (
      !muted &&
      audio?.state === "suspended" &&
      navigator.userActivation?.isActive
    )
      void audio
        .resume()
        .then(() => cue(520, 0.22))
        .catch(soundLabel);
    else cue(520, 0.22);
  }
  session.start();
}

function showControls() {
  const c = new Controls(file);
  for (const pad of ["DRIVER", "OPERATOR"] as Pad[]) {
    const rows = c
      .bindings(pad)
      .map(
        (b) =>
          `<tr><td>${esc(c.label(b.action))}</td><td>${esc(b.description.replace(/^\*/, ""))}${b.description.startsWith("*") ? ' <span class="dim">(work in progress)</span>' : ""}</td></tr>`,
      )
      .join("");
    $(pad === "DRIVER" ? "driver-controls" : "operator-controls").innerHTML =
      rows;
  }
}

function showNumbers() {
  $("numbers").innerHTML = teams().map(numbersFor).join("");
}

function numbersFor(team: TeamNumber) {
  const p = PRESETS[team];
  return `<p><b>${TEAM_NAMES[team]}</b></p><table>
    <tr><td>Top speed (forward / 45° / sideways)</td><td>${p.envelope.topInPerS.join(" / ")} in/s</td></tr>
    <tr><td>Acceleration (forward / 45° / sideways)</td><td>${p.envelope.accelInPerS2.join(" / ")} in/s²</td></tr>
    <tr><td>Turn</td><td>${p.turnRateDegPerS}°/s</td></tr>
    <tr><td>FLOWER pick</td><td>${p.flowerPick.seconds} s</td></tr>
    <tr><td>GARDEN gather</td><td>${p.gardenGather.seconds} s</td></tr>
    <tr><td>Lane</td><td>${p.laneCapacity}</td></tr>
    <tr><td>Fire to gate</td><td>${p.spinUpFromIdleS} s idle, ${p.spinUpWhenSpunS} s spun up</td></tr>
    <tr><td>Gate to 4th ball</td><td>${p.gateToLastOfFourS} s</td></tr>
    <tr><td>Firing arc</td><td>${p.enforceFiringArc ? "enforced" : "not enforced (RobotDifferences)"}</td></tr>
  </table><p>${p.sources.map(esc).join("; ")}.</p>`;
}

const modeName = (m: string) =>
  m === "two"
    ? "two players"
    : m === "driver"
      ? "driver only"
      : m === "alliance"
        ? "alliance, drivers"
        : "alliance, drivers and operators";

function showHistory(list: StoredRun[] = loadHistory()) {
  const team = Number(teamSel.value);
  const ally = alliance();
  const mine = list
    .filter((r) => r.team === team && r.mode.startsWith("alliance") === ally)
    .slice(-8)
    .reverse();
  const timing = tipSel.value as TipTiming;
  const best = ally
    ? bestRun(list, team, modeSel.value, timing)
    : bestRun(mine, team, undefined, timing);
  if (!mine.length) {
    $("history").textContent = ally
      ? "No alliance runs on this laptop yet."
      : `No ${team} runs on this laptop yet.`;
    return;
  }
  $("history").innerHTML =
    (best
      ? `<p>Best: <b>${best.tips} TIPs</b>${best.goalAtS != null ? `, 7th at ${clock(best.goalAtS)}` : ""}, median cycle ${f1(best.medianCycleS ?? NaN)} s (${modeName(best.mode)}, ${TIP_TIMINGS.find((t) => t.value === timing)?.label}, ${best.date.slice(0, 10)})</p>`
      : "") +
    `<table>${mine.map((r) => `<tr><td>${r.date.slice(5, 16).replace("T", " ")}</td><td>${r.tips} TIPs · ${r.cycles} cycles · med ${f1(r.medianCycleS ?? NaN)} s</td></tr>`).join("")}</table>`;
}

/**
 * The heading-lock comparison (R1 held at some point in a cycle, or not), once a run has both, so a
 * driver can feel the difference; "" before.
 */
function lockLine(cycles: CycleResult[]): string {
  const k = lockComparison(cycles);
  if (!k) return "";
  const d = k.withMedianS - k.withoutMedianS;
  return `<div class="dim">R1 heading lock: median ${f1(k.withMedianS)} s (${k.withN}) · without ${f1(k.withoutMedianS)} s (${k.withoutN}) · ${d <= 0 ? `${f1(-d)} s faster` : `${f1(d)} s slower`} with it</div>`;
}

function cycleTable(x: RobotRunResult) {
  const rows = x.cycles
    .map(
      (c) =>
        `<tr><td>${c.n}</td><td>${f1(c.atS)}</td><td class="${c.cycleS <= BUDGET_S && c.balls >= BUDGET_PIECES ? "goal" : ""}">${f1(c.cycleS)}</td><td>${f1(c.toPiecesS)}</td><td>${f1(c.pickUpS)}</td><td>${f1(c.driveLoadedS)}</td><td>${f1(c.spinUpAimS)}</td><td>${f1(c.feedS)}</td><td>${c.balls}${c.emptyFeeds ? ` (+${c.emptyFeeds} empty)` : ""}</td><td>${c.headingLock ? "R1" : ""}</td></tr>`,
    )
    .join("");
  const picks = x.pickUps
    .map((p) => `${f1(p.s)} s (${p.pieces} in${p.full ? "" : ", fired short"})`)
    .join(" · ");
  const c = x.cycles.map((q) => q.cycleS).sort((a, b) => a - b);
  const p = fullPickUps(x.pickUps).sort((a, b) => a - b);
  return `<p>Cycles: best ${f1(c[0] ?? NaN)} s, median ${f1(c[Math.floor(c.length / 2)] ?? NaN)} s against the ${BUDGET_S} s budget with ${BUDGET_PIECES} pieces. Pick-ups (full loads of ${BUDGET_PIECES}): ${p.length ? `best ${f1(p[0])} s, median ${f1(p[Math.floor(p.length / 2)])} s` : "none yet"}.</p>
    <table><tr><th>#</th><th>at</th><th>cycle</th><th>to pieces</th><th>pick up</th><th>drive loaded</th><th>spin-up and aim</th><th>feed</th><th>balls</th><th>lock</th></tr>${rows || '<tr><td colspan="10">No volley this run.</td></tr>'}</table>${lockLine(x.cycles)}
    <p class="dim">Pick-ups: ${picks || "–"}</p>`;
}

/**
 * Who is playing, as typed on this laptop (kept for next time). Solo: the driver and operator. The
 * alliance modes: each robot's driver (and operator), labelled with its team and kept by team, so
 * the sheet's row names the pair (stats.rowPeople).
 */
const driverIn = $<HTMLInputElement>("driver");
const operatorIn = $<HTMLInputElement>("operator");
const robotIn = [0, 1].map((k) => ({
  driver: $<HTMLInputElement>(`driver-${k}`),
  operator: $<HTMLInputElement>(`operator-${k}`),
}));
function people(): Who {
  const who: Who = {
    driver: driverIn.value.trim(),
    operator: operatorIn.value.trim(),
  };
  if (!alliance()) return who;
  const robots = teams().map((team, k) => ({
    team,
    driver: robotIn[k].driver.value.trim(),
    operator: hasOperator(k) ? robotIn[k].operator.value.trim() : "",
  }));
  return { driver: robots[0].driver, operator: robots[0].operator, robots };
}
function showPeople() {
  const p = loadPeople();
  if (!driverIn.value) driverIn.value = p.driver;
  if (!operatorIn.value) operatorIn.value = p.operator;
  $("people").innerHTML = p.names
    .map((n) => `<option value="${esc(n)}"></option>`)
    .join("");
}
/** The name fields for the mode: solo's two, or each alliance robot's, labelled and filled by team. */
function showPeopleFields() {
  const all = alliance();
  $("solo-driver").hidden = all;
  $("solo-operator").hidden = all;
  const kept = loadPeople().robots ?? {};
  const ts = teams();
  robotIn.forEach((f, k) => {
    const team = ts[k];
    const shown = all && team !== undefined;
    for (const role of ["driver", "operator"] as const) {
      const on = shown && (role === "driver" || hasOperator(k));
      f[role].closest("label")!.hidden = !on;
      if (!on) continue;
      $(`${role}-${k}-label`).textContent = `${team} ${role}`;
      f[role].value = kept[team]?.[role] ?? "";
    }
  });
}
for (const el of [driverIn, operatorIn])
  el.onchange = () => {
    savePeople(driverIn.value, operatorIn.value);
    showPeople();
  };
robotIn.forEach((f, k) => {
  for (const el of [f.driver, f.operator])
    el.onchange = () => {
      saveRobotPeople(teams()[k], f.driver.value, f.operator.value);
      showPeople();
    };
});

/**
 * Sound: the browser lets a page play only after a click or a key, so the first one anywhere
 * unlocks it (unless muted), and the button mutes and unmutes. Wired once, at load.
 */
const unlockOnGesture = (event: Event) => {
  if (event.target === $("sound") || audio?.state === "running") return;
  unlockSound();
};
document.addEventListener("click", unlockOnGesture, true);
document.addEventListener("keydown", unlockOnGesture, true);
$("sound").onclick = () => {
  muted = !muted && audio?.state === "running";
  if (!muted) unlockSound();
  soundLabel();
  savePrefs();
};
soundLabel();

/** The team sheet's line: where runs go, and what is waiting to. */
function sheetStatus(
  res?: { sent: number; waiting: number; url: string },
  target = "sheet-status",
) {
  const el = document.getElementById(target);
  if (!el) return;
  const url = res?.url ?? sheetUrl();
  if (!url) {
    el.textContent = `No team sheet set up on this laptop yet: runs are kept here${res?.waiting ? ` (${res.waiting} waiting)` : ""} and go once it is (docs/drill-stats.md).`;
    return;
  }
  el.textContent = res
    ? res.waiting
      ? `Couldn't reach the team sheet: ${res.waiting} run${res.waiting === 1 ? "" : "s"} waiting, sent with the next run.`
      : res.sent
        ? `Sent to the team sheet (${res.sent} run${res.sent === 1 ? "" : "s"}).`
        : "Nothing new to send to the team sheet."
    : "Runs go to the team sheet when they finish.";
}

/** Who played, for the results card: the driver (and operator), or who drove which robot. */
function whoLine(who: Who): string {
  const one = (p: { driver: string; operator: string }) =>
    `${esc(p.driver || "no driver named")}${p.operator ? ` with ${esc(p.operator)} operating` : ""}`;
  if (who.robots?.length)
    return who.robots
      .map((p) => `${esc(TEAM_NAMES[p.team as TeamNumber])}: ${one(p)}`)
      .join("; ");
  return who.driver ? one(who) : "No driver named";
}

function showResults(r: RunResult) {
  const list = saveRun(summarize(r, rowPeople(r, people())));
  void sendRows([rowFromRun(r, people())]).then((res) => {
    sheetStatus(res, "results-sheet");
    sheetStatus(res);
  });
  showHistory(list);
  const best = bestRun(list, r.team, r.mode, r.tipTiming, r.auto?.name ?? "");
  const total = r.tips + (r.auto?.tips ?? 0) + (r.openingTips ?? 0);
  const isBest = best && best.date === r.date;
  const who = r.mode.startsWith("alliance")
    ? `Alliance: ${r.robots.map((x) => TEAM_NAMES[x.team]).join(" and ")}, ${r.mode === "alliance" ? "a driver each" : "a driver and an operator each"}`
    : `${TEAM_NAMES[r.team]}, ${r.mode === "two" ? "driver + operator" : "driver only"}`;
  const timingLabel = TIP_TIMINGS.find((t) => t.value === r.tipTiming)?.label;
  const hpLabel = HUMAN_PLAYERS.find((t) => t.value === r.humanPlayer)?.label;
  const rejects = r.robots.reduce((a, x) => a + x.rejects, 0);
  const nectarLine = `<p>NECTAR (${hpLabel}): ${r.nectarEntered} of 5 entered, ${r.robots.reduce((a, x) => a + x.nectarLaunched, 0)} fired${rejects ? `; ${rejects} of the other alliance's rejected at the lane` : ""}.</p>`;
  const robots = r.mode.startsWith("alliance")
    ? r.robots
        .map(
          (x) =>
            `<h3>${TEAM_NAMES[x.team]} <span class="dim">· the ${x.end} end · ${x.balls} balls · ${x.volleys} volleys, ${x.volleysOffEnd} off its end, ${x.volleysAtDown} at a down CELL · ${x.nectarLaunched} NECTAR fired</span></h3>${cycleTable(x)}`,
        )
        .join("")
    : cycleTable(r.robots[0]);
  $("results-card").innerHTML = `
    <h2>${total >= GOAL_TIPS ? `<span class="goal">${total} TIPs: goal!</span>` : `<span class="miss">${total} of ${GOAL_TIPS} TIPs</span>`}${isBest ? ' <span class="goal">· new best</span>' : ""}</h2>
    ${r.auto ? `<p><b>Full match, ${esc(r.auto.name)}:</b> AUTO ${r.auto.tips} TIP${r.auto.tips === 1 ? "" : "s"} + TeleOp ${r.tips} = <b>${total}</b>, 7 ${total >= GOAL_TIPS ? "reached" : "not reached"}. <span class="dim">The AUTO is the Java AutoSim's typical run (seed ${r.auto.seed}, design "${esc(r.auto.design ?? "?")}").</span></p>` : ""}
    ${r.openingTips ? `<p>${r.openingAuto ? `Opened on ${esc(r.openingAuto)}'s ${r.openingTips}-TIP outcome (AUTO: ${r.openingTips} TIP${r.openingTips === 1 ? "" : "s"}${r.openingCell ? `, ${r.openingCell} in CELL` : ""}), our robot in our LOADING ZONE` : `Opened after a ${r.openingTips}-TIP Auto (our 4 preloads tipped our CELL before 2:00)`}: AUTO ${r.openingTips} + TeleOp ${r.tips} = <b>${total}</b>, 7 ${total >= GOAL_TIPS ? "reached" : "not reached"}.</p>` : ""}
    <p>${who}, ${timingLabel}, ${r.nectar === "ON" ? "NECTAR ON (the colour gate keeps our NECTAR)" : "NECTAR OFF (POLLEN only: every NECTAR rejected at the intake)"}${r.auto?.nectar && r.nectar && r.auto.nectar !== r.nectar ? ` <span class="dim">(the AUTO ran NECTAR ${r.auto.nectar}: no NECTAR ${r.nectar} run of it)</span>` : ""}${r.cornerWheels ? "" : ", without the corner wheels"}. ${r.balls} balls launched${r.goalAtS != null ? `; the 7th TIP settled at ${clock(r.goalAtS)} of 2:00` : ""}.
    TIPs settled at ${r.tipTimes.map((t) => f1(t)).join(", ") || "–"} s.</p>
    ${r.opponents ? `<p>Opponents (planner, ${r.opponents.skill}-TIP skill): ${r.opponents.tips} TIP${r.opponents.tips === 1 ? "" : "s"}. ${session.deadPartnerAt ? ` Our partner stood dead at ${esc(session.deadPartnerAt)}.` : ""}</p>` : ""}
    ${nectarLine}
    ${robots}
    ${best && !isBest ? `<p class="dim">Best ${modeName(r.mode)} run on this laptop: ${best.tips} TIPs${best.goalAtS != null ? `, 7th at ${clock(best.goalAtS)}` : ""}, median cycle ${f1(best.medianCycleS ?? NaN)} s.</p>` : ""}
    <p class="dim">${whoLine(people())} · <span id="results-sheet">Sending to the team sheet…</span></p>
    <p><button class="primary" id="again">Run again (Options)</button>
    <button id="setup-after-run">Back to setup</button></p>`;
  $("results").hidden = false;
  $("setup-after-run").onclick = () => {
    newSession();
    setDrive(false);
    panelChoice = true;
    layout();
    matchSel.focus();
  };
  $("again").onclick = () => {
    newSession();
    start();
  };
}

/** biobuzz's Match page export (./matchPage.ts), or null until it loads or with an older biobuzz. */
let matchPage: MatchPageFile | null = null;

/**
 * The simulated Driver Station (mentor, 26 Nov 2026): robot k's Match page as the robot writes it,
 * from biobuzz's export, in the field's bottom-right corner (small in drive mode, like the phone on
 * the drive team's table). It replaces the drill's own status box, so drivers practise reading the
 * real thing.
 */
function driverStation(k: number): string {
  const t = session.teleops[k];
  if (!matchPage || !t) return "";
  const st = t.status(),
    cap = session.presets[k].laneCapacity;
  const lines = matchPageLines(matchPage, {
    status: st,
    lane: st.lane,
    laneFull: st.lane >= cap,
    intakeRunning: true,
  });
  return `<div class="ds-bar">Driver Station · ${session.slots[k].team} TeleOp</div><div class="ds-page">${lines.map((l) => `<div>${dsHtml(l)}</div>`).join("")}</div>`;
}

function robotBox(k: number) {
  const st = session.teleops[k].status();
  const head =
    session.teleops.length > 1
      ? `<b>${TEAM_NAMES[session.slots[k].team]}</b> <span class="dim">gamepad ${k + 1} · the ${session.ends[k]} end</span><br>`
      : "";
  return `<div class="robot-box">${head}${st.nearCellUp ? '<b style="color:var(--ok)">OUR CELL UP</b>' : '<b style="color:var(--warn)">OUR CELL DOWN: LOAD 4</b>'} <span class="dim">(${st.nearCell} end)</span><br>
    Turret <span class="tag ${st.turretMode === "AIM" ? "aim" : "locked"}">${st.turretMode}</span> ${st.insideArc ? "" : '<span style="color:var(--warn)">aim behind the arc</span>'}<br>
    Lane ${"●".repeat(st.lane)}${"○".repeat(Math.max(0, session.presets[k].laneCapacity - st.lane))}${session.teleops[k].rejectAllNectar ? ' <span class="dim">POLLEN only</span>' : ""} · launcher ${st.launcher}${st.gateOpen ? " · <b>feeding</b>" : ""}<br>
    ${st.routine ?? (st.arcTurning ? "arc turn" : st.chassisAiming ? "turning onto the CELL" : st.headingLock ? `heading lock: ${st.headingLock}` : st.slow ? "slow" : "&nbsp;")}${st.aimTrimDeg ? ` · aim trim ${st.aimTrimDeg.toFixed(1)}°` : ""}${st.nectarGate ? `<br><span style="color:var(--warn)">${st.nectarGate}</span>` : ""}</div>`;
}

function readoutBox(k: number) {
  const r = session.readouts[k],
    p = r.pickUps.at(-1),
    c = r.cycles.at(-1),
    s = r.stats();
  const head =
    session.teleops.length > 1
      ? `<div><b>${TEAM_NAMES[session.slots[k].team]}</b></div>`
      : "";
  return `<div class="readout-box">${head}${[
    p
      ? `<div class="big ${p.full ? "ok" : "warn"}">PICK-UP ${f1(p.s)} s (${p.pieces} in)</div>`
      : "",
    c
      ? `<div class="big ${c.cycleS <= BUDGET_S && c.balls >= BUDGET_PIECES ? "ok" : ""}">CYCLE ${f1(c.cycleS)} s · ${c.balls} ball${c.balls === 1 ? "" : "s"}</div><div>to pieces ${f1(c.toPiecesS)} | pick ${f1(c.pickUpS)} | loaded ${f1(c.driveLoadedS)} | spin+aim ${f1(c.spinUpAimS)} | feed ${f1(c.feedS)}${c.emptyFeeds ? ` · +${c.emptyFeeds} empty feed${c.emptyFeeds === 1 ? "" : "s"}` : ""}${c.earlyPresses ? ` · ${c.earlyPresses} early press${c.earlyPresses === 1 ? "" : "es"}` : ""}</div>`
      : "",
    `<div class="dim">${r.cycles.length ? `cycle best ${f1(s.bestCycleS)} · median ${f1(s.medianCycleS)} s (${r.cycles.length})` : "PRACTICE: fire a volley to time a cycle"}${fullPickUps(r.pickUps).length ? ` · pick-up best ${f1(s.bestPickUpS)} · median ${f1(s.medianPickUpS)}` : ""}</div>`,
    lockLine(r.cycles),
  ].join("")}</div>`;
}

/**
 * The human player: NECTAR left, and what they wait for, in the playbook's words. Off the field
 * (mentor, 26 Nov 2026): in the side panel's first section, and in drive mode beside the clock while
 * H shows it.
 */
function humanPlayerCard() {
  const hp = session.hp;
  if (!hp) {
    const left = session.sim.stash[session.sim.alliance];
    return `<div class="dim">NCSSM's human player</div><div class="nectar">NECTAR ${"●".repeat(left)}${"○".repeat(Math.max(0, 5 - left))}</div>`;
  }
  const v = hp.view(session.remainingS, session.tips.length);
  return `<div class="dim">our playbook</div><div class="nectar">NECTAR ${"●".repeat(v.left)}${"○".repeat(Math.max(0, 5 - v.left))}${v.owed ? ` · ${v.owed} may go in` : ""}</div><div class="dim">${esc(v.waiting) || "&nbsp;"}</div>`;
}

/** Shows the human player's card: the side panel open at it, or in drive mode the card by the clock. */
function toggleHumanPlayer() {
  if (document.body.classList.contains("drive")) {
    const mini = $("hp-mini");
    mini.hidden = !mini.hidden;
  } else {
    const panelOpen = !document.body.classList.contains("panel-closed");
    const top = $("panel").scrollTop < 8;
    if (panelOpen && top) togglePanel();
    else {
      if (!panelOpen) togglePanel();
      $("hp-section").scrollIntoView({ block: "start" });
    }
  }
  $("hp-btn").setAttribute(
    "aria-pressed",
    String(
      document.body.classList.contains("drive")
        ? !$("hp-mini").hidden
        : !document.body.classList.contains("panel-closed"),
    ),
  );
}

/** Which opening this run had, once it has started: "AUTO: 1 TIP, 6 in CELL" or "AUTO: 2 TIPs". */
function openingLabel(): string {
  if (session.playback || !session.openingAuto || session.phase === "pre")
    return "";
  const n = session.openingTips;
  return `AUTO: ${n} TIP${n === 1 ? "" : "s"}${session.openingCell ? `, ${session.openingCell} in CELL` : ""}`;
}

function hud() {
  $("clock").innerHTML =
    `${clock(Math.ceil(session.remainingS))}<small>${PHASE_LABEL[session.phase]}${session.playback && session.phase !== "teleop" && session.phase !== "ended" ? ` · ${esc(autoDisplayName(session.playback.trace))}${session.playback.trace.master ? ` <span class="${session.playback.trace.master.fresh ? "" : "stale"}">${esc(autoFreshness(session.playback.trace).fresh ? "master" : "⚠ not master's")}</span>` : ""}` : ""}</small>`;
  const autoTips = session.playback
    ? session.totalTips - session.tips.length
    : 0;
  $("tips").innerHTML =
    `${session.totalTips} / ${GOAL_TIPS}<small>${session.teleops.length > 1 ? "alliance " : ""}TIPs<span class="detail">${session.playback ? ` (AUTO ${autoTips})` : ""}${openingLabel() ? ` · ${openingLabel()}` : ""}${session.replayPieces ? "" : ` · CELL ${session.sim.cellCount(session.sim.alliance)} in`}</span></small>`;
  const all = session.teleops.map((_, k) => k);
  $("robot").innerHTML = all.map(robotBox).join("");
  if (matchPage) $("ds").innerHTML = driverStation(0);
  $("note").textContent = session.teleops
    .map((t, k) => {
      const n = t.status().note;
      return n && session.teleops.length > 1
        ? `${session.slots[k].team}: ${n}`
        : n;
    })
    .filter(Boolean)
    .join(" · ");
  if (readoutOpen) $("readout-body").innerHTML = all.map(readoutBox).join("");
  const hpCard = humanPlayerCard();
  $("hp-card").innerHTML = hpCard;
  if (!$("hp-mini").hidden)
    $("hp-mini").innerHTML = `<b>Human player</b>${hpCard}`;
  if (document.body.classList.contains("drive"))
    $("mini").innerHTML = miniBox();
}

/**
 * The Controllers panel, the start screen: each role binds to the controller that presses Cross
 * (A on an Xbox pad) while it waits, in order. A controller that never presses is never used, so
 * another device in the browser's list (a virtual pad, a wheel) cannot drive the robot.
 */
function padsLine(list: Gamepad[]) {
  const ops = roles().some((r) => r.endsWith(":operator"));
  // The operator's layout shows only when someone runs it.
  $("operator-section").hidden = !ops;
  $("driver-pads").textContent = alliance() ? "one per robot" : "";
  const waiting = binder.waiting();
  const rows = roles()
    .map((role) => {
      const g = binder.boundPad(role, list);
      const cell = g
        ? `${esc(g.id.replace(/\s*\(.*\)$/, ""))} <span class="dim">(index ${g.index})</span>`
        : role === waiting
          ? '<b style="color:var(--warn)">press Cross (A) on this controller</b>'
          : '<span class="dim">waiting</span>';
      return `<tr><td>${roleName(role)}</td><td>${cell}</td></tr>`;
    })
    .join("");
  const idle = list.filter((g) => !binder.roleOf(g)).length;
  $("pads").innerHTML =
    `<table>${rows}</table>` +
    (idle
      ? `<div class="dim">${idle} other controller${idle === 1 ? "" : "s"} connected, not used until one presses Cross (A).</div>`
      : "") +
    (ops
      ? ""
      : `<div>${alliance() ? "Each robot has a driver alone" : "Driver only"}: the turret aims (AIM), nobody runs the operator's buttons.</div>`) +
    '<p><button id="rebind" type="button">Bind again</button></p>';
  $("rebind").onclick = () => {
    binder.clear();
    padsKey = "";
  };
}

let nextHudAt = 0;
let lastFrame = performance.now();
let padsKey = "";
let decoder: PadDecoder;
const binder = new PadBinder();
let debugAt = 0;

/**
 * The live readout under Controllers: each pad's mapping, raw axes and buttons, and what the
 * drill reads from them (drive, turn, L2, R2), so a pad that drives on its own shows why.
 */
function padDebug(list: Gamepad[], read: DecodedPad[]) {
  // Each robot's pose, so a creep with the sticks let go shows here as well as on the field.
  const poses = session.teleops
    .map((_, k) => {
      const v = session.sim.view(k),
        p = v.robot.translation();
      const who = session.teleops.length > 1 ? `${session.slots[k].team} ` : "";
      return `<div><code>${who}pose x ${(p.x / IN).toFixed(1)} in, y ${(-p.z / IN).toFixed(1)} in, heading ${((v.heading * 180) / Math.PI).toFixed(1)}°</code></div>`;
    })
    .join("");
  if (!list.length) {
    $("pad-debug").innerHTML = poses;
    return;
  }
  const f = (v: number) => (v >= 0 ? " " : "") + v.toFixed(2);
  $("pad-debug").innerHTML =
    poses +
    list
      .map((g, i) => {
        const d = read[i];
        const pressed = g.buttons
          .map((b, k) => (b.pressed || b.value > 0.5 ? k : -1))
          .filter((k) => k >= 0);
        const warn = d.standard
          ? ""
          : `<div style="color:var(--warn)">Not the browser's standard mapping ("${esc(g.mapping || "none")}"). The drill read the sticks and triggers by where they rest (sticks: axes ${d.axisOf.lx}, ${d.axisOf.ly}, ${d.axisOf.rx}; L2 ${d.axisOf.l2}, R2 ${d.axisOf.r2}); its buttons may be off. Chrome or Edge, or a USB cable, gives the standard mapping.</div>`;
        const role = binder.roleOf(g);
        return `<div class="pad-debug"><b>Index ${g.index}</b> · ${role ? `<b>${roleName(role)}</b>` : '<span class="dim">not bound: ignored</span>'} <span class="dim">${esc(g.id)} · mapping ${esc(g.mapping || "none")}</span>${warn}
        <div><code>axes ${g.axes.map(f).join(" ")}</code></div>
        <div><code>buttons ${pressed.join(" ") || "–"}</code></div>
        <div><code>drill: drive ${f(d.lx)} ${f(d.ly)} turn ${f(d.rx)} L2 ${d.l2.toFixed(2)} R2 ${d.r2.toFixed(2)}</code></div></div>`;
      })
      .join("");
}
function frame(now: number) {
  const dt = Math.min(0.1, Math.max(0, (now - lastFrame) / 1000));
  lastFrame = now;
  // Controllers only, in the browser's order: a pad's motion sensors are not a pad.
  const list = connectedPads([...(navigator.getGamepads?.() ?? [])]);
  binder.setRoles(roles());
  binder.update(list);
  const read = list.map((g) => decoder.read(g));
  const key =
    list.map((g) => `${g.index}${g.id}${binder.roleOf(g) ?? ""}`).join("|") +
    modeSel.value;
  if (key !== padsKey) {
    padsKey = key;
    padsLine(list);
  }
  // Options on a bound controller starts (or restarts after the results), as Enter does.
  const bound = list.map((g) => !!binder.roleOf(g));
  const startBtn = read.some((d, i) => bound[i] && d.options);
  if (startBtn && !startWas) {
    if (session.finished) newSession();
    start();
  }
  startWas = startBtn;
  // The touchpad's click (button 17 in the standard mapping) toggles drive mode.
  const driveBtn = list.some((g, i) => bound[i] && !!g.buttons[17]?.pressed);
  if (driveBtn && !driveBtnWas) toggleDrive();
  driveBtnWas = driveBtn;
  const viewBtn = read.some((d, i) => bound[i] && d.share);
  if (viewBtn && !viewWas) cycleCamera();
  viewWas = viewBtn;
  const padOf = (role: string) => {
    const g = binder.padFor(role, list);
    return g ? read[list.indexOf(g)] : decoder.read(null);
  };
  if (now - debugAt > 200) {
    debugAt = now;
    padDebug(list, read);
  }
  const previousPhase = session.phase;
  const previousTips = session.totalTips;
  const previousShots = session.teleops.reduce((n, t) => n + t.launched, 0);
  session.advanceAll(
    dt,
    teams().map((_, k) => ({
      driver: padOf(`${k}:driver`),
      operator: padOf(`${k}:operator`),
    })),
  );
  // The buzzer sounds once, as the HIVE starts settling; the run ends quietly once it has.
  if (session.phase !== previousPhase && previousPhase !== "settling")
    cue(session.over ? 220 : 660, session.over ? 0.55 : 0.25);
  else if (session.totalTips > previousTips) cue(880, 0.25);
  else if (session.teleops.reduce((n, t) => n + t.launched, 0) > previousShots)
    cue(330, 0.08);
  if (session.finished && !saved) {
    saved = true;
    showResults(session.result());
  }
  view.sync(
    session.sim,
    // Ours (driven), our dead partner (our other robot), and the opponents (team 0: a blue box).
    session.sim.robots.map((r, k) => {
      const t = session.teleops[k];
      if (t)
        return {
          team: session.slots[k].team,
          turretDeg: t.turretDeg,
          // During a full match's AUTO the TeleOp is not running: after PLAY the light is green
          // when the lane is full and off otherwise (no fire held, no arc).
          light:
            session.phase === "auto" || session.phase === "transition"
              ? r.carried.length >= session.presets[k].laneCapacity
                ? "green"
                : null
              : t.light.colour(session.t * 1000),
          cornerWheels: t.cornerWheels,
          stickDeg: k === 0 ? session.replayStickDeg : null,
          cornerWheelsTurning: t.cornerWheelsRunning,
        };
      return r.alliance === session.sim.alliance
        ? {
            team: session.slots[0].team === 20245 ? 19429 : 20245,
            turretDeg: 0,
            aim: false,
          }
        : { team: 0, turretDeg: 0, aim: false };
    }),
    true,
    session.replayPieces,
  );
  if (now >= nextHudAt || previousPhase !== session.phase) {
    hud();
    layout();
    nextHudAt = now + 100;
  }
  requestAnimationFrame(frame);
}

function cycleCamera() {
  const i = CAMERAS.indexOf(view.mode);
  view.mode = CAMERAS[(i + 1) % CAMERAS.length];
  camSel.value = view.mode;
  savePrefs();
}

async function main() {
  showPeople();
  showPeopleFields();
  // Anything that could not go last time goes now.
  void sendRows([]).then((res) => sheetStatus(res));
  $("send-saved").onclick = () => {
    $("sheet-status").textContent = "Sending this laptop's saved runs…";
    void sendRows(loadHistory().map((x) => rowFromStored(x))).then((res) =>
      sheetStatus(res),
    );
  };
  try {
    await RAPIER.init();
    const loaded = await loadControls();
    file = loaded.file;
    // The robot's Match page (biobuzz's export); the old status box stays until it loads.
    void loadMatchPage().then((m) => {
      matchPage = m;
      document.body.classList.toggle("has-ds", !!m);
    });
    $("controls-source").textContent =
      `From biobuzz's controls export (${loaded.from.includes("raw.githubusercontent") ? "GitHub, master" : "this site's mirror"}): ${file.about}`;
  } catch (e) {
    fatal((e as Error).message);
    return;
  }
  showControls();
  decoder = new PadDecoder(file.triggerPressed);
  $("rezero").onclick = () =>
    decoder.rezero(connectedPads([...(navigator.getGamepads?.() ?? [])]));
  view = new DrillView(
    $("canvas") as HTMLCanvasElement,
    (m) => ($("progress").textContent = m ?? ""),
    PRESETS[20245].frameIn * IN,
  );
  view.mode = (camSel.value as CameraMode) || "driver";
  view.look = lookSel.value === "cad" ? "cad" : "toy";
  view.labels = labelSel.value === "on";
  await ensureTrace(OPENING_AUTO);
  await ensureTrace(partnerAutoFor(OPENING_AUTO) ?? "");
  newSession();
  $("start").onclick = () => start();
  $("reset").onclick = () => newSession();
  if (prefs.population) popSel.value = prefs.population;
  if (!popSel.value) popSel.value = "empty";
  for (const sel of [
    teamSel,
    modeSel,
    tipSel,
    hpSel,
    popSel,
    openSel,
    wheelSel,
  ])
    sel.onchange = () => {
      savePrefs();
      padsKey = "";
      showPeopleFields();
      newSession();
    };
  // The NECTAR switch picks the Autos' runs too: the right traces, then a new session.
  nectarSel.onchange = async () => {
    savePrefs();
    padsKey = "";
    for (const o of matchSel.options) {
      const a = autoIndex.get(o.value);
      if (a) o.textContent = matchLabel(a);
    }
    showMatchInfo();
    await ensureTrace(OPENING_AUTO);
    await ensureTrace(matchSel.value);
    await ensureTrace(partnerAutoFor(matchSel.value || OPENING_AUTO) ?? "");
    newSession();
  };
  matchSel.onchange = async () => {
    savePrefs();
    showMatchInfo(); // from the index at once; again once the trace has loaded
    await ensureTrace(matchSel.value);
    await ensureTrace(partnerAutoFor(matchSel.value) ?? "");
    newSession();
  };
  // The Autos for Full Match, from public/drill/autos/index.json (scripts/drill-auto-traces.py).
  void loadAutoIndex()
    .then(async (autos) => {
      for (const a of autos) {
        const o = document.createElement("option");
        o.value = a.auto;
        autoIndex.set(a.auto, a);
        o.textContent = matchLabel(a);
        matchSel.append(o);
      }
      const want = prefs.match;
      if (want && autos.some((a) => a.auto === want)) {
        matchSel.value = want;
        await ensureTrace(want);
        await ensureTrace(partnerAutoFor(want) ?? "");
        newSession();
      }
    })
    .catch(() => {
      /* no Autos published: the 2:00 drill only */
    });
  camSel.onchange = () => {
    view.mode = camSel.value as CameraMode;
    savePrefs();
  };
  lookSel.onchange = () => {
    view.look = lookSel.value === "cad" ? "cad" : "toy";
    savePrefs();
  };
  labelSel.onchange = () => {
    view.labels = labelSel.value === "on";
    savePrefs();
  };
  addEventListener("keydown", (e) => {
    if ((e.target as HTMLElement).closest("select, input, button, a")) return;
    if (e.key === "Enter") start();
    else if (e.key === "r" || e.key === "R") newSession();
    else if (e.key === "c" || e.key === "C") cycleCamera();
    else if (e.key === "f" || e.key === "F") toggleDrive();
    else if (e.key === "s" || e.key === "S") togglePanel();
    else if (e.key === "h" || e.key === "H") toggleHumanPlayer();
  });
  $("drive-btn").onclick = () => setDrive(true);
  $("drive-exit").onclick = () => setDrive(false);
  $("panel-btn").onclick = () => togglePanel();
  $("hp-btn").onclick = () => toggleHumanPlayer();
  requestAnimationFrame(frame);
}

void main();
