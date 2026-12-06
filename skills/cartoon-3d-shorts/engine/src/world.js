import * as THREE from 'three';
import { materials } from './materials.js';
import { paperTestTexture } from './textures.js';

function box(w, h, d, mat, pos = [0, 0, 0], shadow = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(...pos);
  m.castShadow = m.receiveShadow = shadow;
  return m;
}

// 2.5D Dollhouse Room + Underground Cross-Section
// Floor sits at y=0, hole/secret room goes down into y < 0
export function makeCutawayBedroom({ width = 5.4, depth = 3.2, wallH = 2.6, holeW = 2.1, holeH = 1.95, holeD = 1.7 } = {}) {
  const M = materials();
  const g = new THREE.Group();

  // Back wall (blue upper + yellow side)
  g.add(box(width, wallH, 0.14, M.wallBlue, [0, wallH / 2, -depth / 2]));
  // Left wall (bright yellow)
  g.add(box(0.14, wallH, depth, M.wallYellow, [-width / 2, wallH / 2, 0]));
  // Baseboard trim
  g.add(box(width, 0.12, 0.16, M.wallWhite, [0, 0.06, -depth / 2 + 0.01]));
  g.add(box(0.16, 0.12, depth, M.wallWhite, [-width / 2 + 0.01, 0.06, 0]));

  // Floor slabs around the central hole (hole from -holeW/2..holeW/2, z from -holeD/2..holeD/2)
  const sideW = (width - holeW) / 2;
  const slabH = 0.18;
  g.add(box(sideW, slabH, depth, M.tileFloor, [-holeW / 2 - sideW / 2, -slabH / 2, 0]));
  g.add(box(sideW, slabH, depth, M.tileFloor, [holeW / 2 + sideW / 2, -slabH / 2, 0]));
  const backZ = (depth - holeD) / 2;
  g.add(box(holeW, slabH, backZ, M.tileFloor, [0, -slabH / 2, -holeD / 2 - backZ / 2]));

  // Underground Voronoi dirt cross-section surrounding the pit
  const dirtDepth = 2.9;
  const pitY = -slabH - holeH;
  // Left dirt block
  g.add(box(sideW + 0.4, dirtDepth, depth, M.dirt, [-holeW / 2 - (sideW + 0.4) / 2, -slabH - dirtDepth / 2, 0]));
  // Right dirt block
  g.add(box(sideW + 0.4, dirtDepth, depth, M.dirt, [holeW / 2 + (sideW + 0.4) / 2, -slabH - dirtDepth / 2, 0]));
  // Bottom dirt floor under pit
  const botH = dirtDepth - holeH;
  g.add(box(holeW, botH, depth, M.dirt, [0, pitY - botH / 2, 0]));
  // Back dirt wall of pit
  g.add(box(holeW, holeH, backZ + 0.5, M.dirt, [0, -slabH - holeH / 2, -holeD / 2 - (backZ + 0.5) / 2]));

  // Bed on left side of room
  const bed = makeBed();
  bed.position.set(-1.55, 0, -0.55);
  g.add(bed);

  // Window + frame on back wall
  const win = makeWindow();
  win.position.set(1.4, 1.45, -depth / 2 + 0.08);
  g.add(win);

  // Framed pictures on left yellow wall
  for (let i = 0; i < 3; i++) {
    const pic = box(0.04, 0.42, 0.32, i === 1 ? M.redAccent : M.cyanAccent, [-width / 2 + 0.09, 1.55 + (i % 2) * 0.12, -0.6 + i * 0.55]);
    g.add(pic);
  }

  return { group: g, pitY, holeW, holeH, holeD, slabH };
}

export function makeConcreteRoomBox(w = 2.0, h = 1.6, d = 1.7) {
  const M = materials();
  const g = new THREE.Group();
  const t = 0.1;
  g.add(box(t, h, d, M.concrete, [-w / 2 + t / 2, h / 2, 0]));
  g.add(box(t, h, d, M.concrete, [w / 2 - t / 2, h / 2, 0]));
  g.add(box(w, h, t, M.concrete, [0, h / 2, -d / 2 + t / 2]));
  g.add(box(w, t, d, M.waterproofBlue, [0, t / 2, 0]));
  g.add(box(w, t, d, M.concrete, [0, h - t / 2, 0]));
  return g;
}

export function makeBed() {
  const M = materials();
  const g = new THREE.Group();
  g.add(box(1.3, 0.24, 1.85, M.woodLight, [0, 0.2, 0]));
  g.add(box(1.3, 0.72, 0.1, M.woodLight, [0, 0.45, -0.88]));
  g.add(box(1.22, 0.22, 1.72, M.wallWhite, [0, 0.36, 0.02]));
  g.add(box(1.24, 0.2, 1.18, M.bedBlue, [0, 0.39, 0.28]));
  g.add(box(0.68, 0.12, 0.34, M.wallWhite, [0, 0.5, -0.58]));
  return g;
}

export function makeWindow() {
  const M = materials();
  const g = new THREE.Group();
  g.add(box(1.05, 1.0, 0.06, M.wallWhite, [0, 0, 0]));
  g.add(box(0.9, 0.85, 0.07, M.cyanAccent, [0, 0, 0.01], false));
  g.add(box(0.05, 0.9, 0.08, M.wallWhite, [0, 0, 0.02]));
  g.add(box(0.95, 0.05, 0.08, M.wallWhite, [0, 0, 0.02]));
  return g;
}

export function makeDesk(glow = false) {
  const M = materials();
  const g = new THREE.Group();
  const topMat = glow ? new THREE.MeshStandardMaterial({ color: 0xe6f8ff, emissive: 0x99e6ff, emissiveIntensity: 0.9, roughness: 0.2 }) : M.woodLight;
  g.add(box(0.9, 0.06, 0.55, topMat, [0, 0.62, 0]));
  for (const sx of [-0.38, 0.38]) for (const sz of [-0.22, 0.22]) {
    g.add(box(0.06, 0.6, 0.06, M.woodLight, [sx, 0.3, sz]));
  }
  return g;
}

export function makeTestPaper(title = 'MATH TEST', grade = 'F') {
  const m = new THREE.MeshStandardMaterial({ map: paperTestTexture(title, grade), roughness: 0.7, side: THREE.DoubleSide });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.4), m);
  p.rotation.x = -Math.PI / 2;
  p.castShadow = true;
  return p;
}

export function makeMop() {
  const M = materials();
  const g = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.25, 12), M.wallBlue);
  handle.position.y = 0.62; handle.castShadow = true; g.add(handle);
  g.add(box(0.34, 0.05, 0.14, M.cyanAccent, [0, 0.03, 0]));
  return g;
}

export function makeDog() {
  const M = materials();
  const g = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: 0xa67346, roughness: 0.85 });
  const belly = new THREE.MeshStandardMaterial({ color: 0xe8d8c0, roughness: 0.85 });
  g.add(box(0.22, 0.2, 0.42, fur, [0, 0.24, 0]));
  g.add(box(0.18, 0.18, 0.2, fur, [0, 0.38, 0.22]));
  g.add(box(0.1, 0.08, 0.12, belly, [0, 0.34, 0.34]));
  g.add(box(0.04, 0.04, 0.04, M.mouth, [0, 0.37, 0.4]));
  for (const sx of [-0.07, 0.07]) {
    g.add(box(0.05, 0.1, 0.05, fur, [sx, 0.5, 0.18]));
    for (const sz of [-0.14, 0.14]) g.add(box(0.055, 0.16, 0.055, fur, [sx, 0.08, sz]));
  }
  const tail = box(0.04, 0.16, 0.04, fur, [0, 0.36, -0.22]);
  tail.rotation.x = -0.5;
  g.add(tail);
  return { group: g, tail };
}

export function makeBackyard(xOffset = 3.6) {
  const M = materials();
  const g = new THREE.Group();
  g.position.set(xOffset, 0, 0);
  g.add(box(5.5, 0.18, 4.0, M.grass, [0, -0.09, 0]));
  g.add(box(5.5, 2.6, 4.0, M.dirt, [0, -1.48, 0]));
  // Low-poly trees
  for (const [tx, tz, sc] of [[1.4, -1.2, 1.0], [2.2, 0.4, 0.8]]) {
    const t = new THREE.Group(); t.position.set(tx, 0, tz); t.scale.setScalar(sc);
    t.add(box(0.22, 0.9, 0.22, M.woodDark, [0, 0.45, 0]));
    const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(0.65, 1), M.grass);
    crown.position.y = 1.25; crown.castShadow = true; t.add(crown);
    g.add(t);
  }
  // Doghouse
  const dh = new THREE.Group(); dh.position.set(1.2, 0, 0.8);
  dh.add(box(0.7, 0.55, 0.8, M.hoodieRed, [0, 0.275, 0]));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(0.6, 0.4, 4), M.overallsBlue);
  roof.rotation.y = Math.PI / 4; roof.position.y = 0.72; roof.castShadow = true; dh.add(roof);
  g.add(dh);
  return g;
}
