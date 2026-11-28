/**
 * Our robot as a toy: the shapes a drive team picks out in the match video, drawn bold, with flat
 * cartoon shading and dark outlines, so it reads at a glance from any of the drill's cameras. The
 * CAD (sim/src/render/mona-shores-robot.ts) stays available behind the drill's "Robot look" choice.
 *
 * What the video shows (Fruitport playoffs M-3 and M-10, 20245): a boxy silver aluminium frame
 * with see-through side panels, the number plates in the alliance's colour on its sides, a taller
 * tower at the back carrying the turret with its red launcher drum on top (and the team's photos,
 * Fruitport 21 Nov 2026), the Limelight on a post at the front, and the indicator light glowing
 * green through the panels. The places and sizes
 * come from the same numbers the CAD gives (sim/public/robots/mona-shores/components.json: the
 * turret's and the FLOWER stick's axes) and from the drill's own (LIGHT_SPOTS); the rest is drawn to look right, not measured.
 *
 * Frame: the drill robot group's own, metres, +X forward, +Y up, -Z to the robot's left, origin on
 * the floor under the robot's centre. A CAD point (x, y, z) (+Y left, +Z up) is (x, z, -y) here.
 * The indicator lights are the drill's own (DrillView), drawn over this model, not part of it.
 */
import * as THREE from "three";

const IN = 0.0254;

/** The colours a person sees on the robot. */
const C = {
  aluminium: 0xc9ced6,
  aluminiumDark: 0x8c939e,
  panel: 0xbfe3ff,
  deck: 0x2a2e35,
  wheel: 0x1c1f24,
  hub: 0xf2c230,
  launcher: 0xe0332b,
  flywheel: 0x6b7078,
  limelight: 0x16181c,
  lens: 0x58e1ff,
  ramp: 0xf36927,
  blueGuide: 0x3154c5,
  whiteGuide: 0xeae9e4,
  outline: 0x101216,
  plateText: "#ffffff",
};

/** The alliance's number-plate colour (the robot rules: plates in the alliance's colour). */
const PLATE: Record<"red" | "blue", number> = { red: 0xd8261c, blue: 0x2457d6 };

/** The turret's axis, from the CAD (components.json "turret": -0.0844, -0.06791 left, 0.33035 up). */
const TURRET_AT = { x: -0.0844, z: 0.06791, top: 0.33 };
/** The FLOWER stick's pivot, from the CAD (components.json "flower stick": 0.15449, 0.13883 left, 0.18462 up). */
const STICK_AT = { x: 0.15449, y: 0.18462, z: -0.13883 };
/** The stick's swing out, degrees (biobuzz FlowerStickSubsystem.swingDegrees()). */
const STICK_OUT_DEG = 162;
// Stowed shaft centre relative to the hinge, in drill coordinates (metres).
// Measured from biobuzz cad/advantagescope/Robot_BIOBUZZ/model_1.glb.
// Recheck these offsets when the team exports a revised FLOWER stick.
const STICK_SHAFT = { x: -0.107, y: 0.215, z: 0.134, span: 0.312 };
const STICK_ARM_SPACING_M = 0.294;

/** A three-step ramp: lit, mid, shade, so every surface reads as flat cartoon colour. */
let ramp: THREE.DataTexture | null = null;
function toonRamp(): THREE.DataTexture {
  if (ramp) return ramp;
  const d = new Uint8Array([
    90, 90, 90, 255, 175, 175, 175, 255, 255, 255, 255, 255,
  ]);
  ramp = new THREE.DataTexture(d, 3, 1, THREE.RGBAFormat);
  ramp.minFilter = ramp.magFilter = THREE.NearestFilter;
  ramp.needsUpdate = true;
  return ramp;
}

function toon(
  color: number,
  extra: Partial<THREE.MeshToonMaterialParameters> = {},
) {
  return new THREE.MeshToonMaterial({
    color,
    gradientMap: toonRamp(),
    ...extra,
  });
}

const outlineMat = new THREE.LineBasicMaterial({ color: C.outline });

/** A mesh with its hard edges drawn dark, the cartoon's ink line. */
function inked(
  geo: THREE.BufferGeometry,
  mat: THREE.Material,
  edgeAngle = 30,
): THREE.Mesh {
  const m = new THREE.Mesh(geo, mat);
  m.add(
    new THREE.LineSegments(new THREE.EdgesGeometry(geo, edgeAngle), outlineMat),
  );
  return m;
}

function box(
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  x: number,
  y: number,
  z: number,
) {
  const m = inked(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

/** A number plate's face: the team number in white on the alliance's colour. */
function plateTexture(team: number, color: number): THREE.CanvasTexture | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 96;
  const g = c.getContext("2d");
  if (!g) return null;
  g.fillStyle = `#${color.toString(16).padStart(6, "0")}`;
  g.fillRect(0, 0, 256, 96);
  g.fillStyle = C.plateText;
  g.font = "900 70px ui-sans-serif, system-ui, sans-serif";
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(String(team), 128, 52);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/** One of our robots as a toy. Add `group` to the robot's group; set the turret and stick each frame (the corner wheels are ./cornerWheels.ts, on both looks). */
export class ToyRobotModel {
  readonly group = new THREE.Group();
  /** Built at once; a promise only so it stands in for the CAD model's. */
  readonly ready = Promise.resolve();
  private turret = new THREE.Group();
  private stick = new THREE.Group();

  /** `frame`: the robot's frame width, metres. `alliance` colours the number plates. */
  constructor(team: number, alliance: "red" | "blue", frame: number) {
    const g = this.group,
      half = frame / 2,
      silver = toon(C.aluminium),
      darkSilver = toon(C.aluminiumDark),
      rail = 1.0 * IN,
      railH = 2.0 * IN;

    // The chassis: a dark deck, side rails and cross members, and four chunky wheels.
    g.add(
      box(
        frame - 2 * rail,
        0.25 * IN,
        frame - 2 * rail,
        toon(C.deck),
        0,
        1.6 * IN,
        0,
      ),
    );
    for (const s of [1, -1]) {
      g.add(
        box(frame, railH, rail, silver, 0, 2.0 * IN, s * (half - rail / 2)),
      );
    }
    // The back ties the rails together. The front is open between the intake guides.
    g.add(box(rail, railH, frame, silver, -half + rail / 2, 2 * IN, 0));
    const wheelGeo = new THREE.CylinderGeometry(
      2.05 * IN,
      2.05 * IN,
      1.5 * IN,
      20,
    );
    const hubGeo = new THREE.CylinderGeometry(
      0.8 * IN,
      0.8 * IN,
      1.55 * IN,
      12,
    );
    for (const [a, b] of [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ]) {
      const w = inked(wheelGeo, toon(C.wheel), 50);
      w.rotation.x = Math.PI / 2;
      w.position.set(a * (half - 3.0 * IN), 2.05 * IN, b * (half - 1.9 * IN));
      w.add(new THREE.Mesh(hubGeo, toon(C.hub)));
      g.add(w);
    }

    // The cage: corner posts and top rails, with see-through panels between, as the video shows it.
    const cageH = 9.5 * IN,
      post = 0.9 * IN;
    for (const [a, b] of [
      [1, 1],
      [1, -1],
      [-1, 1],
      [-1, -1],
    ])
      g.add(
        box(
          post,
          cageH,
          post,
          silver,
          a * (half - post / 2),
          cageH / 2 + 1 * IN,
          b * (half - post / 2),
        ),
      );
    for (const s of [1, -1]) {
      g.add(
        box(
          frame,
          post,
          post,
          silver,
          0,
          cageH + 0.6 * IN,
          s * (half - post / 2),
        ),
      );
      g.add(
        box(post, post, frame, silver, -half + post / 2, cageH + 0.6 * IN, 0),
      );
    }
    const panelMat = toon(C.panel, {
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });
    for (const s of [1, -1]) {
      const p = inked(
        new THREE.BoxGeometry(frame - 2 * post, cageH - 3 * IN, 0.1 * IN),
        panelMat,
      );
      p.position.set(0, cageH / 2 + 2.6 * IN, s * (half - 0.2 * IN));
      g.add(p);
    }

    // The number plates: both sides and the back, in the alliance's colour.
    const tex = plateTexture(team, PLATE[alliance]);
    const plateMat = tex
      ? new THREE.MeshBasicMaterial({ map: tex })
      : toon(PLATE[alliance]);
    const plateGeo = new THREE.PlaneGeometry(8.5 * IN, 3.2 * IN);
    for (const [x, z, ry] of [
      [-0.6 * IN, half + 0.15 * IN, 0],
      [-0.6 * IN, -half - 0.15 * IN, Math.PI],
      [-half - 0.15 * IN, 0, -Math.PI / 2],
    ]) {
      const p = inked(plateGeo, plateMat);
      p.position.set(x, 5.3 * IN, z);
      p.rotation.y = ry;
      g.add(p);
    }

    // The intake: a roller across the mouth (9.7 in, the CAD's) with its two side guides.
    const roller = inked(
      new THREE.CylinderGeometry(0.3 * IN, 0.3 * IN, 9.7 * IN, 16),
      toon(0x3ad17a),
      50,
    );
    roller.rotation.x = Math.PI / 2;
    roller.position.set(half - 0.4 * IN, 1.8 * IN, 0);
    this.rollerMat = roller.material as THREE.MeshToonMaterial;
    // The exposed core carries the drill's lane-full colour between dark intake wheels.
    const tread = toon(C.wheel);
    const intakeWheel = new THREE.CylinderGeometry(
      0.85 * IN,
      0.85 * IN,
      1.25 * IN,
      16,
    );
    for (const offset of [-3.8, -2.3, -0.8, 0.8, 2.3, 3.8]) {
      const wheel = new THREE.Mesh(intakeWheel, tread);
      wheel.position.y = offset * IN;
      roller.add(wheel);
    }
    g.add(roller);
    for (const s of [1, -1])
      g.add(
        box(
          3 * IN,
          2.6 * IN,
          0.35 * IN,
          darkSilver,
          half - 1.2 * IN,
          2.2 * IN,
          s * 4.9 * IN,
        ),
      );

    // In 19429's front photo a white centre finger hangs over the intake wheels
    // from a perforated silver cross member. Keep the opening below it clear.
    const intakeBridge = box(
      0.018,
      0.022,
      frame - 2 * post,
      silver,
      half - 1.1 * IN,
      STICK_AT.y,
      0,
    );
    g.add(intakeBridge);
    const holes = new THREE.InstancedMesh(
      new THREE.CircleGeometry(0.0035, 8),
      darkSilver,
      17,
    );
    const face = new THREE.Matrix4().makeRotationY(Math.PI / 2);
    for (let i = 0; i < holes.count; i++) {
      face.setPosition(0.0091, 0, ((i - 8) * (frame - 3 * post)) / 17);
      holes.setMatrixAt(i, face);
    }
    intakeBridge.add(holes);
    if (team === 19429) {
      intakeBridge.add(
        box(0.025, 0.048, 0.019, toon(C.whiteGuide), 0.012, -0.013, 0),
      );
    }

    // The tower at the back right, up to the turret: the lane and feeder, behind a clear panel.
    const towerTop = TURRET_AT.top - 1.6 * IN;
    g.add(
      box(
        5.2 * IN,
        towerTop - 2 * IN,
        5.2 * IN,
        darkSilver,
        TURRET_AT.x,
        (towerTop + 2 * IN) / 2,
        TURRET_AT.z,
      ),
    );

    // The turret, as the team's photos show it (Fruitport, 21 Nov 2026): a red drum on a silver
    // plate, the launcher's big grey wheel showing under the plate, and a dark exit at the drum's
    // front, along the turret's forward (its zero is the nose), so its aim reads from above.
    this.turret.position.set(TURRET_AT.x, towerTop, TURRET_AT.z);
    this.turret.add(
      inked(
        new THREE.CylinderGeometry(3.6 * IN, 3.6 * IN, 0.5 * IN, 28),
        silver,
        50,
      ),
    );
    const drum = inked(
      new THREE.CylinderGeometry(3.1 * IN, 3.1 * IN, 3.8 * IN, 28),
      toon(C.launcher),
      50,
    );
    drum.position.set(0, 2.15 * IN, 0);
    this.turret.add(drum);
    const fly = inked(
      new THREE.CylinderGeometry(2.0 * IN, 2.0 * IN, 1.4 * IN, 22),
      toon(C.flywheel),
      50,
    );
    fly.rotation.x = Math.PI / 2;
    fly.position.set(1.4 * IN, -1.6 * IN, 0);
    this.turret.add(fly);
    const exit = box(
      1.6 * IN,
      1.2 * IN,
      1.8 * IN,
      toon(C.limelight),
      3.2 * IN,
      3.2 * IN,
      0,
    );
    this.turret.add(exit);
    g.add(this.turret);

    // The Limelight on its post at the front, centred (CAD: X 0.068 to 0.112 m, 0.355 to 0.399 m up),
    // with a bright lens so the robot's front reads from any side.
    g.add(
      box(
        0.8 * IN,
        0.355 - 2 * IN,
        0.8 * IN,
        silver,
        0.075,
        (0.355 + 2 * IN) / 2,
        0,
      ),
    );
    g.add(box(0.044, 0.044, 3.0 * IN, toon(C.limelight), 0.09, 0.377, 0));
    const lens = new THREE.Mesh(
      new THREE.CircleGeometry(0.55 * IN, 20),
      new THREE.MeshBasicMaterial({ color: C.lens }),
    );
    lens.position.set(0.1125, 0.377, 0);
    lens.rotation.y = Math.PI / 2;
    g.add(lens);

    // Both side arms and the transverse shaft travel together about the servo axis.
    this.stick.position.set(STICK_AT.x, STICK_AT.y, STICK_AT.z);
    // Team front photos: biobuzz/cad/stick-shoulder-19429/photos-2026-11-14.
    const guideMat = toon(team === 19429 ? C.blueGuide : C.whiteGuide);
    const { x, y, z, span } = STICK_SHAFT;
    const length = Math.hypot(x, y);
    for (const side of [-1, 1]) {
      const arm = box(
        0.018,
        length,
        0.012,
        silver,
        x / 2,
        y / 2,
        z + (side * STICK_ARM_SPACING_M) / 2,
      );
      arm.rotation.z = Math.atan2(-x, y);
      this.stick.add(arm);
    }
    const shaft = inked(
      new THREE.CylinderGeometry(0.004, 0.004, span, 12),
      silver,
      50,
    );
    shaft.rotation.x = Math.PI / 2;
    shaft.position.set(x, y, z);
    this.stick.add(shaft);
    // Build the pickup end in its deployed orientation. Its parent carries it home.
    const pickup = new THREE.Group();
    pickup.position.copy(shaft.position);
    pickup.rotation.z = (STICK_OUT_DEG * Math.PI) / 180;
    // The Flower Ramp in model_1.glb spans about 200 mm across the shaft.
    pickup.add(box(0.05, 0.007, 0.2, toon(C.ramp), -0.018, 0, 0));
    const bearing = new THREE.CylinderGeometry(0.013, 0.013, 0.012, 12);
    for (const side of [-1, 1]) {
      pickup.add(
        box(0.052, 0.036, 0.004, guideMat, -0.016, 0.017, side * 0.1),
      );
      const endWheel = new THREE.Mesh(bearing, tread);
      endWheel.rotation.x = Math.PI / 2;
      endWheel.position.z = side * 0.138;
      pickup.add(endWheel);
    }
    this.stick.add(pickup);
    g.add(this.stick);

    this.setTurretDeg(0);
    this.setStickOut(false);
  }

  /** The roller's material, which the drill colours green, or orange with the lane full. */
  readonly rollerMat: THREE.MeshToonMaterial;

  /** The turret's angle, degrees counter-clockwise from the nose, as TurretSubsystem.angleDegrees() reports it. */
  setTurretDeg(deg: number) {
    this.turret.rotation.y = (deg * Math.PI) / 180;
  }

  /** The FLOWER stick out (162 degrees, its top shaft on the tile) or stowed (leaning back), or an angle between. */
  setStickOut(out: boolean | number) {
    const deg = typeof out === "number" ? out : out ? STICK_OUT_DEG : 0;
    // Out swings the upright arm forward and down: about the robot's left axis, up toward forward.
    this.stick.rotation.z = (-deg * Math.PI) / 180;
  }
}
