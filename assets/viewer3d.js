/* Visualizador 3D do PC montado (three.js, modelo procedural: não usa arquivos .glb).
   Adaptado da ideia do srdkeijo/pc-builder (MIT), mas parametrizado pelas peças escolhidas:
   tamanho da placa de vídeo, air cooler ou water cooler com radiador, tamanho do gabinete, etc.

   mountViewer(el, d) recebe o descritor montado pelo app:
   { cpu, gpu|null, mobo:{size}, ram:{ddr,cap}, ssd, psu:{w}, cooler:{tipo:'box'|'air'|'water', rad}, case:{mini,tier}, names:{chave:texto} } */
import * as THREE from "three";
import { OrbitControls } from "./vendor/OrbitControls.js";

const ROSA = 0xff4dd8, ROXO = 0x9b5cf6, AZUL = 0x38bdf8;
const mStd = (o) => new THREE.MeshStandardMaterial(o);
const mFrame = () => mStd({ color: 0x8a8a8a, roughness: 0.35, metalness: 0.85 });
const mTray = () => mStd({ color: 0x4a4a52, roughness: 0.4, metalness: 0.75 });
const mGlass = (op) => new THREE.MeshPhysicalMaterial({ color: 0x8890a0, roughness: 0.05, metalness: 0.05, transparent: true, opacity: op, clearcoat: 0.1, depthWrite: false });
const mFan = (c, e) => mStd({ color: 0x222222, roughness: 0.3, metalness: 0.3, emissive: c, emissiveIntensity: e });
const mPart = (hex, op = 0.9) => mStd({ color: hex, roughness: 0.5, metalness: 0.25, transparent: true, opacity: op });

export const PART_KEYS = ["cpu", "cooler", "ram", "gpu", "mobo", "ssd", "psu", "case"];
const LABELS = { cpu: "Processador", cooler: "Refrigeração", ram: "Memória", gpu: "Placa de vídeo", mobo: "Placa-mãe", ssd: "SSD", psu: "Fonte", case: "Gabinete" };

export function mountViewer(el, d) {
  const mini = !!(d.case && d.case.mini);
  const cw = mini ? 2.3 : 2.5, ch = mini ? 4.2 : 5.2, cd = mini ? 4.0 : 4.8, ft = 0.06;
  const k = ch / 5.2; // escala vertical das posições
  const W = () => el.clientWidth || 600, H = () => el.clientHeight || 400;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0d0b14);
  scene.fog = new THREE.Fog(0x0d0b14, 16, 40);
  const camera = new THREE.PerspectiveCamera(38, W() / H(), 0.1, 100);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(W(), H());
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  el.appendChild(renderer.domElement);
  renderer.domElement.className = "v3c";

  const tgt0 = new THREE.Vector3(0, ch * 0.48, 0), cam0 = new THREE.Vector3(-7.4, ch * 0.7, -9.0);
  camera.position.copy(cam0);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(tgt0);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.rotateSpeed = 0.5;
  controls.minDistance = 3;
  controls.maxDistance = 18;
  controls.maxPolarAngle = Math.PI * 0.62;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.9;
  controls.update();
  controls.addEventListener("start", () => (controls.autoRotate = false));

  // luzes
  scene.add(new THREE.AmbientLight(0x8899bb, 1.8));
  const key = new THREE.DirectionalLight(0xffeedd, 4.5); key.position.set(8, 12, 4); scene.add(key);
  const fill = new THREE.DirectionalLight(0xaaccff, 2); fill.position.set(-8, 5, -6); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 2); rim.position.set(0, 6, 10); scene.add(rim);

  // base giratória
  const base = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.7, 0.08, 48), mStd({ color: 0x15121d, roughness: 0.35, metalness: 0.8 }));
  base.position.y = -0.08; scene.add(base);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.65, 0.015, 12, 80), new THREE.MeshBasicMaterial({ color: ROXO }));
  ring.rotation.x = Math.PI / 2; ring.position.y = -0.03; scene.add(ring);

  const root = new THREE.Group();
  scene.add(root);
  const parts = {}; // chave -> THREE.Group
  const group = (key) => { const g = new THREE.Group(); g.name = key; root.add(g); parts[key] = g; return g; };
  const box = (g, w, h, dd, x, y, z, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, dd), mat); m.position.set(x, y, z); g.add(m); return m; };
  const disc = (g, r, t, x, y, z, rot, mat) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, t, 28), mat); m.position.set(x, y, z); if (rot === "z") m.rotation.z = Math.PI / 2; if (rot === "x") m.rotation.x = Math.PI / 2; g.add(m); return m; };

  /* ---------- gabinete: estrutura, bandeja e vidros ---------- */
  const gc = group("case");
  const beam = (w, h, dd, x, y, z) => box(gc, w, h, dd, x, y, z, mFrame());
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => beam(ft, ch, ft, (sx * cw) / 2, ch / 2, (sz * cd) / 2));
  [0, ch].forEach((y) => { beam(cw, ft, ft, 0, y, -cd / 2); beam(cw, ft, ft, 0, y, cd / 2); beam(ft, ft, cd, -cw / 2, y, 0); beam(ft, ft, cd, cw / 2, y, 0); });
  box(gc, cw - 0.1, 0.03, cd - 0.1, 0, 1.15 * k, 0, mStd({ color: 0x17151e, roughness: 0.7, metalness: 0.4 })); // divisória da fonte
  const tray = new THREE.Mesh(new THREE.PlaneGeometry(cd - 0.1, ch - 0.15), mTray());
  tray.position.set(cw / 2 - 0.01, ch / 2, 0); tray.rotation.y = Math.PI / 2; gc.add(tray);
  const glass = (w, h, x, y, z, ry, op) => { const g = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mGlass(op)); g.position.set(x, y, z); g.rotation.y = ry || 0; gc.add(g); };
  glass(cd - 0.08, ch - 0.12, -cw / 2 + 0.005, ch / 2, 0, Math.PI / 2, 0.16); // lateral de vidro
  const premium = d.case && d.case.tier >= 4;
  if (premium) glass(cw - 0.08, ch - 0.12, 0, ch / 2, -cd / 2 + 0.005, 0, 0.16); // gabinete "aquário": frente em vidro
  else { const fm = new THREE.Mesh(new THREE.PlaneGeometry(cw - 0.08, ch - 0.12), mStd({ color: 0x14121a, roughness: 0.7, metalness: 0.3, transparent: true, opacity: 0.55 })); fm.position.set(0, ch / 2, -cd / 2 + 0.005); gc.add(fm); }

  // ventoinhas do gabinete (frente) e traseira
  const fanCols = [AZUL, ROXO, ROSA], nFans = mini ? 2 : 3;
  for (let j = 0; j < nFans; j++) disc(gc, 0.35, 0.06, 0, ch * 0.42 + j * 0.9 * k, -cd / 2 + 0.04, "x", mFan(fanCols[j], 0.8));
  disc(gc, 0.35, 0.06, 0, ch * 0.86, cd / 2 - 0.04, "x", mFan(AZUL, 0.6));

  /* ---------- placa-mãe ---------- */
  const mg = group("mobo");
  const atx = d.mobo && /ATX/.test(d.mobo.size) && d.mobo.size !== "mATX";
  const mh = atx ? 3.5 : 3.0, md = atx ? 3.1 : 2.7, mx = cw / 2 - 0.13, my = ch * 0.56 - (mini ? 0.1 : 0);
  box(mg, 0.06, mh * k * (mini ? 1.05 : 1), md, mx, my, 0, mPart(0x2f2f36));
  box(mg, 0.1, 0.28, 0.9, cw / 2 - 0.18, my + mh * 0.3 * k, 0.2, mPart(0x505058)); // dissipador VRM
  box(mg, 0.1, 0.5, 0.28, cw / 2 - 0.18, my - mh * 0.05 * k, -md / 2 + 0.25, mPart(0x6a6a72)); // chipset

  /* ---------- processador ---------- */
  const cg = group("cpu");
  const cy = my + mh * 0.22 * k;
  box(cg, 0.09, 0.45, 0.45, cw / 2 - 0.17, cy, 0.18, mPart(0x555560));
  box(cg, 0.03, 0.4, 0.4, cw / 2 - 0.22, cy, 0.18, mPart(0xb8b8c4));

  /* ---------- refrigeração ---------- */
  const rg = group("cooler");
  const co = d.cooler || { tipo: "box" };
  if (co.tipo === "water") {
    const rl = co.rad >= 360 && !mini ? 3.6 : 2.4;
    disc(rg, 0.3, 0.2, cw / 2 - 0.3, cy, 0.18, "z", mPart(0x2a2a32, 1)); // bloco da bomba
    const ringL = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.025, 8, 28), new THREE.MeshBasicMaterial({ color: ROSA }));
    ringL.position.set(cw / 2 - 0.42, cy, 0.18); ringL.rotation.y = Math.PI / 2; rg.add(ringL);
    box(rg, 0.9, 0.16, rl, cw / 2 - 0.7, ch - 0.2, 0, mPart(0x3a3a42, 1)); // radiador no topo
    for (let j = 0; j < Math.round(rl / 1.2); j++) disc(rg, 0.5, 0.06, cw / 2 - 0.7, ch - 0.32, -rl / 2 + 0.6 + j * 1.2, null, mFan(fanCols[j % 3], 0.8));
    const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, ch - 0.2 - cy, 8), mPart(0x111111, 1));
    tube.position.set(cw / 2 - 0.45, (ch - 0.2 + cy) / 2, 0.55); rg.add(tube);
  } else if (co.tipo === "air") {
    box(rg, 0.7, 1.35, 1.1, cw / 2 - 0.52, cy + 0.15, 0.18, mPart(0x6a6a72));
    for (let i = 0; i < 6; i++) box(rg, 0.74, 0.015, 1.12, cw / 2 - 0.52, cy - 0.5 + i * 0.22, 0.18, mPart(0x9a9aa4));
    disc(rg, 0.42, 0.08, cw / 2 - 0.17, cy + 0.15, 0.18, "z", mFan(ROXO, 0.6));
  } else {
    box(rg, 0.3, 0.7, 0.7, cw / 2 - 0.3, cy, 0.18, mPart(0x303038));
    disc(rg, 0.3, 0.08, cw / 2 - 0.2, cy, 0.18, "z", mFan(0x444455, 0.3));
  }

  /* ---------- memória (2 módulos; o brilho muda com DDR4/DDR5) ---------- */
  const mrg = group("ram");
  const ddr5 = d.ram && d.ram.ddr === 5;
  for (let i = 0; i < 2; i++) {
    box(mrg, 0.04, 1.0 * k + 0.1, 0.09, cw / 2 - 0.19, cy + 0.05, 0.78 + i * 0.14, mPart(0x777782));
    box(mrg, 0.03, 0.05, 0.1, cw / 2 - 0.23, cy + 0.5 * k + 0.1, 0.78 + i * 0.14, mFan(ddr5 ? AZUL : 0x888888, ddr5 ? 0.9 : 0.2));
  }

  /* ---------- placa de vídeo (comprimento e ventoinhas seguem o consumo) ---------- */
  if (d.gpu) {
    const gg = group("gpu");
    const tdp = d.gpu.tdp || 180, len = 2.2 + Math.min(1, tdp / 360) * 0.9, th = tdp > 250 ? 0.62 : tdp > 160 ? 0.5 : 0.4;
    const gy = my - mh * 0.14 * k, gz = -md / 2 + len / 2 + 0.2;
    box(gg, 0.08, th, len, cw / 2 - 0.22, gy, gz, mPart(0x585862));
    box(gg, 0.12, th * 0.7, len * 0.78, cw / 2 - 0.3, gy + 0.02, gz + 0.05, mPart(0x34343c));
    box(gg, 0.03, th * 0.95, len * 0.95, cw / 2 - 0.27, gy, gz, mPart(0x2a2a30));
    const nf = tdp > 200 ? 3 : 2;
    for (let i = 0; i < nf; i++) disc(gg, (th * 0.7) / 2 + 0.03, 0.05, cw / 2 - 0.37, gy + 0.02, gz - len * 0.3 + (i * len * 0.65) / (nf - 1 || 1), "z", mFan(i % 2 ? ROXO : ROSA, 0.7));
    box(gg, 0.04, 0.04, len * 0.7, cw / 2 - 0.4, gy + th / 2 + 0.01, gz, mFan(ROSA, 1));
  }

  /* ---------- SSD M.2 e fonte ---------- */
  const sg = group("ssd");
  box(sg, 0.03, 0.07, 0.82, cw / 2 - 0.18, cy - mh * 0.12 * k, 0.55, mPart(0x6a6a74));
  box(sg, 0.02, 0.05, 0.3, cw / 2 - 0.2, cy - mh * 0.12 * k, 0.55, mPart(0x2f6fdb));
  const pg = group("psu");
  const pw = mini ? 1.3 : 1.45;
  box(pg, pw, 0.88 * k + 0.1, 1.5, 0, 0.62, -cd / 2 + 1.05, mPart(0x5a5a62));
  disc(pg, 0.35, 0.05, 0, 0.62 + (0.88 * k + 0.1) / 2, -cd / 2 + 1.05, null, mStd({ color: 0x222222, roughness: 0.5, metalness: 0.4 }));
  const cableCol = d.psu && d.psu.mod ? 0xdddddd : 0x111111;
  box(pg, 0.05, 1.1, 0.05, cw / 2 - 0.3, 1.4, -cd / 2 + 1.3, mPart(cableCol, 0.7));

  /* peças não escolhidas (modo manual) somem da cena */
  (d.skip || []).forEach((k) => { if (k !== "case" && parts[k]) { root.remove(parts[k]); delete parts[k]; } });

  /* ---------- seleção, destaque e rótulos ---------- */
  const mats = new Map();
  root.traverse((o) => { if (o.material && o.material.transparent && o.parent && PART_KEYS.includes(o.parent.name) && o.parent.name !== "case") mats.set(o, { op: o.material.opacity, em: o.material.emissiveIntensity }); });
  let sel = null;
  const labelEl = document.createElement("div");
  labelEl.className = "v3l"; el.appendChild(labelEl);
  const names = d.names || {};
  const partPos = (key) => { const b = new THREE.Box3().setFromObject(parts[key]); const v = new THREE.Vector3(); b.getCenter(v); return v; };
  function setSel(key) {
    sel = key;
    mats.forEach((v, o) => {
      const mine = o.parent.name === key;
      o.material.opacity = key ? (mine ? 1 : 0.18) : v.op;
      if (o.material.emissive) o.material.emissiveIntensity = mine && key ? Math.max(v.em, 0.5) : v.em;
    });
    labelEl.style.display = key ? "block" : "none";
    if (key) { labelEl.innerHTML = "<small>" + LABELS[key] + "</small>" + escapeHtml(names[key] || "—"); goTo(partPos(key), key === "case" ? 9 : 5.2); }
    chips.querySelectorAll("button").forEach((b) => b.classList.toggle("on", b.dataset.k === key));
  }
  let anim = null;
  function goTo(target, dist) {
    controls.autoRotate = false;
    const dir = camera.position.clone().sub(controls.target).normalize();
    anim = { t: 0, t0: controls.target.clone(), t1: target.clone(), p0: camera.position.clone(), p1: target.clone().add(dir.multiplyScalar(dist)) };
  }
  const reset = () => { sel = null; setSel(null); anim = { t: 0, t0: controls.target.clone(), t1: tgt0.clone(), p0: camera.position.clone(), p1: cam0.clone() }; controls.autoRotate = true; };

  const chips = document.createElement("div");
  chips.className = "v3chips";
  chips.innerHTML = PART_KEYS.filter((p) => parts[p]).map((p) => `<button type="button" data-k="${p}">${LABELS[p]}</button>`).join("") + '<button type="button" data-k="" class="rs">Visão geral</button>';
  el.appendChild(chips);
  chips.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; if (!b.dataset.k) reset(); else setSel(b.dataset.k === sel ? null : b.dataset.k); });

  // clique direto nas peças
  const ray = new THREE.Raycaster(), mouse = new THREE.Vector2();
  let down = null;
  const dom = renderer.domElement;
  dom.addEventListener("pointerdown", (e) => (down = [e.clientX, e.clientY]));
  dom.addEventListener("pointerup", (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 5) return;
    const r = dom.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const hits = ray.intersectObjects(PART_KEYS.filter((p) => p !== "case" && parts[p]).flatMap((p) => parts[p].children), false);
    if (hits.length) setSel(hits[0].object.parent.name);
  });
  dom.addEventListener("pointermove", (e) => {
    const r = dom.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    dom.style.cursor = ray.intersectObjects(PART_KEYS.filter((p) => p !== "case" && parts[p]).flatMap((p) => parts[p].children), false).length ? "pointer" : "grab";
  });

  let raf = 0, alive = true;
  const clock = new THREE.Clock();
  const v = new THREE.Vector3();
  (function loop() {
    if (!alive) return;
    raf = requestAnimationFrame(loop);
    const dt = clock.getDelta();
    if (anim) {
      anim.t = Math.min(1, anim.t + dt / 0.7);
      const e = 1 - Math.pow(1 - anim.t, 3);
      controls.target.lerpVectors(anim.t0, anim.t1, e);
      camera.position.lerpVectors(anim.p0, anim.p1, e);
      if (anim.t >= 1) anim = null;
    }
    controls.update();
    if (sel && parts[sel]) { v.copy(partPos(sel)).project(camera); labelEl.style.left = (v.x * 0.5 + 0.5) * W() + "px"; labelEl.style.top = (-v.y * 0.5 + 0.5) * H() + "px"; }
    renderer.render(scene, camera);
  })();
  const ro = new ResizeObserver(() => { camera.aspect = W() / H(); camera.updateProjectionMatrix(); renderer.setSize(W(), H()); });
  ro.observe(el);

  return {
    select: setSel, reset,
    destroy() {
      alive = false; cancelAnimationFrame(raf); ro.disconnect(); controls.dispose();
      scene.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); });
      renderer.dispose(); el.innerHTML = "";
    },
  };
}
function escapeHtml(s) { return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]); }
