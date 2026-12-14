import * as THREE from 'three';
import { SkillGroup } from '../content/about';

const CACHE = new Map<string, THREE.CanvasTexture>();

export function clearTypographyTextures(): void {
  const prefixes = ['chalkboard', 'placard-', 'spine-', 'binder-', 'rack-plate-', 'frame-', 'resume-clipboard', 'window-ext-', 'research-board', 'archive-'];
  for (const [k, tex] of CACHE.entries()) {
    if (prefixes.some((p) => k.startsWith(p))) {
      tex.dispose();
      CACHE.delete(k);
    }
  }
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

// Chalkboard without diagonal smear sprites: irregular horizontal chalk-dust wipe grain + chalk-white headings (no slide amber)
export function makeChalkboardTexture(): THREE.CanvasTexture {
  const key = 'chalkboard-v3';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 1536;
  c.height = 768;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#202824';
  ctx.fillRect(0, 0, 1536, 768);

  let s = 91;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };

  // Subtle horizontal grain-masked chalk eraser wipe strokes confined safely inside columns
  const wipeRegions = [
    { x0: 56, y0: 295, w: 360, h: 90 },
    { x0: 560, y0: 360, w: 370, h: 100 },
    { x0: 1085, y0: 385, w: 340, h: 76 },
  ];
  for (const reg of wipeRegions) {
    for (let k = 0; k < 220; k++) {
      const sy = reg.y0 + rand() * reg.h;
      const sx = reg.x0 + rand() * (reg.w * 0.65);
      const sw = 18 + rand() * 95;
      ctx.fillStyle = `rgba(237, 232, 221, ${(0.004 + rand() * 0.014).toFixed(3)})`;
      ctx.fillRect(sx, sy, sw, 1.5);
    }
  }

  // Fine isotropic chalk dust speckled heavier toward lower ledger tray
  for (let i = 0; i < 4200; i++) {
    const x = rand() * 1536;
    const y = Math.pow(rand(), 0.72) * 768;
    ctx.fillStyle = `rgba(237, 232, 221, ${(0.014 + rand() * 0.042).toFixed(3)})`;
    ctx.fillRect(x, y, 1.6, 1.6);
  }

  ctx.strokeStyle = 'rgba(237, 232, 221, 0.14)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(510, 48);
  ctx.lineTo(510, 720);
  ctx.moveTo(1024, 48);
  ctx.lineTo(1024, 720);
  ctx.stroke();

  const drawChalkLine = (text: string, x: number, y: number, color: string, font: string, angleJitter: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((angleJitter * Math.PI) / 180);
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  };

  const drawBlock = (x: number, title: string, lines: string[]) => {
    drawChalkLine(title, x, 102, 'rgba(237, 232, 221, 0.90)', '400 44px "Instrument Serif", Georgia, serif', -0.18);
    ctx.strokeStyle = 'rgba(237, 232, 221, 0.34)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 118);
    ctx.lineTo(x + 390, 120);
    ctx.stroke();

    lines.forEach((ln, idx) => {
      const jit = idx % 2 === 0 ? 0.22 : -0.18;
      drawChalkLine(ln, x, 186 + idx * 64, 'rgba(237, 232, 221, 0.84)', '400 24px "Roboto Mono", monospace', jit);
    });
  };

  drawBlock(48, 'Linear Algebra', [
    'A = Q Λ Q⁻¹',
    'A vᵢ = λᵢ vᵢ',
    'Jacobi rotations (EFA)',
    "Horn's Parallel Analysis",
    'Promax oblique rotation',
  ]);

  drawBlock(548, 'Probability', [
    'P(A|B) = P(B|A)P(A)/P(B)',
    'E[X] = Σ x · p(x)',
    'Var(X) = E[X²] − E[X]²',
    'W₁(P, Q) Wasserstein',
  ]);

  drawBlock(1062, 'Discrete Math', [
    'G = (V, E)',
    'Base: P(0)',
    'Step: P(k) → P(k+1)',
    '∴ ∀n ∈ ℕ, P(n)',
  ]);

  const nodes: [number, number][] = [[1130, 525], [1295, 495], [1410, 610], [1195, 668]];
  ctx.strokeStyle = 'rgba(237, 232, 221, 0.54)';
  ctx.lineWidth = 2.5;
  [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]].forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[a][0], nodes[a][1]);
    ctx.lineTo(nodes[b][0], nodes[b][1]);
    ctx.stroke();
  });
  ctx.fillStyle = 'rgba(237, 232, 221, 0.88)';
  nodes.forEach(([nx, ny]) => {
    ctx.beginPath();
    ctx.arc(nx, ny, 6.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Chalk dust grain pass subtly softening printed vector crispness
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
  ctx.font = '500 13px "Roboto Mono", monospace';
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
  ctx.font = '500 58px "Roboto Mono", monospace';
  ctx.fillText(title.toUpperCase().slice(0, 16), 36, 112);

  ctx.fillStyle = '#a8782d';
  ctx.fillRect(36, 138, 696, 4);

  ctx.fillStyle = '#262624';
  ctx.font = '500 38px "Roboto Mono", monospace';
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
  ctx.font = '500 30px "Roboto Mono", monospace';
  ctx.fillText('IN DEVELOPMENT', 36, 362);
  }
  return finalizeTex(key, c);
}

// Crisp aspect-matched vertical book spine texture (128x512, large cream Roboto Mono legible at zoom)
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
  ctx.font = '700 32px "Roboto Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(indexNum).padStart(2, '0'), 64, 58);

  ctx.save();
  ctx.translate(64, 282);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#e8e2d4';
  ctx.font = '700 54px "Roboto Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.toUpperCase().slice(0, 14), 0, 0);
  ctx.restore();

  return finalizeTex(key, c, 1, 1, 16);
}

// Crisp Experience binder spine (160x512, large Roboto Mono label legible on close-up)
export function makeNotebookSpineTexture(indexNum: number, orgShort: string, roleTitle: string, bgColor: string): THREE.CanvasTexture {
  const key = `binder-v3-${indexNum}-${orgShort}-${bgColor}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 160, 512);

  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(14, 34, 132, 444);
  ctx.strokeStyle = '#2e2b26';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 38, 124, 436);

  ctx.save();
  ctx.translate(80, 256);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#141412';
  ctx.font = '700 44px "Roboto Mono", monospace';
  ctx.fillText(`${String(indexNum).padStart(2, '0')} ${orgShort.toUpperCase().slice(0, 14)}`, 0, -16);
  ctx.fillStyle = '#4a4742';
  ctx.font = '500 22px "Roboto Mono", monospace';
  ctx.fillText(roleTitle.toUpperCase().slice(0, 22), 0, 24);
  ctx.restore();

  return finalizeTex(key, c, 1, 1, 16);
}

// Server Rack Category Plate listing ALL tools in group (no "+5 MORE IN PANEL" omission)
export function makeRackPlateTexture(group: SkillGroup, isActive: boolean): THREE.CanvasTexture {
  const key = `rack-plate-v2-${group.id}-${isActive ? 'act' : 'idle'}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 240;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = isActive ? '#221e17' : '#21201d';
  ctx.fillRect(0, 0, 768, 240);
  ctx.strokeStyle = isActive ? '#d8a24a' : '#3a362e';
  ctx.lineWidth = isActive ? 6 : 3;
  ctx.strokeRect(8, 8, 752, 224);

  // Cream/Amber category header pill
  ctx.fillStyle = isActive ? '#d8a24a' : '#f2ecdc';
  ctx.fillRect(28, 24, 340, 48);
  ctx.fillStyle = '#141412';
  ctx.font = '700 28px "Roboto Mono", monospace';
  ctx.fillText(group.rackLabel, 42, 58);

  // Wrap ALL items cleanly across up to 3 lines on the physical plate
  ctx.fillStyle = '#ddd6c8';
  ctx.font = '500 18px "Roboto Mono", monospace';
  const tokens = group.items.map((x) => x.toUpperCase());
  const lines: string[] = [];
  let cur = '';
  for (const tk of tokens) {
    const cand = cur ? `${cur} · ${tk}` : tk;
    if (cand.length > 44 && cur) {
      lines.push(cur);
      cur = tk;
    } else {
      cur = cand;
    }
  }
  if (cur) lines.push(cur);
  lines.slice(0, 3).forEach((ln, idx) => {
    ctx.fillText(ln, 28, 108 + idx * 36);
  });

  // Subtle vent slits right edge
  ctx.fillStyle = '#121110';
  for (let v = 0; v < 4; v++) {
    ctx.fillRect(622 + v * 28, 28, 12, 184);
  }

  return finalizeTex(key, c, 1, 1, 16);
}

// Section 1 + 4: Wall frames in Instrument Serif + JetBrains Mono (shows all 7 certs legibly)
export function makeFrameTexture(title: string, lines: string[], accent = '#d8a24a'): THREE.CanvasTexture {
  const key = `frame-v2-${title}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 960;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(0, 0, 768, 960);
  ctx.strokeStyle = '#3a332a';
  ctx.lineWidth = 10;
  ctx.strokeRect(28, 28, 712, 904);
  ctx.fillStyle = accent;
  ctx.fillRect(62, 74, 140, 6);

  ctx.fillStyle = '#141412';
  ctx.font = '400 62px "Instrument Serif", Georgia, serif';
  ctx.fillText(title, 62, 152);

  ctx.fillStyle = '#262624';
  const fontSize = lines.length >= 7 ? 24 : 28;
  const stepY = lines.length >= 7 ? 88 : 96;
  ctx.font = `500 ${fontSize}px "Roboto Mono", monospace`;
  lines.forEach((ln, i) => ctx.fillText(ln, 62, 244 + i * stepY));
  return finalizeTex(key, c);
}

// Rectilinear campus rooflines in muted warm grey-brown (zero scalloped cloud silhouettes)
export function makeWindowExteriorTexture(isDay: boolean): THREE.CanvasTexture {
  const key = `window-ext-v4-${isDay ? 'day' : 'night'}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (isDay) {
    grad.addColorStop(0, '#9c978d');
    grad.addColorStop(0.62, '#c0bab0');
    grad.addColorStop(1, '#d6d0c6');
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

  // Far ridge roofline
  ctx.fillStyle = isDay ? '#827c73' : '#181613';
  ctx.fillRect(0, 386, 512, 126);

  // Foreground campus hall gables & towers
  ctx.fillStyle = isDay ? '#635d55' : '#12100e';
  ctx.beginPath();
  ctx.moveTo(0, 422);
  ctx.lineTo(28, 362);
  ctx.lineTo(96, 362);
  ctx.lineTo(124, 388);
  ctx.lineTo(212, 388);
  ctx.lineTo(212, 344);
  ctx.lineTo(276, 318);
  ctx.lineTo(340, 344);
  ctx.lineTo(340, 384);
  ctx.lineTo(418, 384);
  ctx.lineTo(446, 354);
  ctx.lineTo(512, 354);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  return finalizeTex(key, c);
}

// Responsive wall clock synced to both Night/Day shift (hour offset + dial lighting) and live local minutes/seconds
export function makeClockFaceTexture(date: Date, isDay: boolean): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = isDay ? '#ede7d9' : '#d8cebb';
  ctx.beginPath();
  ctx.arc(128, 128, 124, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#171614';
  ctx.lineWidth = 4;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96);
    ctx.lineTo(128 + Math.sin(a) * 110, 128 - Math.cos(a) * 110);
    ctx.stroke();
  }

  const mins = date.getMinutes();
  const secs = date.getSeconds();
  // Shift-coherent hour (2 PM Day vs 10 PM Night + live minute sweep) so toggling Night<->Day always visibly updates hands & AM/PM dial
  const shiftHour = isDay ? 14 : 22;
  const hrs = (shiftHour % 12) + mins / 60;

  // Sub-dial shift pill ("DAY 14:MM" / "NIGHT 22:MM")
  ctx.fillStyle = '#2e2b26';
  ctx.fillRect(76, 166, 104, 22);
  ctx.fillStyle = isDay ? '#ede7d9' : '#d8cebb';
  ctx.font = '700 13px "Roboto Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    `${isDay ? 'DAY' : 'NGT'} ${String(shiftHour).padStart(2, '0')}:${String(mins).padStart(2, '0')}`,
    128,
    177
  );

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

  drawHand((hrs / 12) * Math.PI * 2, 64, 6);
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
  ctx.font = '500 20px "Roboto Mono", monospace';
  ctx.fillStyle = '#4a4742';
  ctx.fillText('CS · STATS · MATH | DEC 2027', 40, 134);
  ctx.fillRect(40, 156, 432, 4);

  ['EDUCATION', 'EXPERIENCE', 'PROJECTS', 'SKILLS'].forEach((hdr, i) => {
    const y = 216 + i * 110;
    ctx.fillStyle = '#141412';
    ctx.font = '500 22px "Roboto Mono", monospace';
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

// Research pinboard canvas texture: 5 archival memo cards pinned on charcoal linen board
export function makeResearchBoardTexture(): THREE.CanvasTexture {
  const key = 'research-board-v1';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#252320';
  ctx.fillRect(0, 0, 768, 512);
  ctx.strokeStyle = 'rgba(230, 220, 200, 0.14)';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 748, 492);

  ctx.fillStyle = '#a89f92';
  ctx.font = '500 18px "Roboto Mono", monospace';
  ctx.fillText('RESEARCH MEMO BOARD · ACTIVE & SHIPPED', 32, 46);

  const cards = [
    { num: '01', name: 'AEPO Lab', meta: 'Speech masking · 12 files/s', x: 32, y: 74, w: 222, h: 185 },
    { num: '02', name: 'IDiA Lab', meta: 'Stroke MRI · ISLES + SOOP', x: 274, y: 74, w: 222, h: 185 },
    { num: '03', name: 'WISCURDS', meta: '133k cells · 11 Quarto memos', x: 516, y: 74, w: 220, h: 185 },
    { num: '04', name: 'Farm 2 Facts', meta: 'NSF/USDA · 5 states Rails', x: 148, y: 286, w: 226, h: 185 },
    { num: '05', name: 'SIRIS', meta: '6-agent RAG · 20/20 audit', x: 396, y: 286, w: 226, h: 185 },
  ];

  for (const card of cards) {
    ctx.fillStyle = '#ebe4d3';
    ctx.fillRect(card.x, card.y, card.w, card.h);
    ctx.strokeStyle = '#332f28';
    ctx.lineWidth = 2;
    ctx.strokeRect(card.x, card.y, card.w, card.h);

    ctx.fillStyle = '#b3883b';
    ctx.fillRect(card.x + card.w / 2 - 6, card.y + 8, 12, 12);

    ctx.fillStyle = '#6f695f';
    ctx.font = '500 16px "Roboto Mono", monospace';
    ctx.fillText(card.num, card.x + 16, card.y + 46);

    ctx.fillStyle = '#141412';
    ctx.font = '400 32px "Instrument Serif", Georgia, serif';
    ctx.fillText(card.name, card.x + 16, card.y + 88);

    ctx.fillStyle = '#4a463f';
    ctx.font = '500 14px "Roboto Mono", monospace';
    ctx.fillText(card.meta, card.x + 16, card.y + 124);

    ctx.fillStyle = 'rgba(20, 20, 18, 0.22)';
    ctx.fillRect(card.x + 16, card.y + 144, card.w - 32, 3);
    ctx.fillRect(card.x + 16, card.y + 158, card.w - 58, 3);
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
  ctx.font = '700 20px "Roboto Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.toUpperCase(), 128, 48);
  return finalizeTex(key, c, 1, 1, 16);
}
