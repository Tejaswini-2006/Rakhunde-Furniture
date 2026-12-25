import * as THREE from 'three';

const textureCache = new Map();

function makeCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/** Deterministic pseudo-random helper for repeatable procedural textures */
function seededRandom(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/**
 * Generates a realistic wood-grain CanvasTexture for any wood finish preset.
 * Kept at 256x256 for crisp look with tiny GPU memory footprint on mobile.
 */
export function getWoodTexture(finish) {
  const key = `wood-${finish.id}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = makeCanvas(256, 256);
  const ctx = canvas.getContext('2d');
  const rand = seededRandom(finish.id.split('').reduce((a, c) => a + c.charCodeAt(0), 17));

  ctx.fillStyle = finish.color;
  ctx.fillRect(0, 0, 256, 256);

  // Flowing longitudinal grain lines
  for (let i = 0; i < 64; i++) {
    const xBase = (i / 64) * 256 + (rand() - 0.5) * 4;
    ctx.beginPath();
    ctx.strokeStyle = i % 3 === 0 ? finish.grainDark : finish.grainLight;
    ctx.globalAlpha = 0.16 + rand() * 0.22;
    ctx.lineWidth = 1 + rand() * 2.2;
    const freq = 0.015 + rand() * 0.02;
    const amp = 2 + rand() * 4.5;
    const phase = rand() * Math.PI * 2;
    for (let y = 0; y <= 256; y += 8) {
      const x = xBase + Math.sin(y * freq + phase) * amp;
      if (y === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Subtle growth ring knot
  ctx.globalAlpha = 0.14;
  ctx.strokeStyle = finish.grainDark;
  ctx.lineWidth = 1.5;
  for (let r = 4; r <= 18; r += 4) {
    ctx.beginPath();
    ctx.ellipse(90, 140, r * 0.5, r * 1.4, 0.08, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 1);
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates a subtle brushed-metal normal/roughness style albedo map for aluminium.
 */
export function getBrushedMetalTexture(finish) {
  const key = `alu-${finish.id}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = makeCanvas(256, 256);
  const ctx = canvas.getContext('2d');
  const rand = seededRandom(finish.id.length * 131 + 9);

  ctx.fillStyle = finish.color;
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 2) {
    const shade = rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
    ctx.fillStyle = shade;
    ctx.fillRect(0, y, 256, 1 + (rand() > 0.7 ? 1 : 0));
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates a fine woven velvet texture for sofa & dining chair upholstery.
 */
export function getFabricTexture(finish) {
  const key = `fab-${finish.id}`;
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = makeCanvas(128, 128);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = finish.color;
  ctx.fillRect(0, 0, 128, 128);

  // Diagonal subtle weave + diamond tuft hints
  ctx.strokeStyle = 'rgba(255,255,255,0.07)';
  ctx.lineWidth = 1;
  for (let i = -128; i < 256; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 128, 128);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(i + 128, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  for (let y = 16; y < 128; y += 32) {
    for (let x = 16; x < 128; x += 32) {
      ctx.beginPath();
      ctx.arc(x, y, 2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Warm cream marble-tile flooring texture for the hero room and showroom plinth.
 */
export function getFloorTileTexture() {
  const key = 'floor-marble';
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = makeCanvas(256, 256);
  const ctx = canvas.getContext('2d');
  const rand = seededRandom(42);

  ctx.fillStyle = '#F2E7D3';
  ctx.fillRect(0, 0, 256, 256);

  // Delicate marble veining
  ctx.strokeStyle = '#D5BE9A';
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 16; i++) {
    ctx.lineWidth = 0.8 + rand() * 1.6;
    ctx.beginPath();
    let x = rand() * 256;
    let y = rand() * 256;
    ctx.moveTo(x, y);
    for (let s = 0; s < 6; s++) {
      x += (rand() - 0.3) * 55;
      y += (rand() - 0.5) * 45;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Tile grout lines
  ctx.globalAlpha = 0.55;
  ctx.strokeStyle = '#C9B390';
  ctx.lineWidth = 2;
  ctx.strokeRect(0, 0, 128, 128);
  ctx.strokeRect(128, 0, 128, 128);
  ctx.strokeRect(0, 128, 128, 128);
  ctx.strokeRect(128, 128, 128, 128);

  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Generates an intricate frosted floral/mandala etching map for decorative glass.
 */
export function getEtchedGlassTexture() {
  const key = 'etched-glass-pattern';
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = makeCanvas(512, 768);
  const ctx = canvas.getContext('2d');

  // Transparent subtle blue-white base
  ctx.fillStyle = 'rgba(205, 232, 240, 0.22)';
  ctx.fillRect(0, 0, 512, 768);

  // Ornamental frosted border frame
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 8;
  ctx.strokeRect(26, 26, 460, 716);
  ctx.lineWidth = 3;
  ctx.strokeRect(46, 46, 420, 676);

  // Corner motifs
  const corners = [
    [46, 46],
    [466, 46],
    [46, 722],
    [466, 722],
  ];
  ctx.fillStyle = 'rgba(255,255,255,0.68)';
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 18, 0, Math.PI * 2);
    ctx.fill();
  });

  // Central mandala rosette
  const cx = 256;
  const cy = 384;
  ctx.save();
  ctx.translate(cx, cy);
  for (let p = 0; p < 12; p++) {
    ctx.rotate((Math.PI * 2) / 12);
    ctx.beginPath();
    ctx.ellipse(0, -82, 22, 62, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.95)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(0, 0, 40, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.fill();
  ctx.restore();

  // Flowing vine stems top & bottom
  ctx.strokeStyle = 'rgba(255,255,255,0.82)';
  ctx.lineWidth = 6;
  [-1, 1].forEach((dir) => {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dir * 135);
    ctx.bezierCurveTo(cx - 80, cy + dir * 195, cx + 80, cy + dir * 245, cx, cy + dir * 305);
    ctx.stroke();

    // Small frosted leaves
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    [-1, 1].forEach((side) => {
      ctx.beginPath();
      ctx.ellipse(cx + side * 42, cy + dir * 195, 28, 12, dir * side * -0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(cx - side * 36, cy + dir * 255, 24, 10, dir * side * 0.45, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}

/**
 * Simple horizontal frosted privacy band texture for aluminium glass doors.
 */
export function getFrostedBandTexture() {
  const key = 'frosted-band';
  if (textureCache.has(key)) return textureCache.get(key);

  const canvas = makeCanvas(256, 512);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = 'rgba(205, 232, 242, 0.25)';
  ctx.fillRect(0, 0, 256, 512);

  // Decorative triple horizontal frosted bands
  ctx.fillStyle = 'rgba(255, 255, 255, 0.78)';
  ctx.fillRect(0, 196, 256, 12);
  ctx.fillRect(0, 222, 256, 68);
  ctx.fillRect(0, 304, 256, 12);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  textureCache.set(key, tex);
  return tex;
}
