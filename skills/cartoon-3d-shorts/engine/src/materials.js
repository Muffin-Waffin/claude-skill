import * as THREE from 'three';
import {
  steelTextures, chainmailTextures, woodTexture, fabricTexture, skinTexture,
  voronoiDirtTexture, plankFloorTexture, tileGridTexture, brickTexture, grassTexture, concreteTexture,
} from './textures.js';

function applyPs1(m) {
  if (m.map) {
    m.map.magFilter = THREE.NearestFilter;
    m.map.minFilter = THREE.NearestFilter;
    m.map.generateMipmaps = false;
    m.map.needsUpdate = true;
  }
  if ('flatShading' in m) m.flatShading = true;
  m.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      if (gl_Position.w > 0.0) { vec2 sn = vec2(180.0, 320.0);
        gl_Position.xy = floor(gl_Position.xy / gl_Position.w * sn + 0.5) / sn * gl_Position.w; }`);
    sh.fragmentShader = sh.fragmentShader.replace('#include <dithering_fragment>', `#include <dithering_fragment>
      { const float BY[16] = float[16](0.,8.,2.,10.,12.,4.,14.,6.,3.,11.,1.,9.,15.,7.,13.,5.);
        ivec2 q = ivec2(mod(gl_FragCoord.xy, 4.0));
        float th = (BY[q.x + q.y * 4] + 0.5) / 16.0 - 0.5;
        gl_FragColor.rgb = clamp(floor(gl_FragColor.rgb * 31.0 + th + 0.5) / 31.0, 0.0, 1.0); }`);
  };
  m.customProgramCacheKey = () => 'ps1';
  m.needsUpdate = true;
  return m;
}

export function enableLowPolyMaterials() {
  const mats = materials();
  for (const k of Object.keys(mats)) {
    if (mats[k] && mats[k].isMaterial) applyPs1(mats[k]);
  }
}

let M = null;
export function materials() {
  if (M) return M;
  const steel = steelTextures(3);
  const steel2 = steelTextures(9);
  const fab = fabricTexture();
  const skinN = skinTexture();
  M = {
    skin: new THREE.MeshPhysicalMaterial({ color: 0xd99b7a, roughness: 0.52, sheen: 0.6, sheenColor: new THREE.Color(0xffc8b0), sheenRoughness: 0.5, bumpMap: skinN, bumpScale: 0.6, clearcoat: 0.08 }),
    lip: new THREE.MeshStandardMaterial({ color: 0xa85e52, roughness: 0.45 }),
    hair: new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: 0.85, bumpMap: fab, bumpScale: 2 }),
    beard: new THREE.MeshStandardMaterial({ color: 0x5c4434, roughness: 0.95, bumpMap: fab, bumpScale: 3 }),
    eyeWhite: new THREE.MeshPhysicalMaterial({ color: 0xf2eee8, roughness: 0.15, clearcoat: 1 }),
    iris: new THREE.MeshPhysicalMaterial({ color: 0x4a3322, roughness: 0.2, clearcoat: 1 }),
    mouth: new THREE.MeshStandardMaterial({ color: 0x2a0d0b, roughness: 0.9 }),
    teeth: new THREE.MeshStandardMaterial({ color: 0xf0ece0, roughness: 0.4 }),
    cloth: new THREE.MeshStandardMaterial({ color: 0x1d1d20, roughness: 0.92, bumpMap: fab, bumpScale: 1.2 }),
    clothGrey: new THREE.MeshStandardMaterial({ color: 0x3e4044, roughness: 0.9, bumpMap: fab, bumpScale: 1.2 }),
    leather: new THREE.MeshStandardMaterial({ color: 0x3a2618, roughness: 0.6 }),
    steel: new THREE.MeshPhysicalMaterial({ color: 0xc4c6ca, map: steel.color, metalness: 1, roughness: 0.42, roughnessMap: steel.rough, clearcoat: 0.25, clearcoatRoughness: 0.4 }),
    steelDark: new THREE.MeshPhysicalMaterial({ color: 0x4a4c50, map: steel2.color, metalness: 1, roughness: 0.28, roughnessMap: steel2.rough }),
    steelBright: new THREE.MeshPhysicalMaterial({ color: 0xd0d2d6, metalness: 1, roughness: 0.22, roughnessMap: steel2.rough }),
    gun: new THREE.MeshPhysicalMaterial({ color: 0xb8bcc2, metalness: 1, roughness: 0.3, roughnessMap: steel.rough, clearcoat: 0.3 }),
    gunDark: new THREE.MeshStandardMaterial({ color: 0x2a2b2e, metalness: 0.4, roughness: 0.5 }),
    copper: new THREE.MeshPhysicalMaterial({ color: 0xd9733f, metalness: 1, roughness: 0.25, emissive: 0x6a1d05, emissiveIntensity: 0.3, clearcoat: 0.6 }),
    wood: new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: 0.75 }),
    woodDark: new THREE.MeshStandardMaterial({ map: woodTexture(21), color: 0x8a6a50, roughness: 0.8 }),
    rivet: new THREE.MeshStandardMaterial({ color: 0x8b5a2b, metalness: 0.8, roughness: 0.35 }),
    feather: new THREE.MeshStandardMaterial({ color: 0xe8e2d0, roughness: 0.8, side: THREE.DoubleSide }),
    string: new THREE.MeshStandardMaterial({ color: 0xe0d8c0, roughness: 0.6 }),
    // ---- Cartoon Cutaway & Architectural Materials ----
    dirt: new THREE.MeshStandardMaterial({ map: voronoiDirtTexture(17), roughness: 0.92 }),
    plankFloor: new THREE.MeshStandardMaterial({ map: plankFloorTexture(23), roughness: 0.62 }),
    tileFloor: new THREE.MeshStandardMaterial({ map: tileGridTexture(4, '#f5ecda', '#b9ab94'), roughness: 0.45 }),
    brick: new THREE.MeshStandardMaterial({ map: brickTexture(), roughness: 0.85 }),
    grass: new THREE.MeshStandardMaterial({ map: grassTexture(31), roughness: 0.88 }),
    concrete: new THREE.MeshStandardMaterial({ map: concreteTexture(55), roughness: 0.85 }),
    wallYellow: new THREE.MeshStandardMaterial({ color: 0xf4c430, roughness: 0.72 }),
    wallBlue: new THREE.MeshStandardMaterial({ color: 0x3b86d1, roughness: 0.72 }),
    wallCream: new THREE.MeshStandardMaterial({ color: 0xf6f0e4, roughness: 0.75 }),
    wallWhite: new THREE.MeshStandardMaterial({ color: 0xf5f7fa, roughness: 0.68 }),
    water: new THREE.MeshPhysicalMaterial({ color: 0x2bb8ff, roughness: 0.12, transmission: 0.45, transparent: true, opacity: 0.82 }),
    waterproofBlue: new THREE.MeshStandardMaterial({ color: 0x2f7cf6, roughness: 0.35 }),
    sand: new THREE.MeshStandardMaterial({ color: 0xe8c474, roughness: 0.95 }),
    hoodieBlue: new THREE.MeshStandardMaterial({ color: 0x2274c4, roughness: 0.85, bumpMap: fab, bumpScale: 1.0 }),
    hoodieRed: new THREE.MeshStandardMaterial({ color: 0x992226, roughness: 0.85, bumpMap: fab, bumpScale: 1.0 }),
    overallsBlue: new THREE.MeshStandardMaterial({ color: 0x254b8c, roughness: 0.82, bumpMap: fab, bumpScale: 1.1 }),
    momTeal: new THREE.MeshStandardMaterial({ color: 0x35b5b0, roughness: 0.75, bumpMap: fab, bumpScale: 0.8 }),
    momSkirt: new THREE.MeshStandardMaterial({ color: 0x1d263b, roughness: 0.8 }),
    bedBlue: new THREE.MeshStandardMaterial({ color: 0x1b52c2, roughness: 0.8 }),
    woodLight: new THREE.MeshStandardMaterial({ color: 0xc98c53, roughness: 0.65 }),
    redAccent: new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.5 }),
    yellowAccent: new THREE.MeshStandardMaterial({ color: 0xffc300, roughness: 0.5 }),
    cyanAccent: new THREE.MeshStandardMaterial({ color: 0x29c7e6, roughness: 0.45 }),
  };
  const cm = chainmailTextures([14, 9]);
  M.chainmail = new THREE.MeshPhysicalMaterial({
    color: 0xb8b8bc, map: cm.color, metalness: 1, metalnessMap: cm.bump, roughness: 0.42,
    bumpMap: cm.bump, bumpScale: 6, clearcoat: 0.3,
  });
  M._cmTex = cm;
  return M;
}
