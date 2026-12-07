<script lang="ts">
  /**
   * Auto Match Planning, the base: one of our Autos from the left start and one from the right,
   * run together by the preview (partner/beside.ts) and played on one field, with where each robot
   * is every 5 s, where they first touch, both parks and the TIPs. Everything it needs is built in
   * (autos.ts), so it works with no internet.
   */
  import { onMount } from "svelte";
  import MatchTimeline from "../lib/match/MatchTimeline.svelte";
  import { publicAsset } from "../utils/publicAsset";
  import {
    OUR_COLOR,
    PARTNER_COLOR,
    runBeside,
    type BesideResult,
  } from "../partner/beside";
  import { drawField, marksOf, routesOf } from "../partner/field";
  import {
    ourAutos,
    ourValues,
    SOURCE,
    type OurAuto,
    type Side,
  } from "./autos";

  const autos = ourAutos();
  const values = ourValues();
  const bySide = (side: Side) => autos.filter((a) => a.side === side);
  const LEFT = bySide("L");
  const RIGHT = bySide("R");
  /** Left robot first, right second: the field, the timeline and the results keep that order. */
  const COLORS = [OUR_COLOR, PARTNER_COLOR];
  const PLAIN = { choices: {}, tips: {} };

  function fromHash(key: "l" | "r", list: OurAuto[], fallback: string) {
    const want = new URLSearchParams(location.hash.slice(1)).get(key);
    return (
      list.find((a) => a.file === want) ??
      list.find((a) => a.file === fallback) ??
      list[0]
    );
  }
  let left = $state.raw(fromHash("l", LEFT, "l-no-cross.pp"));
  let right = $state.raw(fromHash("r", RIGHT, "r-no-cross.pp"));

  let result = $derived.by((): BesideResult | null =>
    left && right
      ? runBeside(left.robot, right.robot, PLAIN, values, false)
      : null,
  );
  let robots = $derived(left && right ? [left.robot, right.robot] : []);
  let span = $derived(result?.span ?? 30);
  let routes = $derived(result ? routesOf(robots, result.previews, span) : []);
  let marks = $derived(result ? marksOf(robots, result.previews, span) : []);

  // The link names the pair, so it can be sent and opened on the same pair.
  $effect(() => {
    if (!left || !right) return;
    const hash = `#l=${left.file}&r=${right.file}`;
    if (hash !== location.hash) history.replaceState(null, "", hash);
  });

  // ---- Playback ----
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
      t = Math.min(span, t + (now - last) / 1000);
      last = now;
      if (t >= span) {
        playing = false;
        return;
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

  // ---- The field ----
  let canvas = $state<HTMLCanvasElement | null>(null);
  let size = $state(400);
  let image = $state.raw<HTMLImageElement | null>(null);
  let imageTick = $state(0);
  onMount(() => {
    const next = new Image();
    next.onload = () => imageTick++;
    next.src = publicAsset("/fields/biobuzz-dark.webp");
    image = next;
  });
  $effect(() => {
    if (!canvas) return;
    const observer = new ResizeObserver(([entry]) => {
      size = Math.max(200, Math.round(entry.contentRect.width));
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  });
  $effect(() => {
    if (!canvas || !result) return;
    void imageTick;
    const ratio = window.devicePixelRatio || 1;
    canvas.width = Math.round(size * ratio);
    canvas.height = Math.round(size * ratio);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    drawField(ctx, size, {
      robots,
      previews: result.previews,
      colors: COLORS,
      routes,
      marks,
      t,
      contact: result.contact,
      blue: false,
      image,
      markers: null,
    });
  });

  // ---- What it comes to ----
  const s = (n: number) => `${n.toFixed(1)} s`;
  let tips = $derived(
    (result?.tipsInAuto ?? []).map((tip, i) => ({
      n: i + 1,
      lastBall: tip.lastBall ?? null,
      seen: tip.settled,
    })),
  );
  const built = new Date(SOURCE.date).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
  });
</script>

<div class="page">
  <header class="mb-3">
    <h1 class="text-2xl font-bold tracking-tight sm:text-3xl">
      Auto Match Planning
    </h1>
    <p class="text-sm text-body" data-testid="source">
      Our Autos from biobuzz master <code>{SOURCE.commit.slice(0, 7)}</code>, {built}:
      {SOURCE.subject}
    </p>
  </header>

  <div class="layout">
    <div class="stage">
      <div class="fieldbox">
        <canvas
          bind:this={canvas}
          aria-label="The field: both robots' paths, where each is every 5 s, and where they first touch"
        ></canvas>
      </div>
      <div class="mt-2 flex items-center gap-3">
        <button
          class="h-11 w-11 shrink-0 rounded-full bg-primary text-lg text-white"
          onclick={play}
          aria-label={playing ? "Pause" : "Play"}>{playing ? "❚❚" : "▶"}</button
        >
        <input
          class="min-w-0 flex-1"
          type="range"
          min="0"
          max={span}
          step="0.1"
          bind:value={t}
          oninput={() => (playing = false)}
          aria-label="Match time"
        />
        <span
          class="w-16 text-right text-lg font-bold tabular-nums"
          data-testid="clock">{s(t)}</span
        >
      </div>
    </div>

    <div class="side">
      <div class="slots">
        {#each [{ label: "Left start", list: LEFT, side: "L" }, { label: "Right start", list: RIGHT, side: "R" }] as slot (slot.side)}
          <div role="group" aria-label={slot.label}>
            <h2
              class="mb-1.5 flex items-center gap-2 text-sm font-semibold text-body"
            >
              <span
                class="inline-block h-3 w-3 rounded-sm"
                style:background={slot.side === "L" ? COLORS[0] : COLORS[1]}
              ></span>
              {slot.label}
            </h2>
            <div class="flex flex-col gap-1.5">
              {#each slot.list as auto (auto.file)}
                {@const on =
                  (slot.side === "L" ? left : right)?.file === auto.file}
                <button
                  class="pick"
                  aria-pressed={on}
                  onclick={() =>
                    slot.side === "L" ? (left = auto) : (right = auto)}
                  >{auto.name}</button
                >
              {/each}
            </div>
          </div>
        {/each}
      </div>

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
              <b>{auto.name}</b>: {result.ends[i].words}
            </p>
          {/each}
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
      {/if}
    </div>
  </div>

  {#if result?.lanes}
    <div class="mt-4">
      <MatchTimeline
        lanes={result.lanes}
        seconds={t}
        onSeek={(v) => {
          playing = false;
          t = v;
        }}
      />
    </div>
  {/if}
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
  .fieldbox {
    aspect-ratio: 1;
    border-radius: 12px;
    overflow: hidden;
    background: #2b2b2b;
  }
  canvas {
    display: block;
    width: 100%;
    height: 100%;
  }
  .slots {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }
  .pick {
    min-height: 44px;
    padding: 8px 12px;
    border-radius: 10px;
    border: 1px solid var(--color-border);
    background: var(--color-surface);
    text-align: left;
    font-weight: 600;
  }
  .pick[aria-pressed="true"] {
    border-color: var(--color-primary);
    background: color-mix(in srgb, var(--color-primary) 22%, transparent);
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
    .fieldbox {
      max-width: min(100%, 52svh);
      margin: 0 auto;
    }
  }
</style>
