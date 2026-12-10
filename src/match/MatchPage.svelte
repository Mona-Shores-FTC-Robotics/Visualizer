<script lang="ts">
  /**
   * Auto Match Planning, the base: one of our Autos from the left start and one from the right,
   * run together by the preview (partner/beside.ts) and played on one field, with where each robot
   * is every 5 s, where they first touch, both parks and the TIPs. Everything it needs is built in
   * (autos.ts), so it works with no internet.
   */
  import MatchTimeline from "../lib/match/MatchTimeline.svelte";
  import IconButton from "../lib/components/ui/IconButton.svelte";
  import { Pause, Play, Repeat } from "@lucide/svelte";
  import { publicAsset } from "../utils/publicAsset";
  import {
    OUR_COLOR,
    PARTNER_COLOR,
    runBeside,
    type BesideResult,
    type Look,
  } from "../partner/beside";
  import type { TipToggle } from "../lib/match/tipToggles";
  import { marksOf, routesOf } from "../partner/field";
  import MatchField from "./MatchField.svelte";
  import {
    ourAutos,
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

  const autos = [...ourAutos(), ...standIns()];
  const values = ourValues();
  /** A side's list: its own Autos and stand-ins, and the corner stand-ins, beside either of ours. */
  const bySide = (side: Side) =>
    autos.filter((a) => a.corner || a.side === side);
  const LEFT = bySide("L");
  const RIGHT = bySide("R");
  type Knobs = Record<string, KnobSetting>;
  /** Left robot first, right second: the field, the timeline and the results keep that order. */
  const COLORS = [OUR_COLOR, PARTNER_COLOR];
  const PLAIN = { choices: {}, tips: {} };
  const hashParams = new URLSearchParams(location.hash.slice(1));

  function fromHash(key: "l" | "r", list: OurAuto[], fallback: string) {
    const want = hashParams.get(key);
    return (
      list.find((a) => a.file === want) ??
      list.find((a) => a.file === fallback) ??
      list[0]
    );
  }
  let left = $state.raw(fromHash("l", LEFT, "l-no-cross.pp"));
  let right = $state.raw(fromHash("r", RIGHT, "r-no-cross.pp"));

  /** The TIPs set to miss their first try (1-based, in the HIVE's order). */
  let miss = $state.raw<number[]>(
    (hashParams.get("miss") ?? "")
      .split(",")
      .map(Number)
      .filter((n) => Number.isInteger(n) && n > 0),
  );
  /** Each side's stand-in times as set ("lk"/"rk" in the link: card:seconds[:t for a timer]). */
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
  const knobsToHash = (knobs: Knobs) =>
    Object.entries(knobs)
      .map(
        ([id, k]) => `${encodeURIComponent(id)}:${k.s}${k.timer ? ":t" : ""}`,
      )
      .join(",");
  let leftKnobs = $state.raw<Knobs>(knobsFromHash("lk"));
  let rightKnobs = $state.raw<Knobs>(knobsFromHash("rk"));
  /** Each side's robot as run: a stand-in with its times set. */
  let leftRobot = $derived(left ? withKnobs(left.robot, leftKnobs) : null);
  let rightRobot = $derived(right ? withKnobs(right.robot, rightKnobs) : null);

  function pick(side: Side, auto: OurAuto) {
    if (side === "L") {
      left = auto;
      leftKnobs = {};
    } else {
      right = auto;
      rightKnobs = {};
    }
    miss = [];
  }
  function setKnob(side: Side, id: string, k: KnobSetting) {
    const s = Math.min(30, Math.max(0, Math.round(k.s * 2) / 2));
    if (side === "L") leftKnobs = { ...leftKnobs, [id]: { ...k, s } };
    else rightKnobs = { ...rightKnobs, [id]: { ...k, s } };
  }
  /** Where a side's stand-in parks, along the alliance wall (Pedro y, inches). */
  function setPark(side: Side, y: number) {
    const s = Math.min(PARK_Y_MAX, Math.max(PARK_Y_MIN, Math.round(y)));
    const k = { s, timer: false };
    if (side === "L") leftKnobs = { ...leftKnobs, [PARK_KEY]: k };
    else rightKnobs = { ...rightKnobs, [PARK_KEY]: k };
  }
  /** Each side's stand-in and its times, as the "Stand-in times" panel lists them. */
  let knobPanels = $derived(
    (
      [
        ["L", left, leftKnobs],
        ["R", right, rightKnobs],
      ] as const
    )
      .filter(([, auto]) => auto?.standIn)
      .map(([side, auto, set]) => ({
        side: side as Side,
        auto: auto!,
        knobs: knobsOf(auto!.robot).map((knob) => ({
          ...knob,
          now: set[knob.cardId] ?? { s: knob.s, timer: false },
        })),
        park: (() => {
          const p = parkOf(auto!.robot);
          return p ? { ...p, now: set[PARK_KEY]?.s ?? p.y } : null;
        })(),
      }))
      .filter((panel) => panel.knobs.length || panel.park),
  );
  /** The field's park handles: one on the wall per stand-in that parks. */
  let parkHandles = $derived(
    knobPanels.flatMap((panel) =>
      panel.park
        ? [
            {
              key: panel.side,
              label: `Where ${panel.auto.name} parks, y`,
              y: panel.park.now,
              min: PARK_Y_MIN,
              max: PARK_Y_MAX,
              color: panel.side === "L" ? COLORS[0] : COLORS[1],
              set: (y: number) => setPark(panel.side, y),
            },
          ]
        : [],
    ),
  );
  function setTip(tip: number, lands: boolean) {
    miss = lands
      ? miss.filter((n) => n !== tip)
      : [...new Set([...miss, tip])].sort((a, b) => a - b);
  }

  /** As planned: every TIP lands on its first try. */
  let planned = $derived.by((): BesideResult | null =>
    leftRobot && rightRobot
      ? runBeside(leftRobot, rightRobot, PLAIN, values, true)
      : null,
  );
  /** As shown: the TIPs set to miss, miss. */
  let result = $derived.by((): BesideResult | null =>
    leftRobot && rightRobot && planned && miss.length
      ? runBeside(leftRobot, rightRobot, lookOf(miss), values, true)
      : planned,
  );
  function lookOf(tips: number[]): Look {
    return {
      choices: {},
      tips: Object.fromEntries(tips.map((n) => [n, false])),
    };
  }
  let robots = $derived(leftRobot && rightRobot ? [leftRobot, rightRobot] : []);
  let span = $derived(result?.span ?? 30);
  let routes = $derived(result ? routesOf(robots, result.previews, span) : []);
  let marks = $derived(result ? marksOf(robots, result.previews, span) : []);
  /** The planned paths, drawn faintly under the ones shown while a TIP misses. */
  let ghosts = $derived(
    planned && miss.length
      ? routesOf(robots, planned.previews, planned.span)
      : [],
  );

  // The link names the pair and the TIPs that miss, so it opens on the same look.
  $effect(() => {
    if (!left || !right) return;
    const hash =
      `#l=${left.file}&r=${right.file}` +
      (miss.length ? `&miss=${miss.join(",")}` : "") +
      (Object.keys(leftKnobs).length ? `&lk=${knobsToHash(leftKnobs)}` : "") +
      (Object.keys(rightKnobs).length ? `&rk=${knobsToHash(rightKnobs)}` : "");
    if (hash !== location.hash) history.replaceState(null, "", hash);
  });

  // ---- Playback ----
  let t = $state(0);
  let playing = $state(false);
  /** Play again from the start when it reaches the end. */
  let loop = $state(false);
  $effect(() => {
    void result;
    t = 0;
    playing = false;
  });
  $effect(() => {
    if (!playing) return;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      t = Math.min(span, t + (now - last) / 1000);
      last = now;
      if (t >= span) {
        if (loop) t = 0;
        else {
          playing = false;
          return;
        }
      }
      frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  });
  function play() {
    if (playing) {
      playing = false;
      return;
    }
    if (t >= span - 1e-6) t = 0;
    playing = true;
  }

  // ---- What it comes to ----
  const s = (n: number) => `${n.toFixed(1)} s`;
  let tips = $derived(
    (result?.tipsInAuto ?? []).map((tip, i) => ({
      n: i + 1,
      lastBall: tip.lastBall ?? null,
      seen: tip.settled,
    })),
  );
  const fmtWhat = (toggle: TipToggle) => {
    const first = toggle.tryList[0];
    const auto = first ? [left, right][first.robot] : null;
    return first && auto ? `${auto.name} ${first.what}, ${s(first.t)}` : "";
  };
  /** In one line, how a look ends: where they touch, and any robot that does not park. */
  function outcome(r: BesideResult): Outcome {
    const unparked = [left, right].filter(
      (_, i) => r.ends[i].parkedAt === null,
    );
    const parts = [
      r.contact ? `contact at ${s(r.contact.t)}` : "no contact",
      unparked.length
        ? `${unparked.map((a) => a?.name).join(" and ")} not parked`
        : "both park",
    ];
    return {
      text: parts.join(", "),
      bad: r.contact !== null || unparked.length > 0,
      contact: r.contact !== null,
      parked: r.ends.map((e) => e.parkedAt !== null),
    };
  }
  type Outcome = {
    text: string;
    bad: boolean;
    contact: boolean;
    /** Each robot parks, left then right. */
    parked: boolean[];
  };
  /**
   * How a TIP's miss compares with the plan: "same" (nothing changes), "worse" (they touch where
   * the plan does not, or a robot the plan parks does not), else "ok".
   */
  function missKind(o: Outcome): "same" | "worse" | "ok" {
    const plan = plannedOutcome;
    if (!plan) return o.bad ? "worse" : "ok";
    if (o.text === plan.text) return "same";
    const worse =
      (o.contact && !plan.contact) ||
      o.parked.some((p, i) => !p && plan.parked[i]);
    return worse ? "worse" : "ok";
  }
  /** What happens if each planned TIP alone misses: worked out once per pair, not per tap. */
  let ifMiss = $derived.by((): Record<number, Outcome> => {
    if (!left || !right || !planned) return {};
    const l = leftRobot!;
    const r = rightRobot!;
    return Object.fromEntries(
      planned.toggles.map((toggle) => [
        toggle.tip,
        outcome(runBeside(l, r, lookOf([toggle.tip]), values, false)),
      ]),
    );
  });
  /**
   * Each TIP the robots try for, with what happens if it alone misses (from the plan), so the
   * risky ones show without trying each. A TIP set to miss that the look no longer tries for stays
   * listed, so it can be set back.
   */
  let tipRows = $derived.by(() => {
    if (!result || !planned) return [];
    const rows: { tip: number; what: string; ifMiss: Outcome | null }[] = [];
    const add = (tip: number, what: string) => {
      if (!rows.some((row) => row.tip === tip))
        rows.push({ tip, what, ifMiss: ifMiss[tip] ?? null });
    };
    for (const toggle of [...result.toggles, ...planned.toggles])
      add(toggle.tip, fmtWhat(toggle));
    for (const n of miss) add(n, "");
    return rows.sort((a, b) => a.tip - b.tip);
  });
  let plannedOutcome = $derived(planned ? outcome(planned) : null);

  const built = new Date(SOURCE.date).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
  });
</script>

<div class="page">
  <!-- Which biobuzz master the Autos are from stays in the header's tooltip, out of the way. -->
  <header
    class="mb-3 flex items-center gap-3"
    title="Our Autos from biobuzz master {SOURCE.commit.slice(
      0,
      7,
    )}, {built}: {SOURCE.subject}"
  >
    <!-- The dark-background version of our logo: no white panel, lettering light enough for the dark page. -->
    <img
      class="h-14 w-auto shrink-0 sm:h-20"
      src={publicAsset("/autos/mona-shores-logo-dark.svg")}
      alt="Mona Shores Ultraviolet 20245 and Infrared 19429"
    />
    <h1 class="text-lg leading-tight font-bold tracking-tight sm:text-3xl">
      Auto Match Planning
    </h1>
  </header>

  <div class="layout">
    <div class="stage">
      {#if result}
        <MatchField
          {robots}
          {result}
          colors={COLORS}
          {routes}
          {ghosts}
          {marks}
          {t}
          parks={parkHandles}
        />
      {/if}
      <!-- The Match timeline is the clock, as in the Visualizer's Match view: drag it, play and loop on it. -->
      {#if result?.lanes}
        <div class="mt-2">
          <MatchTimeline
            lanes={result.lanes}
            seconds={t}
            compact
            onSeek={(v) => {
              playing = false;
              t = v;
            }}
          >
            {#snippet controls()}
              <IconButton
                size="sm"
                label={playing ? "Pause" : "Play"}
                onclick={play}
                class="text-primary!"
              >
                {#if playing}<Pause />{:else}<Play />{/if}
              </IconButton>
              <IconButton
                size="sm"
                label={loop ? "Looping" : "Loop"}
                active={loop}
                onclick={() => (loop = !loop)}
              >
                <Repeat />
              </IconButton>
              <span class="text-xs font-bold tabular-nums" data-testid="clock"
                >{t.toFixed(1)}</span
              >
            {/snippet}
          </MatchTimeline>
        </div>
      {/if}
    </div>

    <div class="side">
      <div class="slots">
        {#each [{ label: "Left / corner start", start: "the left start", list: LEFT, side: "L" as Side }, { label: "Right start", start: "the right start", list: RIGHT, side: "R" as Side }] as slot (slot.side)}
          <label class="slot">
            <span
              class="mb-1 flex items-center gap-2 text-sm font-semibold text-body"
            >
              <span
                class="inline-block h-3 w-3 rounded-sm"
                style:background={slot.side === "L" ? COLORS[0] : COLORS[1]}
              ></span>
              {(slot.side === "L" ? left : right)?.corner
                ? "Corner start"
                : slot.label}
            </span>
            <select
              aria-label={slot.label}
              value={(slot.side === "L" ? left : right)?.file}
              onchange={(e) => {
                const auto = slot.list.find(
                  (a) =>
                    a.file === (e.currentTarget as HTMLSelectElement).value,
                );
                if (auto) pick(slot.side, auto);
              }}
            >
              <optgroup label="Our Autos">
                {#each slot.list.filter((a) => !a.standIn) as auto (auto.file)}
                  <option value={auto.file}>{auto.name}</option>
                {/each}
              </optgroup>
              {#each [{ label: `Partner from ${slot.start}`, corner: false }, { label: "Partner from the corner", corner: true }] as group (group.label)}
                <optgroup label={group.label}>
                  {#each slot.list.filter((a) => a.standIn && a.corner === group.corner) as auto (auto.file)}
                    <option value={auto.file}>{auto.name}</option>
                  {/each}
                </optgroup>
              {/each}
            </select>
          </label>
        {/each}
      </div>

      {#each knobPanels as panel (panel.side)}
        <section
          class="card"
          aria-label="{panel.side === 'L' ? 'Left' : 'Right'} stand-in times"
        >
          <h2
            class="mb-1 flex items-center gap-2 text-sm font-semibold text-body"
          >
            <span
              class="inline-block h-3 w-3 rounded-sm"
              style:background={panel.side === "L" ? COLORS[0] : COLORS[1]}
            ></span>
            {panel.auto.name}: set to what they say
          </h2>
          {#each panel.knobs as knob (knob.cardId)}
            <div class="knob" role="group" aria-label={knob.label}>
              <div class="min-w-0 text-sm">{knob.label}</div>
              <div class="flex items-center gap-2">
                {#if knob.watchesCell}
                  <div class="seg">
                    <button
                      aria-pressed={!knob.now.timer}
                      onclick={() =>
                        setKnob(panel.side, knob.cardId, {
                          ...knob.now,
                          timer: false,
                        })}>CELL up</button
                    >
                    <button
                      aria-pressed={knob.now.timer}
                      onclick={() =>
                        setKnob(panel.side, knob.cardId, {
                          ...knob.now,
                          timer: true,
                        })}>Timer</button
                    >
                  </div>
                {/if}
                <div class="step">
                  <button
                    aria-label="Earlier"
                    onclick={() =>
                      setKnob(panel.side, knob.cardId, {
                        ...knob.now,
                        s: knob.now.s - 0.5,
                      })}>−</button
                  >
                  <span class="tabular-nums" data-testid="knob-value"
                    >{knob.matchClock || knob.now.timer
                      ? "at"
                      : knob.watchesCell
                        ? "≤"
                        : ""}
                    {knob.now.s.toFixed(1)} s</span
                  >
                  <button
                    aria-label="Later"
                    onclick={() =>
                      setKnob(panel.side, knob.cardId, {
                        ...knob.now,
                        s: knob.now.s + 0.5,
                      })}>+</button
                  >
                </div>
              </div>
            </div>
          {/each}
          {#if panel.park}
            <div class="knob" role="group" aria-label="Where they park">
              <div class="min-w-0 text-sm">
                Parks at
                <span class="text-body"
                  >drag the P left of the field (the red box is the LOADING
                  ZONE)</span
                >
              </div>
              <span class="font-bold tabular-nums" data-testid="park-value"
                >y {Math.round(panel.park.now)}</span
              >
            </div>
          {/if}
        </section>
      {/each}

      {#if result && left && right}
        <section class="card" aria-label="What happens">
          {#if result.contact}
            <p class="line bad" data-testid="contact">
              Contact at {s(result.contact.t)}, at ({result.contact.at.x.toFixed(
                0,
              )}, {result.contact.at.y.toFixed(0)}).
            </p>
          {:else}
            <p class="line good" data-testid="contact">No contact all AUTO.</p>
          {/if}
          {#each [left, right] as auto, i (auto.file)}
            <p class="line" class:bad={result.ends[i].parkedAt === null}>
              <span class="dot" style:background={COLORS[i]}></span>
              <b>{auto.standIn ? `Partner: ${auto.name}` : auto.name}</b>: {result
                .ends[i].words}
            </p>
          {/each}
          {#if miss.length && plannedOutcome}
            <p class="line text-body" data-testid="planned">
              As planned (every TIP lands): {plannedOutcome.text}.
            </p>
          {/if}
          {#each tips as tip (tip.n)}
            <p class="line">
              <span class="dot" style:background="var(--color-warning)"></span>
              TIP {tip.n} seen at {s(tip.seen)}{tip.lastBall !== null
                ? ` (last ball ${s(tip.lastBall)})`
                : ""}
            </p>
          {:else}
            <p class="line bad">No TIP in AUTO.</p>
          {/each}
        </section>

        {#if tipRows.length}
          <section class="card" aria-label="If a TIP misses">
            <h2 class="mb-1 text-sm font-semibold text-body">
              If a TIP misses
            </h2>
            {#each tipRows as row (row.tip)}
              {@const missed = miss.includes(row.tip)}
              <div class="tiprow" role="group" aria-label="TIP {row.tip}">
                <div class="min-w-0">
                  <b>TIP {row.tip}</b>
                  {#if row.what}<span class="text-sm text-body">
                      · {row.what}</span
                    >{/if}
                  {#if row.ifMiss}
                    {@const kind = missKind(row.ifMiss)}
                    <div
                      class="text-sm"
                      class:bad-text={kind === "worse"}
                      class:good-text={kind === "ok"}
                      class:text-body={kind === "same"}
                      data-kind={kind}
                    >
                      Misses → {row.ifMiss.text === plannedOutcome?.text
                        ? `same as the plan (${row.ifMiss.text})`
                        : row.ifMiss.text}
                    </div>
                  {/if}
                </div>
                <div class="seg">
                  <button
                    aria-pressed={!missed}
                    onclick={() => setTip(row.tip, true)}>Lands</button
                  >
                  <button
                    class="off"
                    aria-pressed={missed}
                    onclick={() => setTip(row.tip, false)}>Misses</button
                  >
                </div>
              </div>
            {/each}
          </section>
        {/if}
      {/if}
    </div>
  </div>
</div>

<style>
  .page {
    max-width: 1200px;
    margin: 0 auto;
    padding: 16px max(16px, env(safe-area-inset-right)) 40px
      max(16px, env(safe-area-inset-left));
  }
  .layout {
    display: grid;
    grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
    gap: 20px;
    align-items: start;
  }
  .slots {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  select {
    width: 100%;
    min-height: 44px;
    padding: 8px 10px;
    border-radius: 10px;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    font-weight: 600;
    font-size: 16px;
  }
  .card {
    margin-top: 16px;
    padding: 12px 14px;
    border-radius: 12px;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
  }
  .line {
    display: flex;
    align-items: baseline;
    gap: 8px;
    padding: 4px 0;
  }
  .line.good {
    color: var(--color-success);
    font-weight: 700;
  }
  .line.bad {
    color: var(--color-danger);
    font-weight: 700;
  }
  .knob {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 6px 10px;
    padding: 8px 0;
    border-top: 1px solid var(--color-border);
  }
  .knob:first-of-type {
    border-top: 0;
  }
  .step {
    display: flex;
    align-items: center;
    gap: 4px;
  }
  .step button {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    border: 1px solid var(--color-border);
    background: var(--color-base);
    font-size: 20px;
  }
  .step span {
    min-width: 4.6em;
    text-align: center;
    font-weight: 700;
  }
  .tiprow {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 8px 0;
    border-top: 1px solid var(--color-border);
  }
  .tiprow:first-of-type {
    border-top: 0;
  }
  .seg {
    display: flex;
    flex: none;
  }
  .seg button {
    min-height: 40px;
    padding: 0 12px;
    border: 1px solid var(--color-border);
    background: var(--color-base);
    font-weight: 600;
  }
  .seg button:first-child {
    border-radius: 8px 0 0 8px;
  }
  .seg button:last-child {
    border-radius: 0 8px 8px 0;
    border-left: 0;
  }
  .seg button[aria-pressed="true"] {
    background: var(--color-success);
    border-color: var(--color-success);
    color: #0b1a10;
  }
  .seg button.off[aria-pressed="true"] {
    background: var(--color-danger);
    border-color: var(--color-danger);
    color: #fff;
  }
  .bad-text {
    color: var(--color-danger);
  }
  .good-text {
    color: var(--color-success);
  }
  .dot {
    display: inline-block;
    width: 10px;
    height: 10px;
    border-radius: 3px;
    flex: none;
  }
  /* A phone: the field stays at the top while the lists scroll under it, no taller than it is wide
     and leaving room for the controls. */
  @media (max-width: 760px) {
    .layout {
      grid-template-columns: minmax(0, 1fr);
    }
    .stage {
      position: sticky;
      top: 0;
      z-index: 2;
      background: var(--color-base);
      padding-bottom: 6px;
    }
    .stage :global(.field) {
      /* vh first, for Chrome before 108 (the pit tablets), which has no svh. */
      max-width: min(100%, 44vh);
      max-width: min(100%, 44svh);
      margin: 0 auto;
    }
  }
</style>
