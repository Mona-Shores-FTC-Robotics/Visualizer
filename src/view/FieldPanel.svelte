<script lang="ts">
  import type { BasePoint, Settings } from "../types";
  import { FIELD_SIZE, LINE_WIDTH, type ColorScheme } from "../config/defaults";
  import { currentFilePath, gridSize, showGrid, snapToGrid } from "../stores";
  import { fieldHover, spotPicker } from "../lib/auto/store";
  import {
    pointAt,
    setShapes,
    updatePoint,
    type PointAddress,
  } from "../model/commands";
  import { atomicSegments, segmentStartById } from "../utils/pathTraversal";
  import { boxCentre, robotFootprint } from "../model/collision";
  import { generateGhostPathPoints, generateOnionLayers } from "../model/sweep";
  import { volleysIn } from "../lib/timing/model";
  import { robotPoseAt } from "../sim/pose";
  import { smoothStrokePreview } from "../lib/pen/strokeFitting";
  import { selectVisibleOnionLayers } from "../lib/scene/onion";
  import { showToast } from "../lib/toast";
  import { distanceBetweenPoints } from "../utils/math";
  import { useProject } from "../state/project.svelte";
  import { useEditor } from "../state/editor.svelte";
  import { usePlayback } from "../state/playback.svelte";
  import { Pause, Play, Repeat } from "@lucide/svelte";
  import IconButton from "../lib/components/ui/IconButton.svelte";
  import type { Overlays } from "../state/overlays.svelte";
  import ContextMenu from "../lib/components/ui/ContextMenu.svelte";
  import type { MenuEntry } from "../lib/components/ui/menu";
  import { surfaceClass } from "../lib/components/ui/styles";
  import FieldMapImage from "../lib/components/FieldMapImage.svelte";
  import FieldLoadingOverlay from "../lib/components/FieldLoadingOverlay.svelte";
  import RobotSprite from "../lib/components/RobotSprite.svelte";
  import RobotFeatures from "../lib/components/RobotFeatures.svelte";
  import RobotTurret from "../lib/components/RobotTurret.svelte";
  import { drawsTeamRobot } from "../lib/auto/teamRobot";
  import {
    turretAimFrom,
    turretDegAt,
    turretOnAt,
    turretSpans,
  } from "../lib/simple/aim";
  import { turretTracks } from "../stores";
  import MathTools from "../lib/MathTools.svelte";
  import PathStrokes from "./scene/PathStrokes.svelte";
  import PathMarkers from "./scene/PathMarkers.svelte";
  import Obstacles from "./scene/Obstacles.svelte";
  import { polylinePath } from "./scene/svgPath";
  import HiveCells from "../lib/match/HiveCells.svelte";
  import NectarPieces from "../lib/match/NectarPieces.svelte";
  import { piecesLeft } from "../lib/match/pollen";
  import {
    COLLISION_COLOR,
    FIELD_POINT_COLOR,
    GHOST_COLOR,
    PEN_PREVIEW_COLOR,
  } from "./scene/colors";
  import ToolRail from "./ToolRail.svelte";
  import FieldViewToggles from "./FieldViewToggles.svelte";
  import PlaybackBar from "./PlaybackBar.svelte";
  import { fieldMapSource } from "./fieldMap";
  import { lockToAxis, snapPoint } from "./snap";
  import { useAuto } from "../state/auto.svelte";
  import AutoFieldOverlay from "../lib/auto/components/AutoFieldOverlay.svelte";
  import { everyStep, stepsOf } from "../lib/simple/steps";
  import FieldRuler from "../lib/components/FieldRuler.svelte";
  import AutoFieldBar from "./AutoFieldBar.svelte";
  import MatchTimeline from "../lib/match/MatchTimeline.svelte";
  import MatchControls from "../lib/match/MatchControls.svelte";
  import { linkSegmentIds } from "../lib/auto/links";
  import { createViewport } from "./viewport";

  interface Props {
    settings: Settings;
    overlays: Overlays;
    /** Picks the field image variant for fields that have one per scheme. */
    scheme: ColorScheme;
    /** The field element, for exporting it as an image. */
    element?: HTMLDivElement;
    /** The field's size on screen, in pixels. */
    pixels?: number;
  }

  let {
    settings,
    overlays,
    scheme,
    element = $bindable(),
    pixels = $bindable(FIELD_SIZE),
  }: Props = $props();

  const project = useProject();
  const editor = useEditor();
  const playback = usePlayback();
  // Fork: the Auto draws the paths itself, coloured by branch.
  const auto = useAuto();
  let autoActive = $derived(
    Boolean(auto.auto && auto.catalog) && !overlays.active,
  );
  let overlayLinks = $derived(
    overlays.items.map((overlay) =>
      overlay.doc.auto
        ? linkSegmentIds(overlay.doc.auto, overlay.doc.lines)
        : undefined,
    ),
  );
  /**
   * Fork: with several Autos shown together, each draws only the branch its preview takes; the
   * others are hidden, or faint with "Other branches". Segment ids of the paths it does not drive.
   */
  let overlayUntaken = $derived(
    overlays.items.map((overlay) => {
      const preview = auto.overlayTogether.previews.get(overlay);
      if (!preview) return new Set<string>();
      const driven = new Set(preview.drives.map((drive) => drive.pathId));
      return new Set(
        overlay.doc.lines
          .filter((line) => !driven.has(line.id))
          .flatMap((line) =>
            atomicSegments([line]).map((segment) => segment.id),
          ),
      );
    }),
  );
  let overlayTaken = $derived(
    overlays.items.map((overlay, index) => {
      const untaken = overlayUntaken[index];
      return new Set(
        overlay.doc.lines
          .flatMap((line) =>
            atomicSegments([line]).map((segment) => segment.id),
          )
          .filter((id) => !untaken.has(id)),
      );
    }),
  );
  const union = (a: ReadonlySet<string> | undefined, b: ReadonlySet<string>) =>
    a ? new Set([...a, ...b]) : b;
  let matchSeconds = $derived(playback.seconds);
  function seekMatch(seconds: number) {
    if (playback.duration > 0)
      playback.seek(Math.min(100, (seconds / playback.duration) * 100));
  }

  let stageWidth = $state(FIELD_SIZE);
  let stageHeight = $state(FIELD_SIZE);
  $effect.pre(() => {
    // Fork: room round the field for the ruler (FieldRuler) outside its left and bottom edges.
    pixels = Math.max(1, Math.floor(Math.min(stageWidth, stageHeight) - 48));
  });
  let viewport = $derived(createViewport(pixels));
  let { x, y } = $derived(viewport);

  let doc = $derived(project.doc);
  /** Fork: the spots a Launch all fires from, for the selected spot's aim line (AutoFieldOverlay). */
  let launchSpots = $derived(
    new Set(
      everyStep(stepsOf(doc)).flatMap((step) =>
        step.kind === "launch" && step.atSpot ? [step.atSpot] : [],
      ),
    ),
  );
  let obstaclesOn = $derived(Boolean(settings.experimentalFeatures?.obstacles));
  let fieldMapSrc = $derived(fieldMapSource(settings, scheme));
  let robotImageSrc = $derived(settings.robotImage || "/robot.png");
  let loadedFieldMap = $state("");
  let loadedRobotImage = $state("");
  let assetsReady = $derived(
    loadedFieldMap === fieldMapSrc && loadedRobotImage === robotImageSrc,
  );

  let ghost = $derived(
    settings.showGhostPaths && !overlays.active
      ? generateGhostPathPoints(doc.startPoint, doc.lines, settings.rWidth, 50)
      : [],
  );
  let overlayGhosts = $derived(
    settings.showGhostPaths && overlays.active
      ? overlays.items.map((overlay) =>
          generateGhostPathPoints(
            overlay.doc.startPoint,
            overlay.doc.lines,
            settings.rWidth,
            50,
          ),
        )
      : [],
  );
  let onionLayers = $derived(
    settings.showOnionLayers && !overlays.active
      ? selectVisibleOnionLayers(
          generateOnionLayers(
            doc.startPoint,
            doc.lines,
            settings.rLength,
            settings.rWidth,
            settings.onionLayerSpacing || 6,
          ),
          playback.prediction,
          playback.percent,
          settings.onionNextPointOnly,
        )
      : [],
  );
  let penPreview = $derived(
    editor.tool === "pen" && editor.penStroke.length >= 2
      ? smoothStrokePreview(editor.penStroke, 4)
      : [],
  );
  /** Each collision as the stretch of path the robot overlaps, plus where it first touches. */
  let collisionMarks = $derived(
    playback.collisions.map((collision) => {
      const samples = 24;
      const trace = Array.from({ length: samples + 1 }, (_, i) => {
        const pose = robotPoseAt(
          collision.start + ((collision.end - collision.start) * i) / samples,
          playback.prediction.timeline,
          doc.startPoint,
          doc.lines,
          settings,
        );
        return { x: pose.x, y: pose.y };
      });
      return {
        trace,
        footprint: robotFootprint(collision.firstContact, settings),
      };
    }),
  );

  /**
   * Fork: our robot's turret at the playhead: where a tracking turret would point from `pose`, and
   * how far round it is (straight ahead, unless a card of `preview` aims it or the view's "turret
   * tracks" is on).
   */
  const turretAt = (
    pose: { x: number; y: number; heading: number },
    preview: Parameters<typeof turretSpans>[0] | null | undefined,
    alliance: "RED" | "BLUE" | undefined,
  ) => {
    const aim = turretAimFrom(pose.x, pose.y, pose.heading, alliance ?? "RED");
    const spans = preview ? turretSpans(preview) : [];
    const on = turretOnAt(matchSeconds, spans, $turretTracks);
    return {
      deg: turretDegAt(matchSeconds, aim.turretDeg, spans, $turretTracks),
      // The line of the shot only while the turret is on the CELL.
      aim: on === 1 ? aim : null,
    };
  };
  let showTurret = $derived(drawsTeamRobot(settings));
  /**
   * Fork: the volley the robot is firing at the playback clock (a Launch all step, or LaunchAll
   * alongside a wait), with the pieces still to leave, so a shot is never mistaken for a skipped one.
   * Pieces leave evenly over the volley (the pick that fires from the FLOWER: over its time
   * against the FLOWER, see piecesLeft); null when it is not firing.
   */
  let launching = $derived.by(() => {
    const preview = auto.preview;
    if (!preview || overlays.active) return null;
    const t = playback.seconds;
    const shot = [...preview.actions, ...preview.launches].find(
      (a) =>
        volleysIn(a.command) > 0 &&
        !("unfired" in a && a.unfired) &&
        t >= a.t0 - 1e-9 &&
        t < a.t1,
    );
    if (!shot) return null;
    const pieces = Math.max(
      1,
      Math.round((auto.hive?.values.volleyLoad ?? 4) * volleysIn(shot.command)),
    );
    return { pieces, left: piecesLeft(shot, t, pieces) };
  });

  /** Screen pose for a robot sprite; sprites rotate clockwise. */
  const sprite = (pose: { x: number; y: number; heading: number }) => ({
    xy: { x: x(pose.x), y: y(pose.y) },
    heading: -pose.heading,
  });
  /** Fork: the sprite for the robot's box, which may sit ahead of its centre (`rForward`). */
  const boxSprite = (pose: { x: number; y: number; heading: number }) =>
    sprite({ ...boxCentre(pose, settings), heading: pose.heading });

  type DragTarget =
    | { kind: "project"; address: PointAddress }
    | { kind: "overlay"; index: number; address: PointAddress };
  let drag = $state<{
    target: DragTarget;
    offset: BasePoint;
    /** Fork: what Shift-drag keeps the point level or plumb with. */
    anchor: BasePoint;
  } | null>(null);
  let pendingMove: (() => void) | null = null;

  function fieldPoint(event: PointerEvent | MouseEvent): BasePoint {
    const rect = element!.getBoundingClientRect();
    return {
      x: x.invert(event.clientX - rect.left),
      y: y.invert(event.clientY - rect.top),
    };
  }

  function snapped(point: BasePoint): BasePoint {
    return snapPoint(point, {
      snapToGrid: $snapToGrid,
      showGrid: $showGrid,
      gridSize: $gridSize,
    });
  }

  function beginDrag(target: DragTarget, event: PointerEvent) {
    const source =
      target.kind === "project" ? doc : overlays.items[target.index]?.doc;
    const point = source && pointAt(source, target.address);
    if (!point) return;
    const mouse = fieldPoint(event);
    // A path point lines up with its segment's start; anything else with
    // where the drag began.
    const segmentStart =
      target.kind === "project" && target.address.kind === "path"
        ? segmentStartById(doc.startPoint, doc.lines, target.address.lineId)
        : null;
    drag = {
      target,
      offset: { x: point.x - mouse.x, y: point.y - mouse.y },
      anchor: segmentStart
        ? { x: segmentStart.x, y: segmentStart.y }
        : { x: point.x, y: point.y },
    };
    (event.currentTarget as Element)
      .closest("svg")
      ?.setPointerCapture(event.pointerId);
  }

  type PressTarget = "path" | "shape" | "field";
  /** The open context menu, and what the right-click that opened it landed on. */
  let menu = $state<{
    x: number;
    y: number;
    target: PressTarget;
    at: BasePoint;
  } | null>(null);
  let pressedTarget: PressTarget = "field";

  function onProjectPointDown(
    address: PointAddress,
    locked: boolean,
    event: PointerEvent,
  ) {
    if (editor.tool !== "select") return;
    event.stopPropagation();
    pressedTarget = "path";
    if (address.kind === "path") {
      editor.selectPoint(address.lineId, address.index);
    }
    if (!locked && event.button === 0) {
      beginDrag({ kind: "project", address }, event);
    }
  }

  function onSegmentDown(lineId: string, event: PointerEvent) {
    if (editor.tool !== "select") return;
    event.stopPropagation();
    pressedTarget = "path";
    editor.selectPoint(lineId, 0);
  }

  function onShapePress(shapeId: string, event: PointerEvent) {
    if (editor.tool !== "select") return;
    event.stopPropagation();
    pressedTarget = "shape";
    editor.selectShape(shapeId);
  }

  function onContextMenu(event: MouseEvent) {
    event.preventDefault();
    if (editor.tool !== "select" || overlays.active) return;
    menu = {
      x: event.clientX,
      y: event.clientY,
      target: pressedTarget,
      at: snapped(fieldPoint(event)),
    };
  }

  let menuEntries = $derived.by((): MenuEntry[] => {
    if (!menu) return [];
    const { target, at } = menu;
    const line = editor.selectedLine;
    if (target === "shape" && editor.selectedShape) {
      const shapeId = editor.selectedShape.id;
      return [
        {
          label: "Delete obstacle",
          danger: true,
          run: () => {
            project.apply(
              setShapes(doc.shapes.filter((shape) => shape.id !== shapeId)),
            );
            editor.clearSelection();
          },
        },
      ];
    }
    if (target === "field" || !line) {
      return [
        { label: "Add path here", run: () => editor.addPathAt(at) },
        ...(line
          ? [
              {
                label: `Add control point to ${line.name || "the selected path"}`,
                run: () => editor.addControlPoint(at),
              },
            ]
          : []),
      ];
    }
    const onEndPoint = editor.selectedPointIndex === 0;
    return [
      {
        label: "Add control point here",
        hint: "A",
        run: () => editor.addControlPoint(at),
      },
      {
        label: "Insert a path before this point",
        run: () => editor.insertPathBeforeSelection(),
      },
      "separator",
      {
        label: onEndPoint ? "Delete path" : "Delete control point",
        hint: "Del",
        danger: true,
        disabled: onEndPoint && atomicSegments(doc.lines).length <= 1,
        run: () => editor.deleteSelectedPoint(),
      },
    ];
  });

  /** Drag edits are applied once per frame; the scene redraw is the heavy part. */
  function scheduleMove(move: () => void) {
    if (!pendingMove) requestAnimationFrame(flushMove);
    pendingMove = move;
  }

  function flushMove() {
    const move = pendingMove;
    pendingMove = null;
    move?.();
  }

  function onPointerDown(event: PointerEvent) {
    pressedTarget = "field";
    if (event.button !== 0) return;
    const point = fieldPoint(event);
    // Fork: the simple builder is waiting for a spot.
    if ($spotPicker) {
      $spotPicker(snapped(point));
      return;
    }
    if (editor.tool === "select") {
      editor.clearSelection();
    } else if (editor.tool === "pen") {
      editor.penStroke = [snapped(point)];
      (event.currentTarget as Element).setPointerCapture(event.pointerId);
    } else if (editor.tool === "coordinate") {
      const { x: px, y: py } = snapped(point);
      const text = `${px.toFixed(2)}, ${py.toFixed(2)}`;
      void navigator.clipboard?.writeText(text);
      showToast(`Copied (${text})`, "success");
      editor.setTool("select");
    }
  }

  function onPointerMove(event: PointerEvent) {
    const point = fieldPoint(event);
    fieldHover.set(point);
    if (editor.tool === "coordinate") {
      editor.coordinateHover = snapped(point);
    } else if (editor.tool === "pen" && editor.penStroke.length > 0) {
      const next = snapped(point);
      const last = editor.penStroke[editor.penStroke.length - 1];
      if (distanceBetweenPoints(last, next) >= 0.2) {
        editor.penStroke = [...editor.penStroke, next];
      }
    } else if (drag) {
      const { target, offset, anchor } = drag;
      const free = snapped({ x: point.x + offset.x, y: point.y + offset.y });
      const next = event.shiftKey ? lockToAxis(free, anchor) : free;
      scheduleMove(() => {
        if (target.kind === "project") {
          project.preview(updatePoint(target.address, next));
        } else {
          overlays.movePoint(target.index, target.address, next);
        }
      });
    }
  }

  function onPointerUp() {
    if (editor.tool === "pen" && editor.penStroke.length > 0) {
      editor.commitPenStroke(Number(settings.penToolMaxPaths ?? 8));
    }
    if (drag) {
      flushMove();
      project.commit();
      drag = null;
    }
  }

  function onDoubleClick(event: MouseEvent) {
    if (editor.tool !== "select") return;
    if ((event.target as Element).closest("[role=button]")) return;
    editor.addPathAt(snapped(fieldPoint(event)));
  }
</script>

<main class={[surfaceClass, "flex min-h-0 flex-col gap-2 p-2"]}>
  <!-- Fork: in the Match view with two Autos the bar's questions are in the left panel. -->
  {#if auto.auto && !auto.matchSides}<AutoFieldBar {overlays} />{/if}
  <div
    class="relative flex min-h-0 flex-1 items-center justify-center rounded-xl bg-body/10"
    bind:clientWidth={stageWidth}
    bind:clientHeight={stageHeight}
  >
    <!-- Fork: the Match view edits nothing on the field, so its drawing tools step aside. -->
    {#if !auto.matchSides}
      <div class="absolute top-2 left-2 z-50"><ToolRail /></div>
      <div class="absolute top-2 right-2 z-50"><FieldViewToggles /></div>
    {/if}

    <div class="relative">
      <FieldRuler {x} {y} {pixels} />
      <div
        bind:this={element}
        class="relative overflow-clip rounded-lg bg-base select-none"
        role="application"
        style={`width: ${pixels}px; height: ${pixels}px; max-width: 100%; max-height: 100%; aspect-ratio: 1 / 1; -webkit-touch-callout: none;`}
        oncontextmenu={onContextMenu}
      >
        <FieldMapImage
          src={fieldMapSrc}
          fieldMapName={settings.fieldMap}
          onSettled={() => (loadedFieldMap = fieldMapSrc)}
        />

        <svg
          class="pointer-events-none absolute inset-0 z-15"
          viewBox={`0 0 ${FIELD_SIZE} ${FIELD_SIZE}`}
          width={pixels}
          height={pixels}
          aria-hidden="true"
        >
          <g transform={`matrix(1 0 0 -1 0 ${FIELD_SIZE})`}>
            {#each doc.fieldPoints as point, i (i)}
              <circle
                cx={point.x}
                cy={point.y}
                r={(Math.max(0.6, point.radius ?? 2.2) * FIELD_SIZE) / pixels}
                fill={point.color || FIELD_POINT_COLOR}
                opacity={Math.max(0, Math.min(1, point.opacity ?? 1))}
              />
            {/each}
          </g>
        </svg>

        {#if autoActive && auto.auto && auto.catalog}
          <AutoFieldOverlay
            auto={auto.auto}
            catalog={auto.catalog}
            preview={auto.preview}
            {x}
            {y}
            focusLine={auto.focusedPark}
            robotLength={settings.rLength}
            robotWidth={settings.rWidth}
            {launchSpots}
            markers={!overlays.hideMarkers}
          />
        {/if}

        {#if editor.tool === "coordinate" && editor.coordinateHover}
          <div
            class="pointer-events-none absolute z-40 -translate-x-1/2 -translate-y-full rounded bg-black/85 px-2 py-1 text-[11px] font-medium whitespace-nowrap text-white shadow"
            style={`left: ${x(editor.coordinateHover.x)}px; top: ${y(editor.coordinateHover.y)}px;`}
          >
            <span class="mr-1 text-primary">+</span>
            {editor.coordinateHover.x.toFixed(2)}, {editor.coordinateHover.y.toFixed(
              2,
            )}
          </div>
        {/if}

        <MathTools
          {x}
          {y}
          fieldElement={element}
          robotXY={sprite(playback.robotPose).xy}
        />

        {#if overlays.active}
          {#each playback.overlayPoses as pose, index (index)}
            {#if overlays.drawHidden !== index}
              {@const { xy, heading } = boxSprite(pose)}
              <RobotSprite
                {xy}
                {heading}
                widthPx={x(settings.rLength)}
                heightPx={x(settings.rWidth)}
                {settings}
                alt="Robot {index + 1}"
                zIndex={20 - index}
                arrowZIndex={20 - index}
                opacity={1 - index * 0.15}
                arrowId="arrowhead-{index}"
                onImageSettled={() => (loadedRobotImage = robotImageSrc)}
              />
              <RobotFeatures
                {pose}
                robot={settings}
                {pixels}
                zIndex={20 - index}
                opacity={1 - index * 0.15}
              />
              {#if showTurret}
                {@const turret = turretAt(
                  pose,
                  auto.overlayTogether.previews.get(overlays.items[index]),
                  overlays.items[index]?.doc.auto?.drawnFor,
                )}
                <RobotTurret
                  {pose}
                  turretDeg={turret.deg}
                  aim={turret.aim}
                  {pixels}
                  zIndex={20 - index}
                  opacity={1 - index * 0.15}
                />
              {/if}
            {/if}
          {/each}
        {:else}
          {@const { xy, heading } = boxSprite(playback.robotPose)}
          <RobotSprite
            {xy}
            {heading}
            widthPx={x(settings.rLength)}
            heightPx={x(settings.rWidth)}
            {settings}
            alt="Robot"
            zIndex={20}
            arrowZIndex={21}
            arrowId="arrowhead-main"
            onImageSettled={() => (loadedRobotImage = robotImageSrc)}
          />
          <RobotFeatures pose={playback.robotPose} robot={settings} {pixels} />
          {#if showTurret}
            {@const turret = turretAt(
              playback.robotPose,
              auto.preview,
              doc.auto?.drawnFor,
            )}
            <RobotTurret
              pose={playback.robotPose}
              turretDeg={turret.deg}
              aim={turret.aim}
              {pixels}
            />
          {/if}
          {#if launching}
            {@const at = sprite(playback.robotPose).xy}
            <div
              class="pointer-events-none absolute rounded bg-amber-400 px-1.5 py-0.5 font-mono text-[11px] font-bold whitespace-nowrap text-black shadow"
              style={`left: ${at.x}px; top: ${at.y - x(settings.rLength) * 0.75}px; transform: translate(-50%, -100%); z-index: 25;`}
              data-testid="launch-marker"
              title="Launch all: the pieces still in the robot leave over the volley"
            >
              LAUNCH {"●".repeat(launching.left)}{"○".repeat(
                launching.pieces - launching.left,
              )}
            </div>
          {/if}
        {/if}

        <svg
          class={[
            "absolute inset-0 z-30",
            (editor.tool !== "select" || $spotPicker) && "cursor-crosshair",
            drag && "cursor-grabbing",
          ]}
          viewBox={`0 0 ${FIELD_SIZE} ${FIELD_SIZE}`}
          width={pixels}
          height={pixels}
          role="presentation"
          onpointerdown={onPointerDown}
          onpointermove={onPointerMove}
          onpointerup={onPointerUp}
          onlostpointercapture={onPointerUp}
          onpointerleave={() => {
            editor.coordinateHover = null;
            fieldHover.set(null);
          }}
          ondblclick={onDoubleClick}
        >
          <g transform={`matrix(1 0 0 -1 0 ${FIELD_SIZE})`}>
            {#if auto.hive && /biobuzz/.test(fieldMapSrc)}
              <HiveCells
                history={auto.hive.history}
                values={auto.hive.values}
                seconds={playback.seconds}
              />
            {/if}
            {#if obstaclesOn}
              <Obstacles
                shapes={doc.shapes}
                selectedId={editor.selectedShape?.id}
                onShapeDown={onShapePress}
                onVertexDown={(address, event) => {
                  if (editor.tool !== "select" || address.kind !== "vertex") {
                    return;
                  }
                  onShapePress(address.shapeId, event);
                  if (event.button === 0) {
                    beginDrag({ kind: "project", address }, event);
                  }
                }}
              />
            {/if}

            {#if ghost.length >= 3}
              <path
                d={polylinePath(ghost, true)}
                fill={GHOST_COLOR}
                stroke={GHOST_COLOR}
                stroke-width={0.5}
                opacity={0.15}
                pointer-events="none"
              />
            {/if}
            {#each overlayGhosts as outline, index (index)}
              {#if outline.length >= 3 && overlays.drawHidden !== index}
                <path
                  d={polylinePath(outline, true)}
                  fill={overlays.items[index]?.color ?? GHOST_COLOR}
                  stroke={overlays.items[index]?.color ?? GHOST_COLOR}
                  stroke-width={0.5}
                  opacity={0.15}
                  pointer-events="none"
                />
              {/if}
            {/each}
            {#each onionLayers as layer, index (index)}
              <path
                d={polylinePath(layer.corners, true)}
                fill="none"
                stroke={settings.onionColor || "#dc2626"}
                stroke-width={0.28}
                opacity={0.9}
                pointer-events="none"
              />
            {/each}

            {#if penPreview.length >= 2}
              <path
                d={polylinePath(penPreview)}
                fill="none"
                stroke={PEN_PREVIEW_COLOR}
                stroke-width={LINE_WIDTH * 0.9}
                stroke-dasharray="0.6 0.6"
                opacity={0.35}
                pointer-events="none"
              />
            {/if}

            {#if overlays.active}
              {#if auto.overlayUntaken}
                {#each overlays.items as overlay, index (overlay.filePath)}
                  {#if overlays.drawHidden !== index}
                    <PathStrokes
                      startPoint={overlay.doc.startPoint}
                      lines={overlay.doc.lines}
                      idPrefix={`additional-path-${index}-untaken`}
                      color={overlay.color}
                      opacity={(settings.pathOpacity || 1) * 0.25}
                      honorLocked={false}
                      hidden={union(overlayLinks[index], overlayTaken[index])}
                    />
                  {/if}
                {/each}
              {/if}
              {#each overlays.items as overlay, index (overlay.filePath)}
                {#if overlays.drawHidden !== index}
                  <PathStrokes
                    startPoint={overlay.doc.startPoint}
                    lines={overlay.doc.lines}
                    idPrefix={`additional-path-${index}-line`}
                    color={overlay.color}
                    opacity={(settings.pathOpacity || 1) * (1 - index * 0.1)}
                    honorLocked={false}
                    hidden={union(overlayLinks[index], overlayUntaken[index])}
                  />
                {/if}
              {/each}
              {#each overlays.items as overlay, index (overlay.filePath)}
                {#if overlays.drawHidden !== index && !overlays.hideMarkers}
                  <PathMarkers
                    startPoint={overlay.doc.startPoint}
                    lines={overlay.doc.lines}
                    hidden={auto.overlayUntaken
                      ? overlayLinks[index]
                      : union(overlayLinks[index], overlayUntaken[index])}
                    idPrefix={`additional-path-${index}-point`}
                    color={overlay.color}
                    radiusScale={0.9}
                    opacity={0.8}
                    onPointDown={(address, locked, event) => {
                      if (overlay.filePath === $currentFilePath) {
                        onProjectPointDown(address, locked, event);
                        return;
                      }
                      if (editor.tool !== "select") return;
                      event.stopPropagation();
                      if (!locked && event.button === 0)
                        beginDrag({ kind: "overlay", index, address }, event);
                    }}
                  />
                {/if}
              {/each}
            {:else}
              <!-- In Auto mode the overlay draws the paths; these stay to be clicked. -->
              <PathStrokes
                startPoint={doc.startPoint}
                lines={doc.lines}
                idPrefix="line"
                opacity={autoActive ? 0 : settings.pathOpacity || 1}
                selectedId={editor.selectedLineId}
                hidden={auto.hiddenIds}
                {onSegmentDown}
              />
              {#each collisionMarks as mark, index (index)}
                <path
                  d={polylinePath(mark.trace)}
                  fill="none"
                  stroke={COLLISION_COLOR}
                  stroke-width={LINE_WIDTH * 2.2}
                  stroke-linecap="round"
                  opacity={0.55}
                  pointer-events="none"
                />
                <path
                  d={polylinePath(mark.footprint, true)}
                  fill="none"
                  stroke={COLLISION_COLOR}
                  stroke-width={0.35}
                  stroke-dasharray="1 0.6"
                  pointer-events="none"
                />
              {/each}
              {#if !overlays.hideMarkers}
                <PathMarkers
                  startPoint={doc.startPoint}
                  lines={doc.lines}
                  idPrefix="point"
                  selection={{
                    lineId: editor.selectedLineId,
                    index: editor.selectedPointIndex,
                  }}
                  showAll={settings.showAllPoints}
                  handlesFor={autoActive ? auto.handleSegments : undefined}
                  hidden={auto.hiddenIds}
                  onPointDown={onProjectPointDown}
                />
              {/if}
            {/if}
            <!-- Fork: the human player's NECTAR, over the paths so a piece on one is seen. -->
            {#if (auto.nectar.length || auto.pollen.length || auto.staged.length) && /biobuzz/.test(fieldMapSrc)}
              <NectarPieces
                tracks={auto.nectar}
                pollen={auto.pollen}
                staged={auto.staged}
                seconds={playback.seconds}
              />
            {/if}
          </g>
        </svg>

        {#if !assetsReady}
          <FieldLoadingOverlay />
        {/if}
      </div>
    </div>
  </div>

  {#if overlays.active && auto.matchTimeline && auto.matchLanes}
    <MatchTimeline
      lanes={auto.matchLanes}
      seconds={matchSeconds}
      onSeek={seekMatch}
      compact={auto.matchSides}
      hiveChanged={Object.keys(auto.match.hive).length > 0}
    >
      {#snippet hive()}
        <MatchControls
          robots={auto.matchRobots}
          controls={auto.match}
          base={auto.baseValues}
          entries={auto.overlayTogether.entries}
          values={auto.matchValues}
          show="hive"
        />
      {/snippet}
      {#snippet controls()}
        <!-- Fork: the timeline is the clock in the Match view, so play and loop sit on it. -->
        <IconButton
          size="sm"
          label={playback.playing ? "Pause (Space)" : "Play (Space)"}
          onclick={() => playback.toggle()}
          class="text-primary!"
        >
          {#if playback.playing}<Pause />{:else}<Play />{/if}
        </IconButton>
        <IconButton
          size="sm"
          label={playback.loop ? "Looping" : "Loop"}
          active={playback.loop}
          onclick={() => (playback.loop = !playback.loop)}
        >
          <Repeat />
        </IconButton>
      {/snippet}
    </MatchTimeline>
    {#if auto.matchControls && !auto.matchSides}
      <div class="max-h-[40vh] shrink-0 overflow-y-auto">
        <!-- Fork: with two Autos each robot's sliders are in a side panel; the HIVE stays here. -->
        <MatchControls
          robots={auto.matchRobots}
          controls={auto.match}
          base={auto.baseValues}
          entries={auto.overlayTogether.entries}
          values={auto.matchValues}
          show="all"
          result={auto.matchResultLine}
          untaken={auto.overlayUntaken}
          onUntaken={(on) => (auto.overlayUntaken = on)}
        />
      </div>
    {/if}
  {/if}
  {#if !auto.matchSides}
    <PlaybackBar />
  {/if}
</main>

{#if menu}
  <ContextMenu
    x={menu.x}
    y={menu.y}
    entries={menuEntries}
    onClose={() => (menu = null)}
  />
{/if}
