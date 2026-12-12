<script lang="ts">
  /**
   * Auto Match Planning (match.html), made for the pit tablets (Alcatel 9007T, Android 5.1, old
   * Chrome): one of our Autos or a partner stand-in from each start, run together by the preview
   * (partner/beside.ts). Nothing to drag or pan: the Autos picked, the partner's times set with −
   * and +, what happens read off one card (contact, each TIP's last ball and CELL up, each park),
   * and the field, a fixed size, animated only while Play is on, from the look already worked
   * out. The look is worked out once per change; each TIP's miss only when it is tapped.
   * One of our Autos shows its INIT rows as the Driver Station does (biobuzz InitOptions): its
   * wait's time, − and + a second, and each route choice's two legs.
   * Everything it needs is built in (autos.ts), so it works with no internet.
   */
  import MatchField from "./MatchField.svelte";
  import { Pause, Play } from "@lucide/svelte";
  import { marksOf, routesOf } from "../partner/field";
  import {
    OUR_COLOR,
    PARTNER_COLOR,
    initWait,
    routeChoices,
    runBeside,
    withInitWait,
    type BesideResult,
    type Look,
  } from "../partner/beside";
  import {
    ourAutos,
    experimentAutos,
    ourValues,
    standIns,
    SOURCE,
    type OurAuto,
    type Side,
  } from "./autos";
  import {
    knobsOf,
    parkOf,
    withKnobs,
    PARK_KEY,
    PARK_Y_MAX,
    PARK_Y_MIN,
    type KnobSetting,
  } from "./knobs";
  import { SHOW_PAIRS, SHOW_SAY } from "./show";

  const autos = [...ourAutos(), ...standIns(), ...experimentAutos()];
  /** The experiment branches with an Auto on the page, each listed apart in the pickers. */
  const EXPERIMENTS = [
    ...new Set(autos.flatMap((a) => (a.experiment ? [a.experiment] : []))),
  ];
  const values = ourValues();
  // A partner from the corner is always the left robot: beside it we run a right-start Auto
  // (mentor, 11 Dec 2026).
  const bySide = (side: Side) =>
    autos.filter((a) => (a.corner ? side === "L" : a.side === side));
  const LEFT = bySide("L");
  const RIGHT = bySide("R");
  const COLORS = [OUR_COLOR, PARTNER_COLOR];
  /** A − or + on the park moves it this far along the wall, inches. */
  const PARK_STEP = 2;
  type Knobs = Record<string, KnobSetting>;
  /** One of our Autos' INIT rows as set: its wait (null: as drawn) and the choices on their other leg. */
  interface Init {
    wait: number | null;
    off: string[];
  }
  const AS_DRAWN: Init = { wait: null, off: [] };
  /** The latest an INIT wait may be set to (biobuzz InitOptions.LATEST_WAIT_S), seconds. */
  const LATEST_WAIT_S = 28;

  const byFile = (list: OurAuto[], file: string | null) =>
    list.find((a) => a.file === file) ?? list[0];
  // The link names the pair, the partner's times and the TIPs that miss, so it opens on the same look.
  const hashParams = new URLSearchParams(location.hash.slice(1));
  function knobsFromHash(key: "lk" | "rk"): Knobs {
    const out: Knobs = {};
    for (const part of (hashParams.get(key) ?? "").split(",")) {
      const [id, s, timer] = part.split(":").map(decodeURIComponent);
      const n = Number(s);
      if (id && s && Number.isFinite(n))
        out[id] = { s: n, timer: timer === "t" };
    }
    return out;
  }
  function initFromHash(wait: "lw" | "rw", off: "lo" | "ro"): Init {
    const s = hashParams.get(wait);
    const n = Number(s);
    return {
      wait: s !== null && s !== "" && Number.isFinite(n) ? n : null,
      off: (hashParams.get(off) ?? "").split(",").filter(Boolean),
    };
  }
  const initToHash = (init: Init, wait: string, off: string) =>
    (init.wait !== null ? `&${wait}=${init.wait}` : "") +
    (init.off.length
      ? `&${off}=${init.off.map(encodeURIComponent).join(",")}`
      : "");
  const knobsToHash = (knobs: Knobs) =>
    Object.entries(knobs)
      .map(
        ([id, k]) => `${encodeURIComponent(id)}:${k.s}${k.timer ? ":t" : ""}`,
      )
      .join(",");
  /**
   * The pit show (#show, or #show&say=<banner>): the pairs in show.ts, each played to its end and
   * held a moment, then the next, round and round, under a banner. Nothing to pick or tap.
   */
  const SHOW = hashParams.has("show");
  const SAY = hashParams.get("say") || SHOW_SAY;
  const has = (list: OurAuto[], file: string) =>
    list.some((a) => a.file === file);
  const SHOWN = SHOW_PAIRS.filter((p) => has(LEFT, p.l) && has(RIGHT, p.r));
  /** Seconds a finished pair stays on screen before the next. */
  const SHOW_HOLD_MS = 4000;
  let showAt = $state(0);
  let left = $state.raw(
    byFile(
      LEFT,
      SHOW && SHOWN.length
        ? SHOWN[0].l
        : (hashParams.get("l") ?? "l-no-cross.pp"),
    ),
  );
  let right = $state.raw(
    byFile(
      RIGHT,
      SHOW && SHOWN.length
        ? SHOWN[0].r
        : (hashParams.get("r") ?? "r-no-cross.pp"),
    ),
  );
  const linkLeft = knobsFromHash("lk");
  const linkRight = knobsFromHash("rk");
  let leftKnobs = $state.raw<Knobs>(linkLeft);
  let rightKnobs = $state.raw<Knobs>(linkRight);
  const linkLeftInit = initFromHash("lw", "lo");
  const linkRightInit = initFromHash("rw", "ro");
  let leftInit = $state.raw<Init>(linkLeftInit);
  let rightInit = $state.raw<Init>(linkRightInit);
  /** The TIPs set to miss their first try. */
  let miss = $state.raw<number[]>(
    (hashParams.get("miss") ?? "")
      .split(",")
      .map(Number)
      .filter((n) => Number.isInteger(n) && n > 0),
  );
  $effect(() => {
    if (SHOW) return;
    const hash =
      `#l=${left.file}&r=${right.file}` +
      (miss.length ? `&miss=${miss.join(",")}` : "") +
      (Object.keys(leftKnobs).length ? `&lk=${knobsToHash(leftKnobs)}` : "") +
      (Object.keys(rightKnobs).length ? `&rk=${knobsToHash(rightKnobs)}` : "") +
      initToHash(leftInit, "lw", "lo") +
      initToHash(rightInit, "rw", "ro");
    if (hash !== location.hash) history.replaceState(null, "", hash);
  });

  function pick(side: Side, file: string) {
    if (side === "L") {
      left = byFile(LEFT, file);
      leftKnobs = appliedLeft = {};
      leftInit = appliedLeftInit = AS_DRAWN;
    } else {
      right = byFile(RIGHT, file);
      rightKnobs = appliedRight = {};
      rightInit = appliedRightInit = AS_DRAWN;
    }
    miss = [];
  }
  function setInit(side: Side, init: Init) {
    if (side === "L") leftInit = init;
    else rightInit = init;
  }
  function setWait(side: Side, now: Init, s: number) {
    setInit(side, {
      ...now,
      wait: Math.min(LATEST_WAIT_S, Math.max(0, Math.round(s))),
    });
  }
  /** A route choice set to its drawn leg (0) or its other one (1); applied at once. */
  function setLeg(side: Side, now: Init, condition: string, leg: number) {
    const off = now.off.filter((c) => c !== condition);
    const init = { ...now, off: leg ? [...off, condition] : off };
    if (side === "L") leftInit = appliedLeftInit = init;
    else rightInit = appliedRightInit = init;
  }
  function setKnob(side: Side, id: string, k: KnobSetting) {
    const s = Math.min(30, Math.max(0, Math.round(k.s * 2) / 2));
    if (side === "L") leftKnobs = { ...leftKnobs, [id]: { ...k, s } };
    else rightKnobs = { ...rightKnobs, [id]: { ...k, s } };
  }
  function setPark(side: Side, y: number) {
    const s = Math.min(PARK_Y_MAX, Math.max(PARK_Y_MIN, Math.round(y)));
    const k = { s, timer: false };
    if (side === "L") leftKnobs = { ...leftKnobs, [PARK_KEY]: k };
    else rightKnobs = { ...rightKnobs, [PARK_KEY]: k };
  }
  function toggleTip(tip: number) {
    miss = miss.includes(tip)
      ? miss.filter((n) => n !== tip)
      : [...miss, tip].sort((a, b) => a - b);
  }

  /**
   * The times the look is worked out with: the shown ones, once the taps have paused for
   * SETTLE_MS. A − or + shows its number at once; working the look out on every tap made a run
   * of taps lag on the pit tablets. A new pick applies at once.
   */
  const SETTLE_MS = 400;
  let appliedLeft = $state.raw<Knobs>(linkLeft);
  let appliedRight = $state.raw<Knobs>(linkRight);
  let appliedLeftInit = $state.raw<Init>(linkLeftInit);
  let appliedRightInit = $state.raw<Init>(linkRightInit);
  $effect(() => {
    const l = leftKnobs;
    const r = rightKnobs;
    const li = leftInit;
    const ri = rightInit;
    if (
      l === appliedLeft &&
      r === appliedRight &&
      li === appliedLeftInit &&
      ri === appliedRightInit
    )
      return;
    const timer = setTimeout(() => {
      appliedLeft = l;
      appliedRight = r;
      appliedLeftInit = li;
      appliedRightInit = ri;
    }, SETTLE_MS);
    return () => clearTimeout(timer);
  });
  let leftRobot = $derived(
    withInitWait(withKnobs(left.robot, appliedLeft), appliedLeftInit.wait),
  );
  let rightRobot = $derived(
    withInitWait(withKnobs(right.robot, appliedRight), appliedRightInit.wait),
  );
  const legsOff = (init: Init) =>
    Object.fromEntries(init.off.map((c) => [c, false]));
  let leftChoices = $derived(legsOff(appliedLeftInit));
  let rightChoices = $derived(legsOff(appliedRightInit));

  /** Our Autos' INIT rows, as the Driver Station's INIT menu has them: the wait, then the choices. */
  let inits = $derived(
    (
      [
        ["L", left, leftInit],
        ["R", right, rightInit],
      ] as const
    )
      .filter(([, auto]) => !auto.standIn)
      .map(([side, auto, now]) => {
        const drawn = auto.robot.doc.auto;
        return {
          side: side as Side,
          auto,
          now,
          wait: drawn ? initWait(drawn) : null,
          choices: drawn ? routeChoices(drawn) : [],
        };
      })
      .filter((init) => init.wait || init.choices.length),
  );

  /** The partner panels: each stand-in's times and park, set to what they say. */
  let panels = $derived(
    (
      [
        ["L", left, leftKnobs],
        ["R", right, rightKnobs],
      ] as const
    )
      .filter(([, auto]) => auto.standIn)
      .map(([side, auto, set]) => ({
        side: side as Side,
        auto,
        knobs: knobsOf(auto.robot).map((knob) => ({
          ...knob,
          now: set[knob.cardId] ?? { s: knob.s, timer: false },
        })),
        park: (() => {
          const p = parkOf(auto.robot);
          return p ? (set[PARK_KEY]?.s ?? p.y) : null;
        })(),
      }))
      .filter((panel) => panel.knobs.length || panel.park !== null),
  );

  /** As planned, with the TIP switches (which TIPs there are, and whose volley tries each). */
  let planned = $derived.by((): BesideResult =>
    runBeside(
      leftRobot,
      rightRobot,
      { choices: leftChoices, tips: {} },
      values,
      true,
      false,
      rightChoices,
    ),
  );
  /** As shown: the TIPs set to miss, miss (only worked out while one is set). */
  let result = $derived.by((): BesideResult => {
    if (!miss.length) return planned;
    const look: Look = {
      choices: leftChoices,
      tips: Object.fromEntries(miss.map((n) => [n, false])),
    };
    return runBeside(
      leftRobot,
      rightRobot,
      look,
      values,
      false,
      false,
      rightChoices,
    );
  });

  const s = (n: number) => `${n.toFixed(1)} s`;
  const nameOf = (i: number) => {
    const auto = [left, right][i];
    return auto.standIn ? "Partner" : auto.name;
  };
  /** Whose volley tries for each planned TIP, and what it is ("Partner preloads"). */
  let who = $derived(
    Object.fromEntries(
      planned.toggles.map((toggle) => {
        const first = toggle.tryList[0];
        return [
          toggle.tip,
          first ? `${nameOf(first.robot)} ${first.what}` : "",
        ];
      }),
    ) as Record<number, string>,
  );
  let tipNumbers = $derived(
    [...new Set([...planned.toggles.map((t) => t.tip), ...miss])].sort(
      (a, b) => a - b,
    ),
  );

  // ---- The field and Play ----
  let robots = $derived([leftRobot, rightRobot]);
  let routes = $derived(routesOf(robots, result.previews, result.span));
  let marks = $derived(marksOf(robots, result.previews, result.span));
  /** The plan's paths, drawn faintly under the ones shown while a TIP misses. */
  let ghosts = $derived(
    miss.length ? routesOf(robots, planned.previews, planned.span) : [],
  );
  /** Frames a second while playing: the old tablets cannot keep up with every screen frame. */
  const FPS = 15;
  let t = $state(0);
  let playing = $state(false);
  $effect(() => {
    void result;
    t = 0;
    playing = false;
  });
  $effect(() => {
    if (!playing) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      if (now - last >= 1000 / FPS) {
        t = Math.min(result.span, t + (now - last) / 1000);
        last = now;
        if (t >= result.span) {
          playing = false;
          return;
        }
      }
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  });
  // The show: each pair starts playing a moment after it is worked out, and once it has played to
  // its end, the next pair follows after SHOW_HOLD_MS.
  $effect(() => {
    if (!SHOW) return;
    void result;
    const timer = setTimeout(() => {
      t = 0;
      playing = true;
    }, 800);
    return () => clearTimeout(timer);
  });
  $effect(() => {
    if (!SHOW || !SHOWN.length || playing || t < result.span - 1e-6) return;
    const timer = setTimeout(() => {
      showAt = (showAt + 1) % SHOWN.length;
      const next = SHOWN[showAt];
      left = byFile(LEFT, next.l);
      right = byFile(RIGHT, next.r);
      leftKnobs = appliedLeft = {};
      rightKnobs = appliedRight = {};
      leftInit = appliedLeftInit = AS_DRAWN;
      rightInit = appliedRightInit = AS_DRAWN;
      miss = [];
    }, SHOW_HOLD_MS);
    return () => clearTimeout(timer);
  });
  function play() {
    if (playing) {
      playing = false;
      return;
    }
    if (t >= result.span - 1e-6) t = 0;
    playing = true;
  }
</script>

<div class="page" class:show={SHOW}>
  {#if SHOW}
    <p class="banner" data-testid="show-banner">{SAY}</p>
    {#if SHOWN.length}
      {@const pair = SHOWN[showAt]}
      <div class="who" data-testid="show-pair">
        <span
          ><span class="sw" style:background={COLORS[0]}
          ></span>{pair.lSays}</span
        >
        <span
          ><span class="sw" style:background={COLORS[1]}
          ></span>{pair.rSays}</span
        >
      </div>
    {/if}
  {:else}
    <!-- No heading, for room (mentor, 10 Dec 2026). Which biobuzz master the Autos are from stays in
       the pickers' tooltip, out of the way. -->
    <div
      class="pick"
      title="Our Autos from biobuzz master {SOURCE.commit.slice(
        0,
        7,
      )}: {SOURCE.subject}"
    >
      {#each [{ side: "L" as Side, label: "Left / corner start", list: LEFT, now: left }, { side: "R" as Side, label: "Right start", list: RIGHT, now: right }] as slot, i (slot.side)}
        <label>
          <span class="lab"
            ><span class="sw" style:background={COLORS[i]}
            ></span>{slot.label}</span
          >
          <select
            aria-label={slot.label}
            value={slot.now.file}
            onchange={(e) => pick(slot.side, e.currentTarget.value)}
          >
            <optgroup label="Our Autos">
              {#each slot.list.filter((a) => !a.standIn && !a.experiment) as auto (auto.file)}
                <option value={auto.file}>{auto.name}</option>
              {/each}
            </optgroup>
            {#each [{ label: `Partner from the ${slot.side === "L" ? "left" : "right"} start`, corner: false }, { label: "Partner from the corner", corner: true }] as group (group.label)}
              {@const list = slot.list.filter(
                (a) => a.standIn && !a.experiment && a.corner === group.corner,
              )}
              {#if list.length}
                <optgroup label={group.label}>
                  {#each list as auto (auto.file)}
                    <option value={auto.file}>{auto.name}</option>
                  {/each}
                </optgroup>
              {/if}
            {/each}
            <!-- Not on master yet: a biobuzz branch's new or changed Autos (experiments.json). -->
            {#each EXPERIMENTS as branch (branch)}
              {@const list = slot.list.filter((a) => a.experiment === branch)}
              {#if list.length}
                <optgroup label="Experiment (not on master): {branch}">
                  {#each list as auto (auto.file)}
                    <option value={auto.file}>{auto.name}</option>
                  {/each}
                </optgroup>
              {/if}
            {/each}
          </select>
        </label>
      {/each}
    </div>
  {/if}

  <div class="stage">
    <div class="field">
      <MatchField
        {robots}
        {result}
        colors={COLORS}
        {routes}
        {ghosts}
        {marks}
        {t}
      />
    </div>
    {#if SHOW}
      <div class="play">
        <b class="clock showclock" data-testid="clock">{t.toFixed(1)} s</b>
        <b class="showtips" data-testid="show-tips"
          >{result.tipsInAuto.length} TIP{result.tipsInAuto.length === 1
            ? ""
            : "s"} in AUTO</b
        >
        {#if result.contact}
          <b class="bad">Contact</b>
        {:else}
          <b class="good">No contact</b>
        {/if}
        <span class="dots"
          >{#each SHOWN as _, i (i)}<span class:on={i === showAt}
            ></span>{/each}</span
        >
      </div>
    {:else}
      <div class="play">
        <button
          class="playbtn"
          aria-label={playing ? "Pause" : "Play"}
          onclick={play}
          >{#if playing}<Pause size={26} />{:else}<Play
              size={26}
            />{/if}</button
        >
        <b class="clock" data-testid="clock">{t.toFixed(1)} s</b>
        <!-- Try a TIP missing: one tap per TIP, beside Play to save room. -->
        {#if tipNumbers.length}
          <div class="tips" role="group" aria-label="Try a TIP missing">
            {#each tipNumbers as n (n)}
              <button
                class:miss={miss.includes(n)}
                aria-pressed={miss.includes(n)}
                onclick={() => toggleTip(n)}
                >TIP {n} {miss.includes(n) ? "misses" : "lands"}</button
              >
            {/each}
          </div>
        {/if}
      </div>
    {/if}
  </div>

  {#if !SHOW}
    {#each panels as panel (panel.side)}
      <section class="card" aria-label="{panel.auto.name}: times">
        {#each panel.knobs as knob (knob.cardId)}
          <div class="row" role="group" aria-label={knob.label}>
            <span class="what">{knob.label}</span>
            <span class="step">
              <button
                aria-label="Earlier"
                onclick={() =>
                  setKnob(panel.side, knob.cardId, {
                    ...knob.now,
                    s: knob.now.s - 0.5,
                  })}>−</button
              >
              <b data-testid="knob-value"
                >{knob.matchClock || knob.now.timer
                  ? "at "
                  : knob.watchesCell
                    ? "≤ "
                    : ""}{s(knob.now.s)}</b
              >
              <button
                aria-label="Later"
                onclick={() =>
                  setKnob(panel.side, knob.cardId, {
                    ...knob.now,
                    s: knob.now.s + 0.5,
                  })}>+</button
              >
            </span>
          </div>
        {/each}
        {#if panel.park !== null}
          {@const y = panel.park}
          <div class="row" role="group" aria-label="Where they park">
            <span class="what">Parks at (LOADING ZONE y 94–118)</span>
            <span class="step">
              <button
                aria-label="Park lower"
                onclick={() => setPark(panel.side, y - PARK_STEP)}>−</button
              >
              <b data-testid="park-value">y {Math.round(y)}</b>
              <button
                aria-label="Park higher"
                onclick={() => setPark(panel.side, y + PARK_STEP)}>+</button
              >
            </span>
          </div>
        {/if}
      </section>
    {/each}

    {#each inits as init (init.side)}
      <section class="card" aria-label="{init.auto.name}: INIT">
        <p class="head">
          <span class="sw" style:background={COLORS[init.side === "L" ? 0 : 1]}
          ></span>{init.auto.name} in INIT
        </p>
        {#if init.wait}
          {@const at = init.now.wait ?? init.wait.s}
          <div class="row" role="group" aria-label="INIT wait">
            <span class="what"
              >Waiting{init.wait.tip ? ` for TIP ${init.wait.tip}` : ""} until</span
            >
            <span class="step">
              <button
                aria-label="Earlier"
                onclick={() => setWait(init.side, init.now, at - 1)}>−</button
              >
              <b data-testid="init-wait">{at} s</b>
              <button
                aria-label="Later"
                onclick={() => setWait(init.side, init.now, at + 1)}>+</button
              >
            </span>
          </div>
        {/if}
        {#each init.choices as choice (choice.condition)}
          {@const leg = init.now.off.includes(choice.condition) ? 1 : 0}
          <div class="row choice" role="group" aria-label={choice.option}>
            <span class="what">{choice.option}</span>
            <span class="legs">
              {#each choice.legs as label, i (i)}
                <button
                  class:on={leg === i}
                  aria-pressed={leg === i}
                  onclick={() =>
                    setLeg(init.side, init.now, choice.condition, i)}
                  >{label}</button
                >
              {/each}
            </span>
          </div>
        {/each}
      </section>
    {/each}

    <section class="card" aria-label="What happens">
      {#if result.contact}
        <p class="big bad" data-testid="contact">
          ✗ Contact at {s(result.contact.t)}
        </p>
      {:else}
        <p class="big good" data-testid="contact">✓ No contact</p>
      {/if}
      <div class="table">
        {#each result.tipsInAuto as tip, i (i)}
          <b>TIP {i + 1}</b>
          <span class="mid"
            >{who[i + 1] ? `${who[i + 1]} · ` : ""}{tip.lastBall !== undefined
              ? `last ball ${s(tip.lastBall)}`
              : ""}</span
          >
          <b class="end">up {s(tip.settled)}</b>
        {:else}
          <b class="bad">No TIP in AUTO</b><span></span><span></span>
        {/each}
      </div>
      <div class="table parks">
        {#each result.ends as end, i (i)}
          <b>Park</b>
          <span class="mid"
            ><span class="sw" style:background={COLORS[i]}></span>{nameOf(
              i,
            )}</span
          >
          <b class="end" class:bad={end.parkedAt === null}
            >{end.parkedAt === null ? "not parked" : s(end.parkedAt)}</b
          >
        {/each}
      </div>
    </section>
  {/if}
</div>

<style>
  /* The pit show: a wider page and a larger field, under the banner. */
  /* Made for a laptop in the pit (mentor, 10 Dec 2026): the field as large as the screen allows,
     the banner and names above it, the clock beside it. */
  .page.show {
    max-width: none;
  }
  .show .stage {
    justify-content: center;
    gap: 24px;
  }
  .show .field {
    width: min(calc(100vw - 300px), calc(100vh - 150px));
  }
  .show .who {
    justify-content: center;
    gap: 80px;
  }
  .show .play {
    flex: none;
    width: 230px;
  }
  .banner {
    margin: 2px 0 8px;
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--color-primary);
    color: #fff;
    font-size: 26px;
    font-weight: 800;
    text-align: center;
  }
  .who {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    font-size: 20px;
    font-weight: 700;
  }
  .who .sw {
    width: 14px;
    height: 14px;
  }
  .show .showclock {
    font-size: 44px;
  }
  .showtips {
    font-size: 28px;
    text-align: center;
  }
  .dots {
    display: flex;
    gap: 6px;
    margin-top: 10px;
  }
  .dots span {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--color-border);
  }
  .dots span.on {
    background: var(--color-primary);
  }
  .page {
    max-width: 640px;
    margin: 0 auto;
    padding: 10px 12px 8px;
    font-size: 16px;
  }
  /* The field a fixed size, beside its Play button: nothing pans, zooms or sticks. */
  .stage {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 10px;
  }
  .field {
    flex: none;
    /* The tablet's toolbars leave about 780 px; Play and the TIP taps sit beside it. */
    width: min(calc(100% - 130px), 48vh);
  }
  .play {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    flex: 1;
  }
  .playbtn {
    width: 64px;
    height: 64px;
    border-radius: 50%;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    color: var(--color-primary);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .clock {
    font-size: 18px;
    font-variant-numeric: tabular-nums;
  }
  .pick {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 8px;
  }
  .lab {
    display: block;
    font-size: 13px;
    font-weight: 600;
    color: var(--color-body);
    margin-bottom: 3px;
  }
  .sw {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 2px;
    margin-right: 5px;
  }
  select {
    width: 100%;
    height: 44px;
    padding: 0 8px;
    border-radius: 10px;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    font-size: 16px;
    font-weight: 600;
  }
  .card {
    margin-top: 10px;
    padding: 8px 12px;
    border-radius: 12px;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
  }
  .row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 5px 0;
    border-top: 1px solid var(--color-border);
  }
  .row:first-of-type {
    border-top: 0;
  }
  .what {
    min-width: 0;
    font-size: 14px;
  }
  .step {
    display: flex;
    align-items: center;
    flex: none;
  }
  .step b {
    min-width: 72px;
    text-align: center;
  }
  .step button {
    width: 46px;
    height: 42px;
    border-radius: 8px;
    border: 1px solid var(--color-border);
    background: var(--color-base);
    font-size: 22px;
  }
  .head {
    margin: 0 0 2px;
    font-size: 13px;
    font-weight: 700;
    color: var(--color-body);
  }
  .choice {
    flex-wrap: wrap;
  }
  .legs {
    display: flex;
    flex: 1 1 260px;
    gap: 6px;
  }
  .legs button {
    flex: 1;
    min-height: 42px;
    padding: 4px 6px;
    border-radius: 8px;
    border: 1px solid var(--color-border);
    background: var(--color-base);
    font-size: 13px;
    font-weight: 700;
  }
  .legs button.on {
    background: var(--color-primary);
    border-color: var(--color-primary);
    color: #fff;
  }
  .big {
    font-size: 20px;
    font-weight: 800;
    margin: 2px 0 6px;
  }
  .table {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    gap: 3px 10px;
    /* Centre, not baseline: the tablets' old Chrome lifted the right-hand times half a row. */
    align-items: center;
  }
  .parks {
    margin-top: 8px;
  }
  .mid {
    font-size: 15px;
  }
  .end {
    text-align: right;
  }
  .good {
    color: var(--color-success);
  }
  .bad {
    color: var(--color-danger);
  }
  .tips {
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
    margin-top: 8px;
  }
  .tips button {
    height: 40px;
    border-radius: 8px;
    border: 1px solid var(--color-border);
    background: var(--color-base);
    font-weight: 700;
  }
  .tips button.miss {
    background: var(--color-danger);
    border-color: var(--color-danger);
    color: #fff;
  }
</style>
