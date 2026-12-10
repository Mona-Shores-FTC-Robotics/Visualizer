import { getContext, setContext, untrack } from "svelte";
import { fromStore } from "svelte/store";
import type { Settings } from "../types";
import type { ProjectDoc } from "../io";
import { FIELD_SIZE } from "../config";
import type { Command } from "../model/commands";
import type { RobotPose } from "../sim/pose";
import { atomicSegments } from "../utils/pathTraversal";
import { createSegment } from "../utils/normalize";
import {
  autoSection,
  connectAutoStore,
  parseSelection,
  previewScenario,
  partnerTipAt,
  resetAutoView,
  selectedCardId,
  setNewPathHandler,
} from "../lib/auto/store";
import { allCards, findCard } from "../lib/auto/tree";
import { autoFromPaths, insertPathCard, newPathStart } from "../lib/auto/edit";
import type { PinState } from "../lib/auto/pins";
import { linkSegmentIds } from "../lib/auto/links";
import { settleDoc } from "../lib/auto/settle";
import { buildPathCatalog } from "../lib/auto/geometry";
import { validateAuto } from "../lib/auto/validate";
import { worstCase, type PreviewResult } from "../lib/auto/simulate";
import { previewPose } from "../lib/auto/previewPose";
import {
  previewTogether,
  robotValues,
  volleysOf,
  type FieldEntry,
  type TogetherResult,
} from "../lib/timing/together";
import {
  hiveHistory,
  simRobotFacts,
  type TimingValues,
} from "../lib/timing/model";
import type { HiveHistory } from "../lib/match/hiveView";
import { nectarTracks, type NectarTrack } from "../lib/match/nectar";
import { pollenFlights, type PieceFlight } from "../lib/match/pollen";
import {
  stagedPieces,
  type StagedPiece,
  type StagingRobot,
} from "../lib/match/staged";
import {
  aimMovedLaunchSpots,
  aimOwnLaunchSpots,
  ownSpotsSeen,
  type OwnSpotsSeen,
} from "../lib/team/teamSpots";
import {
  laneName,
  matchLanes,
  matchResult,
  type MatchLanes,
} from "../lib/match/lanes";
import { robotFootprint } from "../model/collision";
import { polygonsOverlap } from "../utils/geometry";
import { MatchControls } from "../lib/match/controls.svelte";
import { isSimple } from "../lib/simple/steps";
import { withSpotParks } from "../lib/simple/parkFrom";
import {
  applyTeamSpots,
  samePose,
  startSpotFollowsStart,
  type TeamSpots,
} from "../lib/team/teamSpots";
import { editSpot, teamSpots, unlockedSpots } from "../lib/team/spotsStore";
import { teamTiming, timingValues } from "../lib/timing/store";
import { currentFilePath } from "../stores";

/** Fork: a robot's facts, the simulator's with the Match view's own over them. */
function ownFacts(
  sim: Partial<TimingValues> | undefined,
  own: Partial<TimingValues> | undefined,
): Partial<TimingValues> | undefined {
  return sim || own ? { ...sim, ...own } : undefined;
}
import type { Tip } from "../lib/timing/model";
import type { EditorState } from "./editor.svelte";
import type { Overlay, Overlays } from "./overlays.svelte";
import type { ProjectStore } from "./project.svelte";
import { workspaceDocument } from "../lib/repo/workspaceStore";

/**
 * Fork: the Auto Builder's side of the app. The open project's Auto (kept in
 * `project.doc.auto`), its preview, and what keeps it consistent with the
 * paths: pins hold path ends on named points, and link paths move the chain
 * to wherever a branch starts. Upstream's components read the preview
 * through `Playback` and draw the Auto through the components in lib/auto.
 */
export class AutoState {
  #workspace = fromStore(workspaceDocument);
  /** With several Autos shown together: draw the branches their previews do not take, faint. */
  overlayUntaken = $state(false);
  /** With several Autos shown together: the Match timeline under the field (lib/match). */
  matchTimeline = $state(true);
  /** With the Match timeline: its what-if controls under it. */
  matchControls = $state(true);
  /** The Match view's what-ifs: facts, triggers and no-shows for this look only. */
  match = new MatchControls();

  #project: ProjectStore;
  #getSettings: () => Settings;
  #overlays: Overlays;
  #scenario = fromStore(previewScenario);
  #partnerTip = fromStore(partnerTipAt);
  #timingValues = fromStore(timingValues);
  /** Fork: the team's timing file, for each Auto's robot facts (simRobotFacts). */
  #teamTiming = fromStore(teamTiming);
  #filePath = fromStore(currentFilePath);
  #selection = fromStore(selectedCardId);
  /** Fork: the team's spots and which are unlocked (lib/team/spotsStore.ts). */
  #teamSpots = fromStore(teamSpots);
  #unlocked = fromStore(unlockedSpots);
  /** The pins as they last held; see `resolvePins`. */
  #pinned: PinState | null = null;
  /** The Auto's own spots as last seen (teamSpots.ts aimOwnLaunchSpots); null until a loaded file has been seen. */
  #ownSeen: OwnSpotsSeen | null = null;

  auto = $derived.by(() => this.#project.doc.auto ?? null);
  /** Fork: the Auto is all simple-builder steps, so "← Simple" can show it there. */
  simple = $derived.by(() => isSimple(this.#project.doc));
  /**
   * The open project's preview, while it is what plays: other files shown
   * together take over the clock and the field.
   */
  playing = $derived.by(() =>
    this.#overlays.active ? null : (this.together?.previews[0] ?? null),
  );
  /** The settings the preview times the robot with. */
  get settings(): Settings {
    return this.#getSettings();
  }
  catalog = $derived.by(() =>
    this.auto
      ? buildPathCatalog(
          this.#project.doc.startPoint,
          this.#project.doc.lines,
          this.#getSettings(),
        )
      : null,
  );
  issues = $derived.by(() =>
    this.auto && this.catalog
      ? validateAuto(this.auto, this.catalog, this.#project.doc.startPoint)
      : [],
  );
  /** The Auto being edited, previewed alone (its own volleys TIP the HIVE). */
  together = $derived.by((): TogetherResult | null => {
    const auto = this.auto;
    const catalog = this.catalog;
    if (!auto || !catalog) return null;
    const doc = this.#project.doc;
    // Alone, nothing models the partner's Auto, so a tip we wait for is
    // taken to come.
    return previewTogether(
      [
        {
          ...this.#entry(doc, this.#getSettings(), this.#scenario.current),
          own: simRobotFacts(
            this.#teamTiming.current?.file,
            laneName(this.#filePath.current ?? ""),
          ),
        },
      ],
      this.match.withTips(this.#timingValues.current),
      true,
      { tipsCome: true, partnerTip: this.#partnerTip.current },
    );
  });
  preview = $derived(this.together?.previews[0] ?? null);
  worst = $derived(
    this.auto && this.catalog ? worstCase(this.auto, this.catalog) : null,
  );
  /** Link paths: drawn by nobody, grabbed by nobody. */
  linkIds: ReadonlySet<string> = $derived.by(() =>
    this.auto ? linkSegmentIds(this.auto, this.#project.doc.lines) : NONE,
  );
  /**
   * Fork: the spot park the simple builder's P shows (a line id of AutoSection.parkFrom), and
   * whether its control points are out for editing.
   */
  focusedPark = $state<string | null>(null);
  editingPark = $state(false);
  /** Paths the field draws no stroke or point for: the links, and the spot parks not shown. */
  hiddenIds: ReadonlySet<string> = $derived.by(() => {
    const parks = Object.values(this.auto?.parkFrom ?? {}).filter(
      (id) => id !== this.focusedPark,
    );
    return parks.length ? idSet([...this.linkIds, ...parks]) : this.linkIds;
  });
  /** The segments of the selected path card: only they show control points. */
  handleSegments = $derived.by(() => {
    if (this.editingPark && this.focusedPark) return idSet([this.focusedPark]);
    const { cardId } = parseSelection(this.#selection.current);
    const card = this.auto && cardId ? findCard(this.auto.cards, cardId) : null;
    if (card?.kind !== "path") return NONE;
    const path = this.#project.doc.lines.find(
      (line) => line.id === card.lineId,
    );
    return idSet(
      path ? atomicSegments([path]).map((segment) => segment.id) : [],
    );
  });

  /**
   * The overlays' Autos previewed together: their volleys
   * share one HIVE, so one robot's wait for its CELL ends on the other's TIP.
   */
  overlayTogether = $derived.by(() => {
    // eslint-disable-next-line svelte/prefer-svelte-reactivity -- rebuilt whole on every change
    const previews = new Map<Overlay, PreviewResult>();
    const withAuto = this.#overlays.items.filter((overlay) => overlay.doc.auto);
    const match = this.match;
    const entries = withAuto.map((overlay): FieldEntry => ({
      ...this.#entry(
        overlay.doc,
        this.#overlays.settingsFor(overlay),
        match.scenario[overlay.filePath] ?? {},
      ),
      // Fork: the Auto's robot's facts as the simulator ran it, under any set in the Match view.
      own: ownFacts(
        simRobotFacts(
          this.#teamTiming.current?.file,
          laneName(overlay.filePath),
        ),
        match.own[overlay.filePath],
      ),
      still: match.still[overlay.filePath] ?? false,
    }));
    let tips: Tip[] = [];
    try {
      const together = previewTogether(entries, this.matchValues);
      tips = together.tips;
      together.previews.forEach((preview, i) =>
        previews.set(withAuto[i], preview),
      );
    } catch (error) {
      console.error("Could not preview the shown Autos:", error);
    }
    return { previews, tips, entries, shown: withAuto };
  });

  /** The shared facts the Autos shown together are previewed with: the team's, and the HIVE what-ifs. */
  get matchValues() {
    return this.match.shared(this.#timingValues.current);
  }
  /** The team's facts, before any what-if. */
  get baseValues() {
    return this.#timingValues.current;
  }

  /**
   * The Match timeline for the Autos shown together (lib/match/lanes.ts); null with fewer than two.
   */
  /** The Match view's robots, as its what-ifs name them: `matchRobots[i]` is the i-th Auto shown. */
  matchRobots = $derived(
    this.overlayTogether.shown.map((overlay, i) => ({
      file: overlay.filePath,
      name: this.matchLanes?.robots[i]?.name ?? overlay.filePath,
      color: overlay.color,
      auto: overlay.doc.auto!,
    })),
  );
  /**
   * Fork: two Autos in the Match view with its what-ifs on: each robot's sliders take a side panel
   * (ours on the left, the other on the right), in place of the builder and the path inspector.
   */
  matchSides = $derived.by(
    () =>
      !this.#workspace.current &&
      this.#overlays.active &&
      this.matchTimeline &&
      this.matchControls &&
      this.matchLanes !== null &&
      this.overlayTogether.shown.length === 2,
  );

  matchLanes = $derived.by((): MatchLanes | null => {
    const { previews, entries, shown } = this.overlayTogether;
    if (shown.length < 2) return null;
    const list = shown.map((overlay) => previews.get(overlay));
    if (list.some((p) => !p)) return null;
    return matchLanes(
      entries,
      list as PreviewResult[],
      this.matchValues,
      shown.map((overlay) => laneName(overlay.filePath)),
      shown.map((overlay) => overlay.color),
    );
  });

  /**
   * Fork: when the Autos shown together first touch, seconds after PLAY, or null when they never
   * do in the 30 s Auto: each robot's frame (no safety margin) where the field draws it, every
   * tenth of a second. The Match view's result line says it.
   */
  matchContactAt = $derived.by((): number | null => {
    const { previews, shown } = this.overlayTogether;
    if (shown.length < 2) return null;
    const robots = shown.flatMap((overlay) => {
      const preview = previews.get(overlay);
      if (!preview) return [];
      const settings = {
        ...this.#overlays.settingsFor(overlay),
        safetyMargin: 0,
      };
      return [{ overlay, preview, settings }];
    });
    if (robots.length < 2) return null;
    for (let i = 0; i <= 300; i++) {
      const t = i / 10;
      const frames = robots.map(({ overlay, preview, settings }) =>
        robotFootprint(
          previewPose(
            preview,
            Math.min(t, preview.endTime),
            overlay.doc,
            settings,
          ),
          settings,
        ),
      );
      for (let a = 0; a < frames.length; a++)
        for (let b = a + 1; b < frames.length; b++)
          if (polygonsOverlap(frames[a], frames[b])) return t;
    }
    return null;
  });

  /**
   * Fork: the HIVE in what the field shows (the Autos shown together, else the open one alone):
   * every volley that lands and the TIPs, for the field to draw (lib/match/hiveView.ts).
   */
  hive = $derived.by(
    (): { history: HiveHistory; values: TimingValues } | null => {
      if (this.#overlays.active) {
        const { previews, entries, shown } = this.overlayTogether;
        const list = shown.map((overlay) => previews.get(overlay));
        if (!list.length || list.some((p) => !p)) return null;
        const values = this.matchValues;
        const loads = entries.map((e) => robotValues(e, values).volleyLoad);
        return {
          history: hiveHistory(
            volleysOf(list as PreviewResult[], loads),
            values,
          ),
          values,
        };
      }
      const together = this.together;
      if (!together) return null;
      const values = this.match.withTips(this.#timingValues.current);
      return {
        // With the partner's TIPs the Auto was taken to wait for, so its own CELL is drawn up.
        history: hiveHistory(
          [...volleysOf(together.previews), ...together.assumed],
          values,
        ),
        values,
      };
    },
  );

  /**
   * Fork: the human player's NECTAR in what the field shows: one per TIP of the HIVE drawn, and
   * what the robots' CatchNectar and LaunchOneAimed do with it (lib/match/nectar.ts).
   */
  nectar = $derived.by((): NectarTrack[] => {
    const tips = this.hive?.history.tips ?? [];
    if (!tips.length) return [];
    return nectarTracks(tips, this.#fieldRobots);
  });

  /** Fork: the volleys' POLLEN in what the field shows, from the turret to the CELL (lib/match/pollen.ts). */
  pollen = $derived.by((): PieceFlight[] =>
    pollenFlights(this.#fieldRobots, this.hive?.values.volleyLoad ?? 4),
  );

  /** Fork: a partner stand-in's POLLEN left on the tiles, and when a robot takes them (lib/match/staged.ts). */
  staged = $derived.by((): StagedPiece[] => stagedPieces(this.#fieldRobots));

  /** Fork: the robots the field shows, as the NECTAR and the POLLEN need them. */
  #fieldRobots = $derived.by((): StagingRobot[] => {
    const robot = (
      preview: PreviewResult,
      doc: Pick<ProjectDoc, "startPoint" | "lines" | "auto">,
      settings: Settings,
    ): StagingRobot => ({
      preview,
      poseAt: (t) =>
        previewPose(preview, Math.min(t, preview.endTime), doc, settings),
      frame: settings,
      name: doc.auto?.exportName,
      start: doc.startPoint,
      endTime: preview.endTime,
    });
    if (this.#overlays.active) {
      const { previews, shown } = this.overlayTogether;
      return shown.flatMap((overlay) => {
        const preview = previews.get(overlay);
        return preview
          ? [robot(preview, overlay.doc, this.#overlays.settingsFor(overlay))]
          : [];
      });
    }
    const preview = this.preview;
    return preview
      ? [robot(preview, this.#project.doc, this.#getSettings())]
      : [];
  });

  /** Fork: the Match view's answer in one line (lanes.ts matchResult); null outside it. */
  matchResultLine = $derived(
    this.matchLanes ? matchResult(this.matchLanes, this.matchContactAt) : null,
  );

  constructor(
    project: ProjectStore,
    getSettings: () => Settings,
    overlays: Overlays,
    editor: EditorState,
  ) {
    this.#project = project;
    this.#getSettings = getSettings;
    this.#overlays = overlays;
    connectAutoStore(project);
    setNewPathHandler((where) => this.addPath(where, editor));
    editor.addPathHook = (at) => this.addPath("branchEnd", editor, at);

    // Components read the Auto as `$autoSection`.
    $effect.pre(() => autoSection.set(this.auto));

    // A new or opened document starts with a fresh card list view, and its
    // pins as they are in the file.
    $effect.pre(() => {
      void project.loads;
      untrack(() => {
        resetAutoView();
        this.#pinned = null;
        this.#ownSeen = null;
      });
    });

    // This fork is one screen, the Auto: a project without one gets an Auto
    // that drives its paths in Path List order.
    $effect.pre(() => {
      if (project.doc.auto) return;
      untrack(() =>
        project.amend((doc) =>
          doc.auto
            ? doc
            : { ...doc, auto: autoFromPaths(doc.lines.map((line) => line.id)) },
        ),
      );
    });

    // After every edit: the pins hold, then the paths are laid out in the
    // order the Auto drives them (see lib/auto/pins.ts and links.ts).
    $effect.pre(() => {
      const doc = project.doc;
      const settings = getSettings();
      untrack(() => {
        if (!doc.auto) {
          this.#pinned = null;
          return;
        }
        const next = this.#settle(doc, settings);
        if (next !== doc) project.amend(() => next);
      });
    });

    // Fork: an Auto's team spots (lib/team/teamSpots.ts). A locked one is the team's: its copy
    // here follows the list. An unlocked one is being moved here: the list follows the copy, as
    // a change to save.
    $effect.pre(() => {
      const doc = project.doc;
      const spots = this.#teamSpots.current;
      const unlocked = this.#unlocked.current;
      untrack(() => {
        // An unlocked start spot follows the start pose first, so its change is saved too.
        const started = startSpotFollowsStart(doc, unlocked);
        if (started !== doc) {
          project.amend(() => started);
          return;
        }
        // A spot of this Auto's own that a Launch all fires from faces its CELL once made, moved
        // or launched from, as biobuzz requires of every spot an Auto launches from
        // (AutoVolleySpotsTest). Not on a load: #ownSeen is null until the file has been seen.
        const own = aimOwnLaunchSpots(doc, this.#ownSeen);
        if (own !== doc) {
          project.amend(() => own);
          return;
        }
        this.#ownSeen = ownSpotsSeen(doc);
        const auto = doc.auto;
        if (!auto?.teamSpots?.length) return;
        // An Auto launch spot being moved turns to aim at its CELL as it goes (aim.ts), so it is
        // always one biobuzz takes; its heading is not the drawer's to set.
        const aimed = aimMovedLaunchSpots(doc, unlocked);
        if (aimed !== doc) {
          project.amend(() => aimed);
          return;
        }
        const locked: TeamSpots = {};
        for (const name of auto.teamSpots) {
          const copy = auto.points[name];
          if (unlocked.has(name)) {
            if (copy && !samePose(copy, spots[name])) editSpot(name, copy);
          } else if (spots[name]) locked[name] = spots[name];
        }
        const next = applyTeamSpots(doc, locked);
        if (next !== doc) project.amend(() => next);
      });
    });

    // Fork: then each late spot of a simple Auto gets its park path (lib/simple/parkFrom.ts).
    $effect.pre(() => {
      const doc = project.doc;
      const catalog = this.catalog;
      untrack(() => {
        const next = withSpotParks(doc, catalog);
        if (next !== doc) project.amend(() => next);
      });
    });

    // Selecting a path card selects its path, so the field shows that path's
    // control points (and only that path's) and the inspector edits it.
    $effect(() => {
      const { cardId } = parseSelection(this.#selection.current);
      const auto = untrack(() => this.auto);
      if (!auto || !cardId) return;
      const card = findCard(auto.cards, cardId);
      if (card?.kind !== "path") return;
      untrack(() => {
        if (editor.primarySelectedId !== card.lineId)
          editor.select([card.lineId]);
      });
    });
    // And the other way: clicking a path on the field selects the card that drives it.
    $effect(() => {
      const lineId = editor.selectedLineId;
      if (lineId) untrack(() => this.#selectCardDriving(lineId));
    });
  }

  /** The document with its pins holding and its link paths laid out. */
  #settle(doc: ProjectDoc, settings: Settings): ProjectDoc {
    // A locked team spot never follows a dragged end: the end goes back to it.
    const unlocked = this.#unlocked.current;
    const locked = idSet(
      (doc.auto?.teamSpots ?? []).filter((name) => !unlocked.has(name)),
    );
    const result = settleDoc(doc, settings, this.#pinned, locked);
    this.#pinned = result.pinned;
    return result.doc;
  }

  #entry(
    doc: ProjectDoc,
    settings: Settings,
    scenario: FieldEntry["scenario"],
  ): FieldEntry {
    return {
      auto: doc.auto!,
      startPoint: doc.startPoint,
      lines: doc.lines,
      settings,
      scenario,
    };
  }

  /** Where the open project's robot is, `seconds` into the preview. */
  poseAt(seconds: number, settings: Settings): RobotPose | null {
    const preview = this.preview;
    if (!preview) return null;
    return previewPose(preview, seconds, this.#project.doc, settings);
  }

  /** Clicking a path on the field selects the card that drives it. */
  #selectCardDriving(segmentId: string) {
    const auto = this.auto;
    if (!auto) return;
    const top = this.#project.doc.lines.find(
      (line) =>
        line.id === segmentId ||
        atomicSegments([line]).some((s) => s.id === segmentId),
    );
    const { cardId } = parseSelection(this.#selection.current);
    const current = cardId ? findCard(auto.cards, cardId) : null;
    if (current?.kind === "path" && current.lineId === top?.id) return;
    const driver = allCards(auto.cards).find(
      (card) => card.kind === "path" && card.lineId === top?.id,
    );
    if (driver) selectedCardId.set(driver.id);
  }

  /**
   * Auto mode's "add a path": a new path that starts where the robot is at
   * that point of the Auto, and a card that drives it, ending at `at` if
   * given. `branchEnd` (the field's add path) adds at the end of the selected
   * card's branch; `after` (the card list's + Path) right after the selected
   * card. The links put the
   * path's start where the robot is (see lib/auto/links.ts).
   */
  addPath(
    where: "after" | "branchEnd",
    editor: EditorState,
    at?: { x: number; y: number },
  ) {
    const auto = this.auto;
    const catalog = this.catalog;
    if (!auto || !catalog) return;
    const doc = this.#project.doc;
    const selection = parseSelection(this.#selection.current);
    const from = newPathStart(auto, catalog, doc.startPoint, selection, where);
    const round = (value: number) => Math.round(value * 10) / 10;
    const onField = (value: number) =>
      Math.min(FIELD_SIZE - 12, Math.max(12, value));
    const rad = (from.headingDeg * Math.PI) / 180;
    const path = createSegment(
      round(at?.x ?? onField(from.x + 24 * Math.cos(rad))),
      round(at?.y ?? onField(from.y + 24 * Math.sin(rad))),
    );
    path.heading = { type: "constant", degrees: round(from.headingDeg) };

    let cardId = "";
    const addPathAndCard: Command = (current) => {
      const draft = structuredClone(current.auto!);
      cardId = insertPathCard(draft, path.id, selection, where);
      return {
        ...current,
        lines: [...current.lines, path],
        sequence: [...current.sequence, { kind: "path", lineId: path.id }],
        auto: draft,
      };
    };
    this.#project.apply(addPathAndCard);
    selectedCardId.set(cardId);
    editor.select([path.id]);
  }
}

/** A set built once and never changed, so it need not be reactive. */
function idSet(ids: string[]): ReadonlySet<string> {
  // eslint-disable-next-line svelte/prefer-svelte-reactivity -- never mutated
  return new Set(ids);
}

const NONE = idSet([]);
export { previewPose };

const CONTEXT_KEY = Symbol("auto");

export function provideAuto(auto: AutoState) {
  setContext(CONTEXT_KEY, auto);
}

export function useAuto(): AutoState {
  return getContext<AutoState>(CONTEXT_KEY);
}
