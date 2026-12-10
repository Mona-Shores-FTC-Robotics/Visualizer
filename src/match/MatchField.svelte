<script lang="ts">
  /**
   * Auto Match Planning's field, drawn as the Visualizer's Match view draws it: the BIOBUZZ field,
   * each robot's picture with its turret and FLOWER poker, the CELLs swinging and settling, each
   * volley's POLLEN flying to its CELL (a miss falling off it) and the human player's NECTAR. On
   * top, what the page adds: each robot's path in its colour with a dot every 5 s, the planned
   * paths dashed while a TIP misses, and a ring where the two first touch.
   */
  import { FIELD_IMAGE_OVERHANG, FIELD_SIZE } from "../config/defaults";
  import { previewPose } from "../lib/auto/previewPose";
  import type { PreviewResult } from "../lib/auto/simulate";
  import { drawsTeamRobot } from "../lib/auto/teamRobot";
  import FieldMapImage from "../lib/components/FieldMapImage.svelte";
  import RobotFeatures from "../lib/components/RobotFeatures.svelte";
  import RobotSprite from "../lib/components/RobotSprite.svelte";
  import RobotTurret from "../lib/components/RobotTurret.svelte";
  import HiveCells from "../lib/match/HiveCells.svelte";
  import { nectarTracks } from "../lib/match/nectar";
  import NectarPieces from "../lib/match/NectarPieces.svelte";
  import { pollenFlights } from "../lib/match/pollen";
  import { stagedPieces, type StagingRobot } from "../lib/match/staged";
  import { NECTAR_RELEASE } from "../lib/match/nectarField";
  import {
    turretAimFrom,
    turretDegAt,
    turretOnAt,
    turretSpans,
  } from "../lib/simple/aim";
  import { boxCentre, robotFootprint } from "../model/collision";
  import type { BasePoint } from "../types";
  import { createViewport } from "../view/viewport";
  import type { BesideResult, Robot } from "../partner/beside";
  import type { TimeMark } from "../partner/field";

  interface Props {
    robots: Robot[];
    result: BesideResult;
    colors: string[];
    routes: BasePoint[][];
    ghosts: BasePoint[][];
    marks: TimeMark[][];
    t: number;
    /** Stand-ins whose park can be dragged along the alliance wall, each a handle on the wall. */
    parks?: ParkHandle[];
  }

  /** A park handle: where it sits (Pedro y), how far it may go, its robot's colour, and its setter. */
  export interface ParkHandle {
    key: string;
    label: string;
    y: number;
    min: number;
    max: number;
    color: string;
    set: (y: number) => void;
  }

  let {
    robots,
    result,
    colors,
    routes,
    ghosts,
    marks,
    t,
    parks = [],
  }: Props = $props();

  /** The LOADING ZONE along the red alliance wall, Pedro y (inches), as the field's tape. */
  const LOADING_ZONE_Y = [94, 118] as const;
  let handles: HTMLDivElement | undefined = $state();
  /** The wall y under a pointer, in inches. */
  function wallY(clientY: number): number {
    const rect = handles!.getBoundingClientRect();
    return FIELD_SIZE * (1 - (clientY - rect.top) / rect.height);
  }
  /**
   * The handle being dragged and where it is. A drag moves only the handle; the look is worked out
   * again once, when it is let go. Working it out on every move (both Autos, and each TIP's miss)
   * made the handle lag far behind the finger on the pit tablets.
   */
  let dragging: { key: string; y: number } | null = $state(null);
  const clampY = (park: ParkHandle, y: number) =>
    Math.round(Math.min(park.max, Math.max(park.min, y)));
  const shownY = (park: ParkHandle) =>
    dragging?.key === park.key ? dragging.y : park.y;
  function drag(park: ParkHandle, e: PointerEvent) {
    const el = e.currentTarget as HTMLElement;
    el.setPointerCapture(e.pointerId);
    el.focus();
    dragging = { key: park.key, y: clampY(park, wallY(e.clientY)) };
  }
  function move(park: ParkHandle, e: PointerEvent) {
    const el = e.currentTarget as HTMLElement;
    if (!el.hasPointerCapture(e.pointerId) || dragging?.key !== park.key)
      return;
    const y = clampY(park, wallY(e.clientY));
    if (y !== dragging.y) dragging = { key: park.key, y };
  }
  /** Let go (or the drag was taken away): the park moves to where the handle is. */
  function drop(park: ParkHandle) {
    if (dragging?.key !== park.key) return;
    const y = dragging.y;
    dragging = null;
    if (y !== Math.round(park.y)) park.set(y);
  }
  function key(park: ParkHandle, e: KeyboardEvent) {
    const step = {
      ArrowUp: 1,
      ArrowRight: 1,
      PageUp: 5,
      ArrowDown: -1,
      ArrowLeft: -1,
      PageDown: -5,
    }[e.key];
    if (step === undefined) return;
    e.preventDefault();
    park.set(park.y + step);
  }

  let pixels = $state(400);
  let { x, y } = $derived(createViewport(pixels));

  const poseAt = (robot: Robot, preview: PreviewResult, s: number) =>
    previewPose(
      preview,
      Math.min(s, preview.endTime),
      robot.doc,
      robot.settings,
    );

  /** The robots as the NECTAR and the POLLEN need them. */
  let fieldRobots = $derived(
    robots.map((robot, i): StagingRobot => ({
      preview: result.previews[i],
      poseAt: (s) => poseAt(robot, result.previews[i], s),
      frame: robot.settings,
      name: robot.doc.auto?.exportName,
      start: robot.doc.startPoint,
      endTime: result.previews[i].endTime,
    })),
  );
  let staged = $derived(stagedPieces(fieldRobots));
  let nectar = $derived(nectarTracks(result.hive.history.tips, fieldRobots));
  let pollen = $derived(
    pollenFlights(fieldRobots, result.hive.values.volleyLoad ?? 4),
  );

  let poses = $derived(
    robots.map((robot, i) => poseAt(robot, result.previews[i], t)),
  );
  let touching = $derived(
    result.contact !== null && t >= result.contact.t - 1e-9,
  );

  function turretOf(i: number) {
    const pose = poses[i];
    const aim = turretAimFrom(
      pose.x,
      pose.y,
      pose.heading,
      robots[i].doc.auto?.drawnFor ?? "RED",
    );
    const spans = turretSpans(result.previews[i]);
    return {
      deg: turretDegAt(t, aim.turretDeg, spans, false),
      aim: turretOnAt(t, spans, false) === 1 ? aim : null,
    };
  }

  const line = (points: BasePoint[]) =>
    points.map((p) => `${p.x},${p.y}`).join(" ");
  const corners = (points: BasePoint[]) =>
    points.map((p) => `${p.x},${p.y}`).join(" ");
</script>

<!--
  The whole field picture, walls and all: the FLOWERs and the tape on the walls drawn whole, not
  cut at the floor's edge (FIELD_IMAGE_OVERHANG past it on every side). The floor inside is
  FIELD_SIZE square, and everything is placed on it.
-->
<div class="wrap">
  <!-- Where a stand-in parks: a rail left of the field, beside its alliance wall; drag a handle up or down. -->
  {#if parks.length}
    <div class="rail">
      <div
        class="rail-floor"
        style:top={`${(FIELD_IMAGE_OVERHANG / (FIELD_SIZE + 2 * FIELD_IMAGE_OVERHANG)) * 100}%`}
        style:bottom={`${(FIELD_IMAGE_OVERHANG / (FIELD_SIZE + 2 * FIELD_IMAGE_OVERHANG)) * 100}%`}
        bind:this={handles}
      >
        <!-- The LOADING ZONE along the wall, and our NECTAR release mark in it. -->
        <div
          class="zone"
          style:top={`${(1 - LOADING_ZONE_Y[1] / FIELD_SIZE) * 100}%`}
          style:height={`${((LOADING_ZONE_Y[1] - LOADING_ZONE_Y[0]) / FIELD_SIZE) * 100}%`}
          title="LOADING ZONE"
        >
          <span>LZ</span>
        </div>
        <div
          class="release"
          style:top={`${(1 - NECTAR_RELEASE.y / FIELD_SIZE) * 100}%`}
          title="Our NECTAR release mark"
        ></div>
        {#each parks as park (park.key)}
          <div
            class="track"
            style:top={`${(1 - park.max / FIELD_SIZE) * 100}%`}
            style:height={`${((park.max - park.min) / FIELD_SIZE) * 100}%`}
            style:background={park.color}
          ></div>
          <div
            class="handle"
            role="slider"
            tabindex="0"
            aria-label={park.label}
            aria-orientation="vertical"
            aria-valuemin={park.min}
            aria-valuemax={park.max}
            aria-valuenow={Math.round(shownY(park))}
            aria-valuetext={`y ${Math.round(shownY(park))} in`}
            title="Drag up or down to move where they park"
            class:held={dragging?.key === park.key}
            style:top={`${(1 - shownY(park) / FIELD_SIZE) * 100}%`}
            style:border-color={park.color}
            onpointerdown={(e) => drag(park, e)}
            onpointermove={(e) => move(park, e)}
            onpointerup={() => drop(park)}
            onpointercancel={() => drop(park)}
            onlostpointercapture={() => drop(park)}
            onkeydown={(e) => key(park, e)}
          >
            <!-- While dragged it shows its y, since the times panel only changes on letting go. -->
            {dragging?.key === park.key ? dragging.y : "P"}
          </div>
        {/each}
      </div>
    </div>
  {/if}
  <div class="field">
    <div
      class="floor"
      style:inset={`${(FIELD_IMAGE_OVERHANG / (FIELD_SIZE + 2 * FIELD_IMAGE_OVERHANG)) * 100}%`}
      bind:clientWidth={pixels}
      role="img"
      aria-label="The field: both robots, their paths with where each is every 5 s, the POLLEN, the CELLs and where they first touch"
    >
      <FieldMapImage src="/fields/biobuzz-dark.webp" fieldMapName="biobuzz" />

      <!-- Under the robots: the CELLs, the paths and the time marks' dots, in field inches (+y up). -->
      <svg
        class="layer"
        style="z-index: 15"
        viewBox={`0 0 ${FIELD_SIZE} ${FIELD_SIZE}`}
        aria-hidden="true"
      >
        <g transform={`matrix(1 0 0 -1 0 ${FIELD_SIZE})`}>
          <HiveCells
            history={result.hive.history}
            values={result.hive.values}
            seconds={t}
          />
          {#each ghosts as route, i (i)}
            <polyline
              points={line(route)}
              fill="none"
              stroke={colors[i]}
              stroke-opacity="0.5"
              stroke-width="0.7"
              stroke-dasharray="2 2"
              stroke-linejoin="round"
            />
          {/each}
          {#each routes as route, i (i)}
            <polyline
              points={line(route)}
              fill="none"
              stroke="rgba(0,0,0,.55)"
              stroke-width="1.7"
              stroke-linejoin="round"
              stroke-linecap="round"
            />
            <polyline
              points={line(route)}
              fill="none"
              stroke={colors[i]}
              stroke-width="0.9"
              stroke-linejoin="round"
              stroke-linecap="round"
            />
          {/each}
          {#each robots as robot, i (i)}
            <!-- Each robot's frame in its colour, so the two are told apart; red while touching. -->
            <polygon
              points={corners(
                robotFootprint(poses[i], {
                  ...robot.settings,
                  safetyMargin: 0,
                }),
              )}
              fill="none"
              stroke={touching ? "#ff2d2d" : colors[i]}
              stroke-width="0.9"
            />
          {/each}
        </g>
      </svg>

      {#each robots as robot, i (i)}
        {@const pose = poses[i]}
        {@const box = boxCentre(pose, robot.settings)}
        <RobotSprite
          xy={{ x: x(box.x), y: y(box.y) }}
          heading={-pose.heading}
          widthPx={x(robot.settings.rLength)}
          heightPx={x(robot.settings.rWidth)}
          settings={{ ...robot.settings, showHeadingArrow: false }}
          alt={robot.name}
          zIndex={20 - i}
        />
        <RobotFeatures {pose} robot={robot.settings} {pixels} zIndex={20 - i} />
        {#if drawsTeamRobot(robot.settings)}
          {@const turret = turretOf(i)}
          <RobotTurret
            {pose}
            turretDeg={turret.deg}
            aim={turret.aim}
            {pixels}
            zIndex={20 - i}
          />
        {/if}
      {/each}

      <!-- Over the robots: the POLLEN and NECTAR in flight, the time marks' labels and the contact ring. -->
      <svg
        class="layer"
        style="z-index: 30"
        viewBox={`0 0 ${FIELD_SIZE} ${FIELD_SIZE}`}
        aria-hidden="true"
      >
        <g transform={`matrix(1 0 0 -1 0 ${FIELD_SIZE})`}>
          <NectarPieces tracks={nectar} {pollen} {staged} seconds={t} />
          {#each marks as list, i (i)}
            {#each list as m (m.t)}
              <circle
                cx={m.at.x}
                cy={m.at.y}
                r="1.3"
                fill="#fff"
                stroke={colors[i]}
                stroke-width="0.6"
              />
            {/each}
          {/each}
          {#if result.contact}
            <circle
              cx={result.contact.at.x}
              cy={result.contact.at.y}
              r="9"
              fill="none"
              stroke="#ff2d2d"
              stroke-opacity={touching ? 1 : 0.55}
              stroke-width="1.2"
              stroke-dasharray={touching ? "" : "3 2.5"}
            />
          {/if}
        </g>
        {#each marks as list, i (i)}
          {#each list as m (m.t)}
            <text
              x={m.at.x + 2}
              y={FIELD_SIZE - m.at.y - 1.6}
              class="mark"
              fill="#fff"
              stroke="rgba(0,0,0,.85)">{m.t}s</text
            >
          {/each}
        {/each}
      </svg>
    </div>
  </div>
</div>

<style>
  .wrap {
    display: flex;
    gap: 4px;
  }
  .rail {
    position: relative;
    flex: none;
    width: 32px;
  }
  .rail-floor {
    position: absolute;
    left: 0;
    right: 0;
  }
  .field {
    flex: 1;
    min-width: 0;
    position: relative;
    aspect-ratio: 1;
    overflow: hidden;
    border-radius: 12px;
    background: #2b2b2b;
  }
  .floor {
    position: absolute;
  }
  .layer {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    overflow: visible;
  }
  .zone {
    position: absolute;
    left: 2px;
    right: 2px;
    border: 1.5px solid #e15759;
    border-radius: 4px;
    background: rgba(225, 87, 89, 0.12);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .zone span {
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    font:
      700 9px system-ui,
      sans-serif;
    color: #e15759;
    letter-spacing: 0.05em;
  }
  .release {
    position: absolute;
    left: 0;
    right: 0;
    height: 0;
    border-top: 1.5px dashed #f0c419;
  }
  .track {
    position: absolute;
    left: 50%;
    width: 4px;
    transform: translateX(-50%);
    border-radius: 2px;
    opacity: 0.45;
  }
  .handle {
    position: absolute;
    left: 50%;
    width: 28px;
    height: 28px;
    transform: translate(-50%, -50%);
    border: 3px solid;
    border-radius: 50%;
    background: #111;
    color: #fff;
    font:
      800 13px/22px system-ui,
      sans-serif;
    text-align: center;
    cursor: ns-resize;
    touch-action: none;
    pointer-events: auto;
    user-select: none;
    box-shadow: 0 1px 4px rgba(0, 0, 0, 0.7);
  }
  /* Wide enough for "120" while dragged. */
  .handle.held {
    width: 40px;
    border-radius: 14px;
    font-size: 12px;
  }
  .handle:focus-visible {
    outline: 2px solid #fff;
    outline-offset: 2px;
  }
  .mark {
    font:
      700 4px system-ui,
      sans-serif;
    stroke-width: 0.9px;
    paint-order: stroke;
  }
</style>
