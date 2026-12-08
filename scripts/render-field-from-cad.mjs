// Renders the BIOBUZZ field pictures (public/fields/biobuzz-dark.webp and -light.webp) from FIRST's
// field CAD, the model the simulator runs on (sim/public/field.glb, via AdvantageScope), seen
// straight down. So the tape, the FLOWERs, the trays and the HIVEs sit exactly where the
// robot's field model has them (biobuzz FlowerFieldPoints: a FLOWER 47.36 in along its wall).
//   (cd sim && npm ci --ignore-scripts) && node scripts/render-field-from-cad.mjs
// The CAD has no floor, so the tiles and their seams are drawn here: six 24 in tiles each way,
// FIELD_SIZE of them the floor and FIELD_IMAGE_OVERHANG past it under the walls, as every field
// picture is laid out. Pedro's frame: +x right, +y up; the sim's CAD frame has x the same and
// z = -(y - 70.75) (sim/src/sim/robots/routines.ts fromPedro), y up out of the floor.
import { createServer } from "node:http";
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const THREE = join(ROOT, "sim/node_modules/three");
const GLB = join(ROOT, "sim/public/field.glb");
const SIZE_PX = 2048;
/** The picture spans six tiles: 144 in. */
const PICTURE_IN = 144;
/** The floor inside the walls (config/defaults.ts FIELD_SIZE). */
const FIELD_IN = 141.5;

const THEMES = {
  // dim: the HIVEs, their frame and the trays are near white in the CAD; on the dark picture they
  // are toned down so the robots and the CELLs (drawn over them by the app) stand out.
  dark: {
    dim: 0.42,
    tile: "#2c2c2c",
    seam: "#000000",
    wall: "#6b7380",
    out: "public/fields/biobuzz-dark.webp",
  },
  light: {
    dim: 1,
    tile: "#f4f4f4",
    seam: "#000000",
    wall: "#9aa3ad",
    out: "public/fields/biobuzz-light.webp",
  },
};

const page = (
  theme,
) => `<!doctype html><html><body style="margin:0;background:#000">
<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
const S = ${SIZE_PX}, IN = 0.0254, W = ${PICTURE_IN} * IN;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(S, S, false);
renderer.setClearColor(0x000000, 0);
const scene = new THREE.Scene();
scene.add(new THREE.AmbientLight(0xffffff, 2.2));
const sun = new THREE.DirectionalLight(0xffffff, 1.2);
sun.position.set(0.4, 5, 0.6);
scene.add(sun);
// Straight down; screen up is the sim's -z (Pedro +y), screen right its +x (Pedro +x).
const camera = new THREE.OrthographicCamera(-W / 2, W / 2, W / 2, -W / 2, 0.01, 20);
camera.position.set(0, 10, 0);
camera.up.set(0, 0, -1);
camera.lookAt(0, 0, 0);
new GLTFLoader().load("/field.glb", (gltf) => {
  // Not the walls: seen from above they are only a rim, and their cross members draw lines
  // across the field. The picture runs under them (FIELD_IMAGE_OVERHANG), as every field picture does.
  gltf.scene.traverse((o) => {
    if (o.name === "perimeter") o.visible = false;
  });
  for (const name of ["hive_red", "hive_blue", "frame", "tray_1", "tray_2"])
    gltf.scene.getObjectByName(name)?.traverse((o) => {
      if (!o.isMesh) return;
      o.material = o.material.clone();
      o.material.color.multiplyScalar(${theme.dim});
    });
  scene.add(gltf.scene);
  renderer.render(scene, camera);
  // The floor under it: tiles and seams, then the CAD on top.
  const out = document.createElement("canvas");
  out.width = out.height = S;
  const ctx = out.getContext("2d");
  ctx.fillStyle = ${JSON.stringify(theme.tile)};
  ctx.fillRect(0, 0, S, S);
  ctx.strokeStyle = ${JSON.stringify(theme.seam)};
  ctx.lineWidth = Math.max(2, S / 600);
  for (let k = 0; k <= 6; k++) {
    const p = (k * S) / 6;
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, S); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(S, p); ctx.stroke();
  }
  // The walls: the band past the floor's edge (the picture's six tiles run under them), in its own
  // colour, so the floor's edge is plain where the whole picture is shown. Pages that crop the
  // picture to the floor never show it.
  const wall = ((${PICTURE_IN} - ${FIELD_IN}) / 2 / ${PICTURE_IN}) * S;
  ctx.fillStyle = ${JSON.stringify(theme.wall)};
  ctx.fillRect(0, 0, S, wall);
  ctx.fillRect(0, S - wall, S, wall);
  ctx.fillRect(0, 0, wall, S);
  ctx.fillRect(S - wall, 0, wall, S);
  ctx.drawImage(renderer.domElement, 0, 0);
  window.done = out.toDataURL("image/webp", 0.86);
});
</script></body></html>`;

let theme = THEMES.dark;
const server = createServer((req, res) => {
  const url = new URL(req.url, "http://x");
  try {
    if (url.pathname === "/") {
      res.writeHead(200, { "content-type": "text/html" });
      return res.end(page(theme));
    }
    if (url.pathname === "/field.glb") return res.end(readFileSync(GLB));
    if (url.pathname.startsWith("/three/")) {
      res.writeHead(200, { "content-type": "text/javascript" });
      return res.end(readFileSync(join(THREE, url.pathname.slice(7))));
    }
  } catch {
    // Falls through to 404.
  }
  res.writeHead(404);
  res.end();
});
await new Promise((ok) => server.listen(0, ok));
const port = server.address().port;
// CHROME_PATH: a Chromium other than Playwright's own (a sandbox that has one installed elsewhere).
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
});
try {
  for (const [name, t] of Object.entries(THEMES)) {
    theme = t;
    const tab = await browser.newPage();
    tab.on("pageerror", (e) => console.error(e.message));
    await tab.goto(`http://localhost:${port}/`);
    const data = await tab.waitForFunction(() => window.done, null, {
      timeout: 120000,
    });
    const url = await data.jsonValue();
    writeFileSync(join(ROOT, t.out), Buffer.from(url.split(",")[1], "base64"));
    console.log(`wrote ${t.out} (${name})`);
    await tab.close();
  }
} finally {
  await browser.close();
  server.close();
}
