import * as THREE from 'three';
import { SkillGroup } from '../content/about';

const CACHE = new Map<string, THREE.CanvasTexture>();

export function clearTypographyTextures(): void {
  const prefixes = [
    'chalkboard',
    'placard-',
    'spine-',
    'binder-',
    'rack-plate-',
    'frame-',
    'resume-clipboard',
    'window-ext-',
    'research-board',
    'archive-',
    'jersey-',
    'poster-',
    'vinyl-',
    'laptop-',
    'desktop-kbd',
    'research-artifact-',
    'resume-fallback',
  ];
  for (const [k, tex] of CACHE.entries()) {
    if (prefixes.some((p) => k.startsWith(p))) {
      tex.dispose();
      CACHE.delete(k);
    }
  }
}

function makeSeededRand(initial: number): () => number {
  let seed = initial % 2147483647;
  if (seed <= 0) seed += 2147483646;
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function applyPaperGrainAndWear(ctx: CanvasRenderingContext2D, w: number, h: number, seed: number, strength = 1): void {
  const rand = makeSeededRand(seed);
  const speckCount = Math.floor((w * h) / 140);
  for (let i = 0; i < speckCount; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const light = rand() > 0.5;
    ctx.fillStyle = light
      ? `rgba(255, 250, 240, ${(0.03 * strength).toFixed(3)})`
      : `rgba(24, 21, 17, ${(0.045 * strength).toFixed(3)})`;
    const sz = rand() > 0.85 ? 2.4 : 1.3;
    ctx.fillRect(x, y, sz, sz);
  }
  const grad = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.34, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
  grad.addColorStop(0, 'rgba(0,0,0,0)');
  grad.addColorStop(1, `rgba(28, 22, 16, ${(0.12 * strength).toFixed(3)})`);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(22, 19, 15, 0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, w - 4, h - 4);
}

function finalizeTex(key: string, canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1, aniso = 8): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = aniso;
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  CACHE.set(key, tex);
  return tex;
}

export function makeWalnutFloorTexture(): THREE.CanvasTexture {
  const key = 'walnut-floor';
  if (CACHE.has(key)) return CACHE.get(key)!;

  const w = 1024;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  const plankH = 42;
  let seed = 1337;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let row = 0; row * plankH < h; row++) {
    const y = row * plankH;
    let cursor = -Math.floor(rand() * 480);
    while (cursor < w) {
      const segW = 420 + Math.floor(rand() * 380);
      const lum = Math.floor((rand() - 0.5) * 16);
      const r = Math.min(255, Math.max(0, 92 + lum));
      const g = Math.min(255, Math.max(0, 65 + Math.floor(lum * 0.72)));
      const b = Math.min(255, Math.max(0, 48 + Math.floor(lum * 0.52)));
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(cursor, y, segW, plankH);

      for (let s = 0; s < 10; s++) {
        const sy = y + 3 + rand() * (plankH - 6);
        ctx.strokeStyle = rand() > 0.48 ? 'rgba(28, 17, 10, 0.14)' : 'rgba(148, 108, 76, 0.08)';
        ctx.lineWidth = 0.9 + rand() * 1.1;
        ctx.beginPath();
        for (let px = 0; px <= segW; px += 40) {
          const wy = sy + Math.sin((px + s * 45) * 0.018) * 1.8;
          if (px === 0) ctx.moveTo(cursor + px, wy);
          else ctx.lineTo(cursor + px, wy);
        }
        ctx.stroke();
      }

      if (cursor > 0) {
        ctx.fillStyle = 'rgba(24, 14, 8, 0.42)';
        ctx.fillRect(cursor, y, 1.5, plankH);
      }
      cursor += segW;
    }
    ctx.fillStyle = 'rgba(20, 12, 7, 0.52)';
    ctx.fillRect(0, y, w, 1.2);
  }

  return finalizeTex(key, c, 2, 2);
}

export function makeWoodTexture(baseHex = '#5f4332'): THREE.CanvasTexture {
  const key = `wood-${baseHex}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 5) {
    ctx.strokeStyle = y % 15 === 0 ? 'rgba(20, 12, 8, 0.18)' : 'rgba(255, 240, 220, 0.04)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (let x = 0; x <= 512; x += 32) {
      const yy = y + Math.sin((x + y) * 0.02) * 1.8;
      if (x === 0) ctx.moveTo(x, yy);
      else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  return finalizeTex(key, c);
}

export function makeWallPlasterTexture(): THREE.CanvasTexture {
  const key = 'wall-plaster';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 1024;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#cfc4ae';
  ctx.fillRect(0, 0, 1024, 1024);

  let s = 42;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
  for (let i = 0; i < 14000; i++) {
    const x = rand() * 1024;
    const y = rand() * 1024;
    const sz = 1 + rand() * 2.5;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.028)' : 'rgba(42,32,22,0.026)';
    ctx.fillRect(x, y, sz, sz);
  }
  return finalizeTex(key, c, 2, 1);
}

export function makeBrushedSteelTexture(): THREE.CanvasTexture {
  const key = 'brushed-steel';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#9aa0a6';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 2) {
    ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
    ctx.fillRect(0, y, 512, 1);
  }
  return finalizeTex(key, c);
}

// Chalkboard with Dhruv's applied mathematics (Factor Analysis, Probability, Projective Geometry & Combinatorics)
export function makeChalkboardTexture(): THREE.CanvasTexture {
  const key = 'chalkboard-v6';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 1536;
  c.height = 768;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#17211b';
  ctx.fillRect(0, 0, 1536, 768);

  let s = 91;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };

  // Horizontal brushed-eraser smudges masked inside slate columns
  const wipeRegions = [
    { x0: 46, y0: 278, w: 380, h: 112 },
    { x0: 554, y0: 332, w: 390, h: 118 },
    { x0: 1068, y0: 395, w: 380, h: 92 },
  ];
  for (const reg of wipeRegions) {
    for (let k = 0; k < 280; k++) {
      const sy = reg.y0 + rand() * reg.h;
      const sx = reg.x0 + rand() * (reg.w * 0.65);
      const sw = 24 + rand() * 110;
      ctx.fillStyle = `rgba(237, 232, 221, ${(0.01 + rand() * 0.022).toFixed(3)})`;
      ctx.fillRect(sx, sy, sw, 1.8);
    }
  }

  for (let i = 0; i < 4800; i++) {
    const x = rand() * 1536;
    const y = Math.pow(rand(), 0.72) * 768;
    ctx.fillStyle = `rgba(237, 232, 221, ${(0.015 + rand() * 0.045).toFixed(3)})`;
    ctx.fillRect(x, y, 1.6, 1.6);
  }

  ctx.strokeStyle = 'rgba(237, 232, 221, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(510, 44);
  ctx.lineTo(510, 696);
  ctx.moveTo(1024, 44);
  ctx.lineTo(1024, 696);
  ctx.stroke();

  const handFont = (px: number) => `${px}px "Segoe Print", "Bradley Hand", "Chalkduster", Georgia, serif`;

  const drawChalkLine = (text: string, x: number, y: number, opacity: number, px: number, angleDeg = -0.5) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((angleDeg * Math.PI) / 180);
    ctx.fillStyle = 'rgba(237, 232, 221, 0.2)';
    ctx.font = handFont(px);
    ctx.fillText(text, -1.2, 0.9);
    ctx.fillText(text, 0.8, -0.7);
    ctx.fillStyle = `rgba(237, 232, 221, ${opacity})`;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  };

  const drawHeader = (x: number, title: string, width = 396) => {
    drawChalkLine(title, x, 92, 0.9, 31, -0.55);
    ctx.strokeStyle = 'rgba(237, 232, 221, 0.36)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x - 2, 108);
    ctx.quadraticCurveTo(x + width * 0.5, 105, x + width, 109);
    ctx.stroke();
  };

  // Helper to draw base + optional superscript / subscript crisply without font glyph missing boxes
  const drawSub = (base: string, sub: string, x: number, y: number, basePx: number, opacity = 0.86) => {
    ctx.font = handFont(basePx);
    const bw = ctx.measureText(base).width;
    drawChalkLine(base, x, y, opacity, basePx, -0.4);
    drawChalkLine(sub, x + bw + 1, y + Math.round(basePx * 0.24), opacity * 0.92, Math.round(basePx * 0.62), -0.4);
  };

  // ---- COLUMN 1: Factor analysis (WISCURDS / Statistics) ----
  drawHeader(44, 'Factor analysis');
  drawChalkLine('X = ΛF + ε', 48, 174, 0.9, 25, -0.45);
  // Σ ≈ ΛΛᵀ + Ψ drawn with crisp chalk superscript T
  drawChalkLine('Σ ≈ ΛΛ', 44, 240, 0.9, 25, -0.45);
  ctx.font = handFont(25);
  const sigPrefixW = ctx.measureText('Σ ≈ ΛΛ').width;
  drawChalkLine('T', 44 + sigPrefixW + 2, 226, 0.88, 16, -0.45);
  drawChalkLine('+ Ψ', 44 + sigPrefixW + 17, 240, 0.9, 25, -0.45);
  drawChalkLine('PRCA-24 · EFA from scratch', 48, 298, 0.68, 18, -0.3);

  // Small F1 / F2 loadings axes sketch (no fake loadings numbers)
  const ox = 128;
  const oy = 618;
  ctx.strokeStyle = 'rgba(237, 232, 221, 0.56)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(ox, oy);
  ctx.lineTo(ox + 260, oy);
  ctx.moveTo(ox, oy);
  ctx.lineTo(ox, oy - 210);
  // arrowheads
  ctx.moveTo(ox + 250, oy - 6);
  ctx.lineTo(ox + 260, oy);
  ctx.lineTo(ox + 250, oy + 6);
  ctx.moveTo(ox - 6, oy - 200);
  ctx.lineTo(ox, oy - 210);
  ctx.lineTo(ox + 6, oy - 200);
  ctx.stroke();
  drawSub('F', '1', ox + 268, oy + 7, 19, 0.82);
  drawSub('F', '2', ox - 28, oy - 214, 19, 0.82);

  const pts: [number, number][] = [
    [ox + 58, oy - 48],
    [ox + 78, oy - 66],
    [ox + 98, oy - 54],
    [ox + 184, oy - 134],
    [ox + 206, oy - 154],
    [ox + 196, oy - 170],
    [ox + 224, oy - 144],
    [ox + 132, oy - 108],
  ];
  ctx.fillStyle = 'rgba(237, 232, 221, 0.88)';
  pts.forEach(([px, py]) => {
    ctx.beginPath();
    ctx.arc(px, py, 4.6, 0, Math.PI * 2);
    ctx.fill();
  });

  // ---- COLUMN 2: Probability (IDiA + coursework) ----
  drawHeader(546, 'Probability');
  drawChalkLine('P(A|B) = P(B|A)P(A) / P(B)', 542, 174, 0.9, 21, -0.45);
  drawChalkLine('Dice = 2TP / (2TP + FP + FN)', 546, 240, 0.9, 21, -0.45);
  drawChalkLine('stroke segmentation · locked holdout', 548, 298, 0.68, 17.5, -0.3);

  // Bell curve sketch over unlabeled axes, labeled N(0,1) only
  const bx = 768;
  const by = 618;
  ctx.strokeStyle = 'rgba(237, 232, 221, 0.5)';
  ctx.lineWidth = 2.1;
  ctx.beginPath();
  ctx.moveTo(574, by);
  ctx.lineTo(962, by);
  ctx.moveTo(bx, by + 6);
  ctx.lineTo(bx, by - 196);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(237, 232, 221, 0.86)';
  ctx.lineWidth = 2.8;
  ctx.beginPath();
  for (let gx = -175; gx <= 175; gx += 4) {
    const z = gx / 58;
    const py = by - 168 * Math.exp(-0.5 * z * z);
    if (gx === -175) ctx.moveTo(bx + gx, py);
    else ctx.lineTo(bx + gx, py);
  }
  ctx.stroke();
  drawChalkLine('N(0,1)', bx + 68, by - 156, 0.82, 20, -0.4);

  // ---- COLUMN 3: Projective geometry & Combinatorics ----
  drawHeader(1058, 'Projective geometry');
  drawChalkLine("p′ ≃ H p", 1064, 170, 0.9, 25, -0.4);

  // Hand-drawn 3x3 matrix H = [h11..h33]
  drawChalkLine('H =', 1066, 266, 0.88, 23, -0.35);
  const mx = 1138;
  const myTop = 200;
  const myBot = 336;
  ctx.strokeStyle = 'rgba(237, 232, 221, 0.68)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  // Left bracket
  ctx.moveTo(mx + 14, myTop);
  ctx.lineTo(mx, myTop);
  ctx.lineTo(mx, myBot);
  ctx.lineTo(mx + 14, myBot);
  // Right bracket
  ctx.moveTo(mx + 258, myTop);
  ctx.lineTo(mx + 272, myTop);
  ctx.lineTo(mx + 272, myBot);
  ctx.lineTo(mx + 258, myBot);
  ctx.stroke();

  const rowLabels = [
    ['11', '12', '13'],
    ['21', '22', '23'],
    ['31', '32', '33'],
  ];
  rowLabels.forEach((row, rIdx) => {
    row.forEach((sub, cIdx) => {
      drawSub('h', sub, mx + 26 + cIdx * 82, 232 + rIdx * 42, 21, 0.88);
    });
  });

  drawChalkLine('field homography · pre-snap', 1066, 386, 0.68, 18, -0.3);

  // Combinatorics sub-block below
  drawChalkLine('C(n,k) = n! / (k!(n−k)!)', 1062, 502, 0.88, 22, -0.45);
  drawChalkLine('STAT 475', 1068, 560, 0.68, 18, -0.3);

  // Small footer chalk line
  drawChalkLine('CS · Statistics · Mathematics', 52, 738, 0.56, 17, -0.2);

  // Subtle chalk dust grain softening vector crispness
  ctx.fillStyle = 'rgba(32, 40, 36, 0.28)';
  for (let d = 0; d < 1600; d++) {
    ctx.fillRect(rand() * 1536, rand() * 720, 1.5, 1.5);
  }

  return finalizeTex(key, c);
}

export function makeStatsPlotTexture(kind: 'drafting' | 'plotter' = 'drafting'): THREE.CanvasTexture {
  const key = `stats-plot-${kind}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(43, 43, 43, 0.08)';
  ctx.lineWidth = 1;
  for (let p = 32; p < 490; p += 24) {
    ctx.beginPath();
    ctx.moveTo(p, 48);
    ctx.lineTo(p, 480);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(32, p);
    ctx.lineTo(480, p);
    ctx.stroke();
  }

  ctx.fillStyle = '#181816';
  ctx.font = '500 13px "Chivo Mono", monospace';
  if (kind === 'plotter') {
    ctx.fillText('RESIDUALS VS FITTED · PRCA-24', 36, 36);
    ctx.strokeStyle = '#2b2b2b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(40, 56, 432, 410);
    ctx.beginPath();
    ctx.moveTo(40, 261);
    ctx.lineTo(472, 261);
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);
    for (let i = 0; i < 65; i++) {
      const fx = 58 + (i / 65) * 395;
      const spread = 20 + (i / 65) * 110;
      const y = 261 + Math.sin(i * 2.3) * spread * 0.7 + Math.cos(i * 5.1) * spread * 0.3;
      ctx.fillStyle = i % 5 === 0 ? '#a8782d' : '#2b2b2b';
      ctx.beginPath();
      ctx.arc(fx, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillText('N(0,1) DENSITY & REGRESSION · WISCURDS', 36, 36);
    ctx.strokeStyle = '#2b2b2b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(36, 54, 440, 185);
    ctx.beginPath();
    for (let px = 0; px <= 400; px += 4) {
      const z = (px / 400) * 6 - 3;
      const yv = Math.exp(-0.5 * z * z);
      const sx = 56 + px;
      const sy = 220 - yv * 140;
      if (px === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.strokeStyle = '#a8782d';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    ctx.strokeStyle = '#2b2b2b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(36, 265, 440, 210);
    ctx.beginPath();
    ctx.moveTo(54, 448);
    ctx.lineTo(458, 294);
    ctx.strokeStyle = '#a8782d';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = '#2b2b2b';
    for (let i = 0; i < 42; i++) {
      const px = 60 + ((i * 39) % 390);
      const baseLine = 448 - ((px - 54) / 404) * 154;
      const py = baseLine + Math.sin(i * 3.7) * 24;
      ctx.beginPath();
      ctx.arc(px, py, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  return finalizeTex(key, c);
}

export function makePlacardTexture(title: string, metric: string, inDev = false): THREE.CanvasTexture {
  const key = `placard-v2-${title}-${metric}-${inDev}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 420;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(0, 0, 768, 420);
  ctx.strokeStyle = 'rgba(24, 24, 22, 0.36)';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, 740, 392);

  ctx.fillStyle = '#141412';
  ctx.font = '500 58px "Chivo Mono", monospace';
  ctx.fillText(title.toUpperCase().slice(0, 16), 36, 112);

  ctx.fillStyle = '#a8782d';
  ctx.fillRect(36, 138, 696, 4);

  ctx.fillStyle = '#262624';
  ctx.font = '500 38px "Chivo Mono", monospace';
  const words = metric.split(' ');
  let line1 = '';
  let line2 = '';
  for (const w of words) {
    if ((line1 + ' ' + w).trim().length <= 24) line1 = (line1 + ' ' + w).trim();
    else line2 = (line2 + ' ' + w).trim();
  }
  ctx.fillText(line1.toUpperCase(), 36, 212);
  if (line2) ctx.fillText(line2.toUpperCase(), 36, 266);

  if (inDev) {
    ctx.fillStyle = '#a8782d';
  ctx.font = '500 30px "Chivo Mono", monospace';
  ctx.fillText('IN DEVELOPMENT', 36, 362);
  }
  return finalizeTex(key, c);
}

// Crisp aspect-matched vertical book spine texture (128x512, large cream Chivo Mono legible at zoom)
export function makeSpineLabelTexture(indexNum: number, title: string, bgColor: string): THREE.CanvasTexture {
  const key = `spine-v5-${indexNum}-${title}-${bgColor}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 128, 512);

  ctx.fillStyle = 'rgba(232, 226, 212, 0.28)';
  ctx.fillRect(10, 26, 108, 4);
  ctx.fillRect(10, 482, 108, 4);

  ctx.fillStyle = '#e8e2d4';
  ctx.font = '700 32px "Chivo Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(indexNum).padStart(2, '0'), 64, 58);

  ctx.save();
  ctx.translate(64, 282);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#e8e2d4';
  ctx.font = '700 54px "Chivo Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.toUpperCase().slice(0, 14), 0, 0);
  ctx.restore();

  return finalizeTex(key, c, 1, 1, 16);
}

// Crisp Experience binder spine (192x560, large Chivo Mono org + readable role title)
export function makeNotebookSpineTexture(indexNum: number, orgShort: string, roleTitle: string, bgColor: string): THREE.CanvasTexture {
  const key = `binder-v4-${indexNum}-${orgShort}-${bgColor}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 192;
  c.height = 560;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 192, 560);

  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(14, 30, 164, 500);
  ctx.strokeStyle = '#26231e';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 34, 156, 492);

  ctx.save();
  ctx.translate(96, 280);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#11100e';
  ctx.font = '700 48px "Chivo Mono", monospace';
  ctx.fillText(`${String(indexNum).padStart(2, '0')} ${orgShort.toUpperCase().slice(0, 14)}`, 0, -22);
  ctx.fillStyle = '#2b2823';
  ctx.font = '700 24px "Chivo Mono", monospace';
  ctx.fillText(roleTitle.toUpperCase().slice(0, 26), 0, 24);
  ctx.restore();

  return finalizeTex(key, c, 1, 1, 16);
}

// Work-only Role Timeline & Concurrency Plaque mounted near Experience wall (no personal memorabilia)
export function makeExperienceWorkLogTexture(): THREE.CanvasTexture {
  const key = 'experience-work-log-v1';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 640;
  const h = 440;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f0eadb';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#26231e';
  ctx.lineWidth = 6;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  ctx.fillStyle = '#141412';
  ctx.font = '700 24px "Chivo Mono", monospace';
  ctx.fillText('EXPERIENCE SCHEDULE · 2023–PRESENT', 34, 58);
  ctx.fillStyle = '#5a544a';
  ctx.font = '500 17px "Chivo Mono", monospace';
  ctx.fillText('Concurrent academic-year labs & May–Aug internships', 34, 88);

  ctx.strokeStyle = '#b3883b';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(34, 108);
  ctx.lineTo(w - 34, 108);
  ctx.stroke();

  const rows = [
    ['01 AEPO LAB', 'ML Researcher', 'Sep 2026 – Present'],
    ['02 IDiA LAB', 'ML Researcher', 'Sep 2026 – Present'],
    ['03 WISCURDS', 'Chief Data Mgr', 'Nov 2025 – Present'],
    ['04 FARM 2 FACTS', 'Research SWE', 'Jun – Oct 2026'],
    ['05 HERMES', 'SWE Intern', 'May – Aug 2026'],
    ['06 HERMES', 'Shadow Dev', 'May 2023 – Aug 2025'],
  ];
  rows.forEach(([org, role, dt], idx) => {
    const ry = 148 + idx * 46;
    ctx.fillStyle = '#141412';
    ctx.font = '700 19px "Chivo Mono", monospace';
    ctx.fillText(org, 34, ry);
    ctx.fillStyle = '#38342e';
    ctx.font = '500 17px "Chivo Mono", monospace';
    ctx.fillText(role, 224, ry);
    ctx.fillStyle = idx < 3 ? '#1f4434' : '#5a544a';
    ctx.fillText(dt, 412, ry);
  });

  applyPaperGrainAndWear(ctx, w, h, 601, 0.9);
  return finalizeTex(key, c, 1, 1, 16);
}

// Server Rack Category Plate listing ALL tools in group (no "+5 MORE IN PANEL" omission)
export function makeRackPlateTexture(group: SkillGroup, isActive: boolean): THREE.CanvasTexture {
  const key = `rack-plate-v3-${group.id}-${isActive ? 'act' : 'idle'}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 240;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = isActive ? '#221e17' : '#21201d';
  ctx.fillRect(0, 0, 768, 240);
  ctx.strokeStyle = isActive ? '#d8d2c4' : '#3a362e';
  ctx.lineWidth = isActive ? 5 : 3;
  ctx.strokeRect(8, 8, 752, 224);

  // Cream/neutral category header pill
  ctx.fillStyle = isActive ? '#d8d2c4' : '#f2ecdc';
  ctx.fillRect(28, 20, 396, 44);
  ctx.fillStyle = '#141412';
  ctx.font = '700 24px "Chivo Mono", monospace';
  ctx.fillText(group.rackLabel, 42, 50);

  // B6: Clean 2-column grid matching panel (no middle-dot separator orphans)
  ctx.fillStyle = '#ddd6c8';
  ctx.font = '500 18px "Chivo Mono", monospace';
  const colW = 285;
  group.items.slice(0, 10).forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    ctx.fillText(item, 28 + col * colW, 98 + row * 28);
  });

  // Subtle vent slits right edge
  ctx.fillStyle = '#121110';
  for (let v = 0; v < 4; v++) {
    ctx.fillRect(622 + v * 28, 28, 12, 184);
  }

  return finalizeTex(key, c, 1, 1, 16);
}

// Section 1 + 4: Wall frames in Instrument Serif + Chivo Mono (high legibility across distances)
export function makeFrameTexture(title: string, lines: string[], accent = '#d8a24a'): THREE.CanvasTexture {
  const key = `frame-v4-${title}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 960;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(0, 0, 768, 960);
  ctx.strokeStyle = '#2d2822';
  ctx.lineWidth = 12;
  ctx.strokeRect(26, 26, 716, 908);
  ctx.fillStyle = accent;
  ctx.fillRect(48, 72, 150, 7);

  ctx.fillStyle = '#11100e';
  ctx.font = '400 68px "Instrument Serif", Georgia, serif';
  ctx.fillText(title, 48, 150);

  ctx.fillStyle = '#151412';
  const fontSize = lines.length >= 7 ? 32 : 36;
  const stepY = lines.length >= 7 ? 94 : 104;
  ctx.font = `700 ${fontSize}px "Chivo Mono", monospace`;
  lines.forEach((ln, i) => ctx.fillText(ln, 48, 248 + i * stepY));
  return finalizeTex(key, c);
}

// Crisp daylight campus skyline & rectilinear roofs (replaces flat washed grey-beige)
export function makeWindowExteriorTexture(isDay: boolean): THREE.CanvasTexture {
  const key = `window-ext-v5-${isDay ? 'day' : 'night'}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (isDay) {
    grad.addColorStop(0, '#7896b2');
    grad.addColorStop(0.55, '#a8c0d4');
    grad.addColorStop(1, '#d3dfe8');
  } else {
    grad.addColorStop(0, '#100f0d');
    grad.addColorStop(0.65, '#1d1b18');
    grad.addColorStop(1, '#282521');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  if (!isDay) {
    const mg = ctx.createRadialGradient(355, 118, 10, 355, 118, 56);
    mg.addColorStop(0, 'rgba(232, 224, 206, 0.65)');
    mg.addColorStop(0.45, 'rgba(232, 224, 206, 0.14)');
    mg.addColorStop(1, 'rgba(232, 224, 206, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(355, 118, 56, 0, Math.PI * 2);
    ctx.fill();
  }

  // Far ridge / campus hall silhouette
  ctx.fillStyle = isDay ? '#566270' : '#181613';
  ctx.fillRect(0, 382, 512, 130);

  // Foreground campus gables & brick hall towers
  ctx.fillStyle = isDay ? '#3c434d' : '#12100e';
  ctx.beginPath();
  ctx.moveTo(0, 422);
  ctx.lineTo(28, 356);
  ctx.lineTo(96, 356);
  ctx.lineTo(124, 386);
  ctx.lineTo(212, 386);
  ctx.lineTo(212, 338);
  ctx.lineTo(276, 308);
  ctx.lineTo(340, 338);
  ctx.lineTo(340, 382);
  ctx.lineTo(418, 382);
  ctx.lineTo(446, 348);
  ctx.lineTo(512, 348);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  if (isDay) {
    // Crisp architectural sunlit window slits & limestone trim on campus gables
    ctx.fillStyle = 'rgba(218, 228, 238, 0.42)';
    for (let wx = 44; wx <= 80; wx += 18) ctx.fillRect(wx, 374, 8, 18);
    for (let wx = 232; wx <= 316; wx += 22) {
      ctx.fillRect(wx, 354, 10, 20);
      ctx.fillRect(wx, 392, 10, 20);
    }
    for (let wx = 460; wx <= 496; wx += 18) ctx.fillRect(wx, 366, 8, 18);
  }

  return finalizeTex(key, c);
}

// B10: Clean analog institutional clock synced accurately to local wall time (zero wrong timezone strings)
export function makeClockFaceTexture(date: Date, isDay: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = isDay ? '#f1ece0' : '#dad0bd';
  ctx.beginPath();
  ctx.arc(128, 128, 124, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#171614';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.lineWidth = i % 3 === 0 ? 5 : 2.5;
    ctx.beginPath();
    ctx.moveTo(128 + Math.sin(a) * (i % 3 === 0 ? 92 : 98), 128 - Math.cos(a) * (i % 3 === 0 ? 92 : 98));
    ctx.lineTo(128 + Math.sin(a) * 112, 128 - Math.cos(a) * 112);
    ctx.stroke();
  }

  ctx.fillStyle = '#171614';
  ctx.font = '700 18px "Chivo Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('12', 128, 48);
  ctx.fillText('3', 208, 128);
  ctx.fillText('6', 128, 208);
  ctx.fillText('9', 48, 128);

  const mins = date.getMinutes();
  const secs = date.getSeconds();
  const hrs = (date.getHours() % 12) + mins / 60;

  const drawHand = (ang: number, len: number, width: number, col = '#171614') => {
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate(ang);
    ctx.strokeStyle = col;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(0, 12);
    ctx.lineTo(0, -len);
    ctx.stroke();
    ctx.restore();
  };

  drawHand((hrs / 12) * Math.PI * 2, 62, 6);
  drawHand((mins / 60) * Math.PI * 2, 92, 4);
  drawHand((secs / 60) * Math.PI * 2, 98, 2, '#d8a24a');

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeResumeClipboardTexture(): THREE.CanvasTexture {
  const key = 'resume-clipboard-v2';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 680;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(0, 0, 512, 680);

  ctx.fillStyle = '#141412';
  ctx.font = '400 44px "Instrument Serif", Georgia, serif';
  ctx.fillText('Dhruv Kithany', 40, 96);
  ctx.font = '500 20px "Chivo Mono", monospace';
  ctx.fillStyle = '#4a4742';
  ctx.fillText('CS · STATS · MATH | DEC 2027', 40, 134);
  ctx.fillRect(40, 156, 432, 4);

  ['EDUCATION', 'EXPERIENCE', 'PROJECTS', 'SKILLS'].forEach((hdr, i) => {
    const y = 216 + i * 110;
    ctx.fillStyle = '#141412';
    ctx.font = '500 22px "Chivo Mono", monospace';
    ctx.fillText(hdr, 40, y);
    ctx.fillStyle = 'rgba(20, 20, 18, 0.22)';
    ctx.fillRect(40, y + 18, 390, 8);
    ctx.fillRect(40, y + 38, 350, 8);
    ctx.fillRect(40, y + 58, 376, 8);
  });
  return finalizeTex(key, c);
}

export function makeCheckerboardTexture(): THREE.CanvasTexture {
  const key = 'checkerboard';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  const sz = 32;
  for (let r = 0; r < 8; r++) {
    for (let col = 0; col < 8; col++) {
      ctx.fillStyle = (r + col) % 2 === 0 ? '#e4d9be' : '#4a3324';
      ctx.fillRect(col * sz, r * sz, sz, sz);
    }
  }
  ctx.strokeStyle = '#2d1e14';
  ctx.lineWidth = 4;
  ctx.strokeRect(0, 0, 256, 256);
  return finalizeTex(key, c);
}

export function makeFootballFieldTexture(): THREE.CanvasTexture {
  const key = 'football-field';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext('2d')!;
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#24472e' : '#2b5237';
    ctx.fillRect(i * 51.2, 0, 51.2, 320);
  }
  ctx.fillStyle = '#1f3b56';
  ctx.fillRect(0, 0, 44, 320);
  ctx.fillStyle = '#5c2e35';
  ctx.fillRect(468, 0, 44, 320);
  ctx.strokeStyle = 'rgba(242, 236, 220, 0.85)';
  ctx.lineWidth = 2;
  ctx.strokeRect(44, 8, 424, 304);
  for (let i = 1; i < 10; i++) {
    const x = 44 + (i * 424) / 10;
    ctx.beginPath();
    ctx.moveTo(x, 8);
    ctx.lineTo(x, 312);
    ctx.stroke();
  }
  return finalizeTex(key, c);
}

// Research pinboard canvas texture: 5 archival memo cards legible at Research preset (1024 x 680)
export function makeResearchBoardTexture(): THREE.CanvasTexture {
  const key = 'research-board-v2';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 1024;
  const h = 680;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#252320';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(230, 220, 200, 0.16)';
  ctx.lineWidth = 4;
  ctx.strokeRect(14, 14, w - 28, h - 28);

  ctx.fillStyle = '#c4bdb1';
  ctx.font = '500 22px "Chivo Mono", monospace';
  ctx.fillText('RESEARCH MEMO BOARD · ACTIVE & SHIPPED', 42, 58);

  const cards = [
    { num: '01', name: 'AEPO Lab', meta: 'Speech masking · 12 files/s', x: 42, y: 92, w: 296, h: 256 },
    { num: '02', name: 'IDiA Lab', meta: 'Stroke MRI · ISLES + SOOP', x: 364, y: 92, w: 296, h: 256 },
    { num: '03', name: 'WISCURDS', meta: '133k+ cells · 11 Quarto', x: 686, y: 92, w: 296, h: 256 },
    { num: '04', name: 'Farm 2 Facts', meta: 'NSF/USDA · 5 states Rails', x: 196, y: 380, w: 300, h: 256 },
    { num: '05', name: 'SIRIS', meta: '6-agent RAG · 20/20 audit', x: 528, y: 380, w: 300, h: 256 },
  ];

  for (const card of cards) {
    ctx.fillStyle = '#ede6d5';
    ctx.fillRect(card.x, card.y, card.w, card.h);
    ctx.strokeStyle = '#332f28';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(card.x, card.y, card.w, card.h);

    ctx.fillStyle = '#b3883b';
    ctx.fillRect(card.x + card.w / 2 - 8, card.y + 10, 16, 16);

    ctx.fillStyle = '#5c574e';
    ctx.font = '600 22px "Chivo Mono", monospace';
    ctx.fillText(card.num, card.x + 22, card.y + 60);

    ctx.fillStyle = '#141412';
    ctx.font = '400 44px "Instrument Serif", Georgia, serif';
    ctx.fillText(card.name, card.x + 22, card.y + 120);

    ctx.fillStyle = '#38342e';
    ctx.font = '500 18px "Chivo Mono", monospace';
    ctx.fillText(card.meta, card.x + 22, card.y + 168);

    ctx.fillStyle = 'rgba(20, 20, 18, 0.25)';
    ctx.fillRect(card.x + 22, card.y + 196, card.w - 44, 4);
    ctx.fillRect(card.x + 22, card.y + 214, card.w - 86, 4);
  }

  return finalizeTex(key, c, 1, 1, 16);
}

// 5 distinct clickable artifact plates resting on the Research surface (strong high-contrast micro-labels)
export function makeResearchArtifactTexture(kind: 'aepo' | 'idia' | 'wiscurds' | 'f2f' | 'siris'): THREE.CanvasTexture {
  const key = `research-artifact-${kind}-v2`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 512;
  const h = 640;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  if (kind === 'aepo') {
    ctx.fillStyle = '#efe8d7';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#141412';
    ctx.font = '700 32px "Chivo Mono", monospace';
    ctx.fillText('AEPO LAB · WAVEOUT', 32, 62);
    ctx.fillStyle = '#38342e';
    ctx.font = '700 21px "Chivo Mono", monospace';
    ctx.fillText('12 files/s · 8x speed', 32, 98);
    ctx.strokeStyle = '#181816';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(32, 130, 448, 210);
    ctx.strokeStyle = '#2c3a55';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 44; x < 468; x += 4) {
      const amp = Math.sin(x * 0.08) * Math.cos(x * 0.021) * 72;
      const y = 235 + amp;
      if (x === 44) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = '#24221f';
    ctx.font = '700 20px "Chivo Mono", monospace';
    ctx.fillText('BubbleMixer · 17 MB · N=16', 32, 388);
    applyPaperGrainAndWear(ctx, w, h, 811, 0.9);
  } else if (kind === 'idia') {
    ctx.fillStyle = '#16181c';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#e8e2d4';
    ctx.font = '700 32px "Chivo Mono", monospace';
    ctx.fillText('IDiA LAB · STROKE MRI', 32, 62);
    ctx.fillStyle = '#d8a24a';
    ctx.font = '700 20px "Chivo Mono", monospace';
    ctx.fillText('ISLES + SOOP · HOLDOUT', 32, 98);
    const drawSlice = (cx: number, cy: number, lesion: boolean) => {
      ctx.fillStyle = '#090a0c';
      ctx.fillRect(cx - 95, cy - 95, 190, 190);
      ctx.strokeStyle = '#6c727e';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 66, 80, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.strokeStyle = '#4e5561';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx, cy - 76);
      ctx.lineTo(cx, cy + 76);
      ctx.stroke();
      if (lesion) {
        ctx.fillStyle = 'rgba(216, 162, 74, 0.78)';
        ctx.beginPath();
        ctx.ellipse(cx + 28, cy - 12, 16, 22, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    };
    drawSlice(145, 250, true);
    drawSlice(365, 250, false);
    drawSlice(145, 470, true);
    drawSlice(365, 470, true);
  } else if (kind === 'wiscurds') {
    ctx.fillStyle = '#ebe4d2';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#141412';
    ctx.font = '700 32px "Chivo Mono", monospace';
    ctx.fillText('WISCURDS · EFA LOG', 32, 62);
    ctx.fillStyle = '#38342e';
    ctx.font = '700 20px "Chivo Mono", monospace';
    ctx.fillText('133k+ CELLS · 11 MEMOS', 32, 98);
    ctx.strokeStyle = '#38342e';
    ctx.lineWidth = 2;
    for (let y = 136; y <= 540; y += 44) {
      ctx.beginPath();
      ctx.moveTo(32, y);
      ctx.lineTo(480, y);
      ctx.stroke();
    }
    ctx.fillStyle = '#141412';
    ctx.font = '700 18px "Chivo Mono", monospace';
    ['GPT-4o / Claude', 'Llama-3.1-70B', 'Gemini / Mistral', 'Qwen / Command-R'].forEach((m, i) => {
      ctx.fillText(`0${i + 1}  ${m}   PASS`, 40, 168 + i * 88);
    });
    applyPaperGrainAndWear(ctx, w, h, 812, 0.95);
  } else if (kind === 'f2f') {
    ctx.fillStyle = '#f0ead9';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#171614';
    ctx.font = '700 31px "Chivo Mono", monospace';
    ctx.fillText('FARM 2 FACTS', 32, 62);
    ctx.fillStyle = '#2e4a3a';
    ctx.font = '700 20px "Chivo Mono", monospace';
    ctx.fillText('MESONET · 100+ FARMS', 32, 98);
    ctx.strokeStyle = '#2e4a3a';
    ctx.lineWidth = 3;
    ctx.strokeRect(32, 130, 448, 240);
    ctx.fillStyle = '#141412';
    ctx.font = '700 20px "Chivo Mono", monospace';
    ctx.fillText('TEMP 68.4F · 5 STATES', 50, 190);
    ctx.fillText('RAILS · USDA GRANTS', 50, 242);
    ctx.fillStyle = '#2e4a3a';
    ctx.fillRect(50, 290, 360, 26);
    applyPaperGrainAndWear(ctx, w, h, 813, 0.95);
  } else {
    ctx.fillStyle = '#1b1d22';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ebe4d3';
    ctx.fillRect(46, 130, w - 92, 240);
    ctx.fillStyle = '#141412';
    ctx.font = '700 34px "Chivo Mono", monospace';
    ctx.fillText('SIRIS AUDIT', 76, 204);
    ctx.font = '700 21px "Chivo Mono", monospace';
    ctx.fillText('6 AGENTS · ENTRA ID', 76, 260);
    ctx.fillText('20/20 COMPLIANCE', 76, 306);
  }

  return finalizeTex(key, c, 1, 1, 16);
}

// Labeled archival slipcase strip for Reading lower shelves
export function makeArchiveBoxLabelTexture(title: string, bgColor: string): THREE.CanvasTexture {
  const key = `archive-${title}-${bgColor}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 256, 96);
  ctx.fillStyle = '#ebe4d3';
  ctx.fillRect(36, 22, 184, 52);
  ctx.strokeStyle = '#2e2b26';
  ctx.lineWidth = 3;
  ctx.strokeRect(40, 26, 176, 44);
  ctx.fillStyle = '#141412';
  ctx.font = '700 20px "Chivo Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.toUpperCase(), 128, 48);
  return finalizeTex(key, c, 1, 1, 16);
}

// 1. Derek Carr #4 Raiders back-of-jersey perforated mesh texture (1024 x 1280, NO team/league logos)
export function makeJerseyTexture(): THREE.CanvasTexture {
  const key = 'jersey-carr-4';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 1024;
  const h = 1280;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#141518';
  ctx.fillRect(0, 0, w, h);

  const rand = makeSeededRand(404);
  for (let y = 0; y < h; y += 8) {
    const offset = (y / 8) % 2 === 0 ? 0 : 4;
    for (let x = offset; x < w; x += 8) {
      const shade = 14 + Math.floor(rand() * 14);
      ctx.fillStyle = `rgb(${shade}, ${shade + 1}, ${shade + 3})`;
      ctx.fillRect(x, y, 4, 4);
    }
  }

  const sideGradL = ctx.createLinearGradient(0, 0, 180, 0);
  sideGradL.addColorStop(0, 'rgba(8, 9, 11, 0.55)');
  sideGradL.addColorStop(1, 'rgba(8, 9, 11, 0)');
  ctx.fillStyle = sideGradL;
  ctx.fillRect(0, 0, 180, h);
  const sideGradR = ctx.createLinearGradient(w - 180, 0, w, 0);
  sideGradR.addColorStop(0, 'rgba(8, 9, 11, 0)');
  sideGradR.addColorStop(1, 'rgba(8, 9, 11, 0.55)');
  ctx.fillStyle = sideGradR;
  ctx.fillRect(w - 180, 0, 180, h);

  const drawSleeveStripes = (xStart: number, dir: number) => {
    ctx.save();
    ctx.fillStyle = '#cfd4dc';
    ctx.fillRect(xStart, 220, dir * 130, 18);
    ctx.fillStyle = '#eef0f4';
    ctx.fillRect(xStart, 246, dir * 130, 26);
    ctx.fillStyle = '#cfd4dc';
    ctx.fillRect(xStart, 280, dir * 130, 18);
    ctx.restore();
  };
  drawSleeveStripes(0, 1);
  drawSleeveStripes(w, -1);

  ctx.strokeStyle = '#a7adb7';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(w / 2, 74, 108, 0.14 * Math.PI, 0.86 * Math.PI);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(205, 210, 218, 0.22)';
  ctx.setLineDash([7, 5]);
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(150, 226);
  ctx.lineTo(w - 150, 226);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#1b1d22';
  ctx.fillRect(w / 2 - 205, 268, 410, 108);
  ctx.strokeStyle = 'rgba(220, 224, 230, 0.28)';
  ctx.lineWidth = 3;
  ctx.strokeRect(w / 2 - 200, 273, 400, 98);

  ctx.fillStyle = '#eceef2';
  ctx.font = '700 76px "Chivo Mono", ui-sans-serif, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('C A R R', w / 2, 324);

  ctx.save();
  ctx.translate(w / 2, 735);
  const drawFourPath = () => {
    ctx.beginPath();
    ctx.moveTo(42, -265);
    ctx.lineTo(132, -265);
    ctx.lineTo(132, 72);
    ctx.lineTo(192, 72);
    ctx.lineTo(192, 154);
    ctx.lineTo(132, 154);
    ctx.lineTo(132, 265);
    ctx.lineTo(36, 265);
    ctx.lineTo(36, 154);
    ctx.lineTo(-188, 154);
    ctx.lineTo(-188, 72);
    ctx.lineTo(42, -265);
    ctx.closePath();

    ctx.moveTo(36, -118);
    ctx.lineTo(-78, 72);
    ctx.lineTo(36, 72);
    ctx.closePath();
  };

  drawFourPath();
  ctx.lineJoin = 'miter';
  ctx.lineWidth = 22;
  ctx.strokeStyle = '#9aa1ab';
  ctx.stroke();

  drawFourPath();
  ctx.fillStyle = '#eaedf2';
  ctx.fill('evenodd');

  drawFourPath();
  ctx.setLineDash([7, 6]);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(20, 22, 26, 0.55)';
  ctx.stroke();
  ctx.restore();

  const foldShade = ctx.createLinearGradient(0, 0, w, 0);
  foldShade.addColorStop(0.2, 'rgba(0,0,0,0)');
  foldShade.addColorStop(0.36, 'rgba(255,255,255,0.04)');
  foldShade.addColorStop(0.5, 'rgba(0,0,0,0.14)');
  foldShade.addColorStop(0.68, 'rgba(255,255,255,0.035)');
  foldShade.addColorStop(0.84, 'rgba(0,0,0,0)');
  ctx.fillStyle = foldShade;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = 'rgba(210, 214, 220, 0.2)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(140, h - 42);
  ctx.lineTo(w - 140, h - 42);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#202227';
  ctx.fillRect(195, h - 130, 128, 64);
  ctx.strokeStyle = '#8b929c';
  ctx.lineWidth = 2;
  ctx.strokeRect(195, h - 130, 128, 64);
  ctx.fillStyle = '#d4d8df';
  ctx.font = '600 18px "Chivo Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('NO. 04', 259, h - 98);

  return finalizeTex(key, c, 1, 1, 16);
}

// 2. Shai Gilgeous-Alexander #2 OKC Thunder sleeveless basketball jersey (1024 x 1280, NO NBA/Thunder marks)
export function makeShaiJerseyTexture(): THREE.CanvasTexture {
  const key = 'jersey-shai-2-v1';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 1024;
  const h = 1280;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  // Primary OKC royal athletic blue base + breathable basketball jersey pinhole mesh weave
  ctx.fillStyle = '#007AC1';
  ctx.fillRect(0, 0, w, h);

  const rand = makeSeededRand(202);
  for (let y = 0; y < h; y += 7) {
    const offset = (y / 7) % 2 === 0 ? 0 : 3.5;
    for (let x = offset; x < w; x += 7) {
      const dark = rand() > 0.48;
      ctx.fillStyle = dark ? 'rgba(0, 42, 74, 0.30)' : 'rgba(42, 164, 232, 0.16)';
      ctx.fillRect(x, y, 3, 3);
    }
  }

  // Deep navy side panels + orange/white piping seams along torso flanks
  ctx.fillStyle = '#002D62';
  ctx.fillRect(0, 210, 74, h - 210);
  ctx.fillRect(w - 74, 210, 74, h - 210);
  ctx.fillStyle = '#EF3B24';
  ctx.fillRect(74, 210, 16, h - 210);
  ctx.fillRect(w - 90, 210, 16, h - 210);
  ctx.fillStyle = '#f4f6f9';
  ctx.fillRect(90, 210, 10, h - 210);
  ctx.fillRect(w - 100, 210, 10, h - 210);

  // Ribbed multi-stripe armhole & scooped neckline trim (navy / sunset-orange / white)
  ctx.strokeStyle = '#002D62';
  ctx.lineWidth = 24;
  ctx.beginPath();
  ctx.arc(w / 2, 48, 128, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.stroke();
  ctx.strokeStyle = '#EF3B24';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(w / 2, 48, 128, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.stroke();
  ctx.strokeStyle = '#f4f6f9';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(w / 2, 48, 138, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.stroke();

  // Left & right sleeveless armhole knit ribbing curves
  const drawArmholeTrim = (cx: number, startAng: number, endAng: number) => {
    ctx.strokeStyle = '#002D62';
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.arc(cx, 250, 148, startAng, endAng);
    ctx.stroke();
    ctx.strokeStyle = '#EF3B24';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(cx, 250, 148, startAng, endAng);
    ctx.stroke();
    ctx.strokeStyle = '#f4f6f9';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, 250, 136, startAng, endAng);
    ctx.stroke();
  };
  drawArmholeTrim(44, -0.35 * Math.PI, 0.42 * Math.PI);
  drawArmholeTrim(w - 44, 0.58 * Math.PI, 1.35 * Math.PI);

  // Back-of-jersey nameplate strip & Oklahoma City subtle woven neck badge
  ctx.fillStyle = '#002D62';
  ctx.fillRect(w / 2 - 140, 206, 280, 34);
  ctx.fillStyle = '#f4f6f9';
  ctx.font = '700 20px "Chivo Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('OKLAHOMA CITY', w / 2, 224);

  // Crisp white arched/tracked GILGEOUS-ALEXANDER nameplate across upper shoulders
  ctx.fillStyle = '#f5f7fa';
  ctx.strokeStyle = '#002D62';
  ctx.lineWidth = 7;
  ctx.font = '700 54px "Chivo Mono", ui-sans-serif, sans-serif';
  ctx.strokeText('GILGEOUS-ALEXANDER', w / 2, 318);
  ctx.fillText('GILGEOUS-ALEXANDER', w / 2, 318);

  // Large stitched block "2" numeral (white fill + sunset orange inner bevel + navy outer stitch)
  ctx.save();
  ctx.font = '800 590px "Arial Narrow", Impact, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 34;
  ctx.strokeStyle = '#002D62';
  ctx.strokeText('2', w / 2, 748);
  ctx.lineWidth = 18;
  ctx.strokeStyle = '#EF3B24';
  ctx.strokeText('2', w / 2, 748);
  ctx.fillStyle = '#f5f7fa';
  ctx.fillText('2', w / 2, 748);
  ctx.setLineDash([7, 6]);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = 'rgba(0, 45, 98, 0.52)';
  ctx.strokeText('2', w / 2, 748);
  ctx.setLineDash([]);
  ctx.restore();

  // Soft vertical cloth-drape shading matching hanger folds
  const foldShade = ctx.createLinearGradient(0, 0, w, 0);
  foldShade.addColorStop(0.18, 'rgba(0,0,0,0)');
  foldShade.addColorStop(0.38, 'rgba(255,255,255,0.06)');
  foldShade.addColorStop(0.5, 'rgba(0,0,0,0.14)');
  foldShade.addColorStop(0.68, 'rgba(255,255,255,0.05)');
  foldShade.addColorStop(0.84, 'rgba(0,0,0,0)');
  ctx.fillStyle = foldShade;
  ctx.fillRect(0, 0, w, h);

  // Bottom hem twin-needle stitch + locker jock tag
  ctx.strokeStyle = 'rgba(244, 246, 249, 0.35)';
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.beginPath();
  ctx.moveTo(96, h - 42);
  ctx.lineTo(w - 96, h - 42);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#002D62';
  ctx.fillRect(140, h - 126, 210, 56);
  ctx.strokeStyle = '#EF3B24';
  ctx.lineWidth = 3;
  ctx.strokeRect(140, h - 126, 210, 56);
  ctx.fillStyle = '#f4f6f9';
  ctx.font = '600 18px "Chivo Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('OKC · NO. 02', 245, h - 98);

  return finalizeTex(key, c, 1, 1, 16);
}

// 3. A$AP Rocky Constructivist monochrome + brick accent print poster (1024 x 1360, NO likeness/cover art)
export function makeRockyPosterTexture(): THREE.CanvasTexture {
  const key = 'poster-rocky-v1';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 1024;
  const h = 1360;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#ebe4d2';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#161614';
  ctx.fillRect(58, 58, w - 116, 440);

  ctx.fillStyle = '#9a2f26';
  ctx.fillRect(58, 520, 170, 782);

  ctx.strokeStyle = '#161614';
  ctx.lineWidth = 6;
  [180, 265, 350].forEach((rad) => {
    ctx.beginPath();
    ctx.arc(620, 910, rad, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.fillStyle = '#161614';
  ctx.fillRect(268, 892, 680, 36);

  ctx.fillStyle = '#ebe4d2';
  ctx.font = '700 176px Impact, "Arial Narrow", sans-serif';
  ctx.fillText('A$AP', 100, 260);
  ctx.font = '700 184px Impact, "Arial Narrow", sans-serif';
  ctx.fillText('ROCKY', 100, 446);

  ctx.fillStyle = '#ebe4d2';
  ctx.save();
  ctx.translate(154, 1246);
  ctx.rotate(-Math.PI / 2);
  ctx.font = '600 28px "Chivo Mono", monospace';
  ctx.fillText('HARLEM · NEW YORK · LIVE ARCHIVE', 0, 0);
  ctx.restore();

  ctx.fillStyle = '#161614';
  ctx.font = '500 24px "Chivo Mono", monospace';
  ctx.fillText('PRINT NO. 08 // MONOCHROME EDITION', 274, 1242);

  ctx.strokeStyle = '#161614';
  ctx.lineWidth = 4;
  ctx.strokeRect(58, 58, w - 116, h - 116);

  applyPaperGrainAndWear(ctx, w, h, 303, 1.35);
  return finalizeTex(key, c, 1, 1, 16);
}

// 4. Drake high-contrast cream/black/gold typographic gallery poster (1024 x 1360, NO owl logo)
export function makeDrakePosterTexture(): THREE.CanvasTexture {
  const key = 'poster-drake-v2';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 1024;
  const h = 1360;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f3ece0';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = '#1c1a17';
  ctx.fillRect(88, 88, w - 176, h - 176);

  ctx.strokeStyle = '#dfbf67';
  ctx.lineWidth = 4;
  ctx.strokeRect(114, 114, w - 228, h - 228);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(130, 130, w - 260, h - 260);

  ctx.strokeStyle = 'rgba(223, 191, 103, 0.72)';
  ctx.lineWidth = 3.5;
  for (let r = 90; r <= 270; r += 45) {
    ctx.beginPath();
    ctx.arc(w / 2, 748, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = '#f5efe2';
  ctx.font = '400 232px "Instrument Serif", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('DRAKE', w / 2, 412);

  ctx.fillStyle = '#e5c66e';
  ctx.font = '600 26px "Chivo Mono", monospace';
  ctx.fillText('TORONTO  ·  LATE NIGHT SESSIONS', w / 2, 1144);
  ctx.fillStyle = '#bfb49c';
  ctx.font = '500 20px "Chivo Mono", monospace';
  ctx.fillText('ARCHIVAL SCREENPRINT · GALLERY PROOF', w / 2, 1188);
  ctx.textAlign = 'left';

  applyPaperGrainAndWear(ctx, w, h, 404, 0.85);
  return finalizeTex(key, c, 1, 1, 16);
}

// 5. J. Cole original typographic vinyl record sleeves (1024 x 1024, zero scraped album covers)
export function makeVinylSleeveTexture(
  title: string,
  subtitle: string,
  accentColor: string,
  bgHex: string,
  fgHex: string,
  seed: number
): THREE.CanvasTexture {
  const key = `vinyl-sleeve-${title}-${seed}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 1024;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = accentColor;
  ctx.fillRect(72, 260, w - 144, 16);
  ctx.fillRect(72, h - 180, w - 144, 8);

  ctx.strokeStyle = 'rgba(128, 120, 108, 0.14)';
  ctx.lineWidth = 22;
  ctx.beginPath();
  ctx.arc(w / 2, h / 2, 410, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = fgHex;
  ctx.font = '700 44px "Chivo Mono", monospace';
  ctx.fillText('J. COLE', 76, 146);

  ctx.fillStyle = accentColor;
  ctx.font = '600 22px "Chivo Mono", monospace';
  ctx.fillText('33⅓ RPM · STEREO LP', 76, 206);

  ctx.fillStyle = fgHex;
  ctx.font = '400 84px "Instrument Serif", Georgia, serif';
  const words = title.split(' ');
  let line = '';
  let y = 410;
  for (const wd of words) {
    const cand = line ? `${line} ${wd}` : wd;
    if (ctx.measureText(cand).width > w - 160 && line) {
      ctx.fillText(line, 76, y);
      line = wd;
      y += 96;
    } else {
      line = cand;
    }
  }
  if (line) ctx.fillText(line, 76, y);

  ctx.fillStyle = 'rgba(155, 148, 136, 0.9)';
  ctx.font = '500 24px "Chivo Mono", monospace';
  ctx.fillText(subtitle.toUpperCase(), 76, h - 108);

  applyPaperGrainAndWear(ctx, w, h, seed, 1.05);
  return finalizeTex(key, c, 1, 1, 16);
}

export function makeVinylDiscTexture(): THREE.CanvasTexture {
  const key = 'vinyl-disc-grooves-v1';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const s = 1024;
  const cx = s / 2;
  const cy = s / 2;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#0d0e11';
  ctx.fillRect(0, 0, s, s);

  for (let a = 0; a < Math.PI * 2; a += Math.PI) {
    const grad = ctx.createRadialGradient(cx, cy, 175, cx, cy, 498);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.02)');
    grad.addColorStop(0.45, 'rgba(255, 255, 255, 0.08)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.015)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 502, a - 0.35, a + 0.35);
    ctx.closePath();
    ctx.fill();
  }

  for (let r = 185; r <= 494; r += 3.5) {
    ctx.strokeStyle = r % 21 < 3 ? 'rgba(220, 224, 232, 0.09)' : 'rgba(255, 255, 255, 0.032)';
    ctx.lineWidth = r % 21 < 3 ? 1.4 : 0.8;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  return finalizeTex(key, c, 1, 1, 16);
}

export function makeVinylLabelTexture(): THREE.CanvasTexture {
  const key = 'vinyl-label-jcole-v1';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const s = 1024;
  const cx = s / 2;
  const cy = s / 2;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#ebe2cd';
  ctx.fillRect(0, 0, s, s);

  ctx.strokeStyle = '#9a7a3a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, 456, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#141412';
  ctx.textAlign = 'center';
  ctx.font = '700 68px "Chivo Mono", monospace';
  ctx.fillText('J. COLE', cx, 290);

  ctx.font = '400 54px "Instrument Serif", Georgia, serif';
  ctx.fillText('2014 Forest Hills Drive', cx, 366);

  ctx.fillStyle = '#4a463f';
  ctx.font = '600 32px "Chivo Mono", monospace';
  ctx.fillText('SIDE A  ·  33⅓ RPM  ·  STEREO', cx, 718);

  ctx.fillStyle = '#141412';
  ctx.beginPath();
  ctx.arc(cx, cy, 34, 0, Math.PI * 2);
  ctx.fill();

  return finalizeTex(key, c, 1, 1, 16);
}

export function makeLaptopDeckTexture(): THREE.CanvasTexture {
  const key = 'laptop-deck-v2';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 1024;
  const h = 640;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  // Contrasted anodized aluminum deck so keys & trackpad read clearly
  ctx.fillStyle = '#5c636f';
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  for (let y = 0; y < h; y += 3) ctx.fillRect(0, y, w, 1);

  ctx.fillStyle = '#181a1f';
  ctx.fillRect(88, 52, w - 176, 304);
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 3;
  ctx.strokeRect(88, 52, w - 176, 304);

  const rowCounts = [14, 14, 14, 13, 12, 8];
  const rowY0 = 66;
  const keyH = 40;
  const rowGap = 7;
  rowCounts.forEach((cols, ri) => {
    const ry = rowY0 + ri * (keyH + rowGap);
    const totalW = w - 208;
    const keyGap = 8;
    const keyW = (totalW - (cols - 1) * keyGap) / cols;
    for (let ci = 0; ci < cols; ci++) {
      const kx = 104 + ci * (keyW + keyGap);
      ctx.fillStyle = '#2c313b';
      ctx.fillRect(kx, ry, keyW, keyH);
      ctx.fillStyle = 'rgba(235, 232, 224, 0.25)';
      ctx.fillRect(kx + 4, ry + 5, keyW - 8, 2);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(kx + 0.5, ry + 0.5, keyW - 1, keyH - 1);
    }
  });

  ctx.fillStyle = '#484f5b';
  ctx.fillRect(w / 2 - 170, 392, 340, 210);
  ctx.strokeStyle = 'rgba(24, 26, 31, 0.65)';
  ctx.lineWidth = 3;
  ctx.strokeRect(w / 2 - 170, 392, 340, 210);

  return finalizeTex(key, c, 1, 1, 16);
}

// CS bench custom mechanical keyboard deck texture (cream sculpted alphas with legends, dark modifiers, amber Esc)
export function makeDesktopKeyboardTexture(): THREE.CanvasTexture {
  const key = 'desktop-kbd-v2';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 768;
  const h = 288;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#1b1d22';
  ctx.fillRect(0, 0, w, h);

  const rowDefs = [
    ['ESC', '1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '=', 'BKSP'],
    ['TAB', 'Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']', '\\'],
    ['CAPS', 'A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", 'RET'],
    ['SHFT', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', 'SHFT'],
    ['CTL', 'OPT', 'CMD', 'SPACE', 'CMD', 'OPT', 'FN', 'CTL'],
  ];

  rowDefs.forEach((keys, r) => {
    const ky = 18 + r * 52;
    const totalGap = (keys.length - 1) * 5;
    const avail = w - 36 - totalGap;
    const unitWeight = keys.reduce((acc, k) => acc + (k === 'SPACE' ? 5.2 : k.length > 2 ? 1.55 : 1), 0);
    let kx = 18;
    keys.forEach((lbl) => {
      const wt = lbl === 'SPACE' ? 5.2 : lbl.length > 2 ? 1.55 : 1;
      const kw = (wt / unitWeight) * avail;
      const isEsc = lbl === 'ESC';
      const isMod = lbl.length > 2 && lbl !== 'SPACE';
      ctx.fillStyle = isEsc ? '#d8a24a' : isMod ? '#3d424d' : '#e6decb';
      ctx.fillRect(kx, ky, kw, 44);
      ctx.fillStyle = isEsc || !isMod ? 'rgba(255,255,255,0.22)' : 'rgba(255,255,255,0.08)';
      ctx.fillRect(kx + 2, ky + 2, kw - 4, 6);
      ctx.strokeStyle = '#111216';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(kx, ky, kw, 44);
      ctx.fillStyle = isMod ? '#ddd6c8' : '#1b1a17';
      ctx.font = '700 13px "Chivo Mono", monospace';
      if (lbl !== 'SPACE') {
        ctx.fillText(lbl, kx + 6, ky + 25);
      }
      kx += kw + 5;
    });
  });

  return finalizeTex(key, c, 1, 1, 8);
}

export function makeResumeFallbackScreenTexture(): THREE.CanvasTexture {
  const key = 'resume-fallback-v1';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const w = 1200;
  const h = 880;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#18191d';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#22242a';
  ctx.fillRect(0, 0, w, 38);

  ctx.fillStyle = '#f8f3e6';
  ctx.fillRect(88, 60, w - 176, h - 80);

  ctx.fillStyle = '#141412';
  ctx.font = '700 44px "Chivo Mono", monospace';
  ctx.fillText('DHRUV KITHANY — RESUME', 140, 168);

  ctx.fillStyle = '#47433b';
  ctx.font = '500 21px "Chivo Mono", monospace';
  ctx.fillText('University of Wisconsin-Madison', 140, 224);
  ctx.fillText('B.S. CS, Statistics & Mathematics (Prog & Computing)', 140, 258);
  ctx.fillText('Certificate: Data Science  ·  Expected Graduation: Dec 2027', 140, 292);

  ctx.strokeStyle = '#d8a24a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(140, 326);
  ctx.lineTo(w - 140, 326);
  ctx.stroke();

  ctx.fillStyle = '#22201c';
  ctx.font = '500 21px "Chivo Mono", monospace';
  ctx.fillText('Open laptop or press Enter to view Resume PDF.', 140, 382);

  return finalizeTex(key, c, 1, 1, 16);
}
