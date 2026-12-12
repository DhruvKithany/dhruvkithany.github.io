import * as THREE from 'three';
import { SkillGroup } from '../content/about';

const CACHE = new Map<string, THREE.CanvasTexture>();

export function clearTypographyTextures(): void {
  const prefixes = ['chalkboard', 'placard-', 'spine-', 'binder-', 'rack-plate-', 'frame-', 'resume-clipboard'];
  for (const [k, tex] of CACHE.entries()) {
    if (prefixes.some((p) => k.startsWith(p))) {
      tex.dispose();
      CACHE.delete(k);
    }
  }
}

function finalizeTex(key: string, canvas: HTMLCanvasElement, repeatX = 1, repeatY = 1): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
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

// Section 1: Chalkboard rendered in Instrument Serif section headings + JetBrains Mono notes (no fake oblique comic chalk)
export function makeChalkboardTexture(): THREE.CanvasTexture {
  const key = 'chalkboard-v2';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 1536;
  c.height = 768;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#212925';
  ctx.fillRect(0, 0, 1536, 768);

  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = 'rgba(242, 239, 233, 0.032)';
    ctx.beginPath();
    ctx.ellipse(120 + i * 105, 190 + ((i * 73) % 380), 95, 34, (i % 5) * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  let s = 91;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
  for (let i = 0; i < 3600; i++) {
    const x = rand() * 1536;
    const y = Math.pow(rand(), 0.72) * 768;
    ctx.fillStyle = `rgba(242, 239, 233, ${(0.018 + rand() * 0.05).toFixed(3)})`;
    ctx.fillRect(x, y, 1.8, 1.8);
  }

  ctx.strokeStyle = 'rgba(242, 239, 233, 0.14)';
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
    drawChalkLine(title, x, 102, 'rgba(216, 162, 74, 0.92)', '400 44px "Instrument Serif", Georgia, serif', -0.12);
    ctx.strokeStyle = 'rgba(216, 162, 74, 0.48)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x, 118);
    ctx.lineTo(x + 390, 119);
    ctx.stroke();

    lines.forEach((ln, idx) => {
      const jit = idx % 2 === 0 ? 0.14 : -0.14;
      drawChalkLine(ln, x, 186 + idx * 64, 'rgba(242, 239, 233, 0.88)', '500 24px "JetBrains Mono", monospace', jit);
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
  ctx.strokeStyle = 'rgba(242, 239, 233, 0.62)';
  ctx.lineWidth = 2.5;
  [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]].forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[a][0], nodes[a][1]);
    ctx.lineTo(nodes[b][0], nodes[b][1]);
    ctx.stroke();
  });
  ctx.fillStyle = 'rgba(216, 162, 74, 0.9)';
  nodes.forEach(([nx, ny]) => {
    ctx.beginPath();
    ctx.arc(nx, ny, 7, 0, Math.PI * 2);
    ctx.fill();
  });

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
  ctx.font = '500 13px "JetBrains Mono", monospace';
  if (kind === 'plotter') {
    ctx.fillText('RESIDUALS VS FITTED // PRCA-24', 36, 36);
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
    ctx.fillText('N(0,1) DENSITY & REGRESSION // WISCURDS', 36, 36);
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
  ctx.font = '500 58px "JetBrains Mono", monospace';
  ctx.fillText(title.toUpperCase().slice(0, 16), 36, 112);

  ctx.fillStyle = '#a8782d';
  ctx.fillRect(36, 138, 696, 4);

  ctx.fillStyle = '#262624';
  ctx.font = '500 38px "JetBrains Mono", monospace';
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
    ctx.font = '500 30px "JetBrains Mono", monospace';
    ctx.fillText('IN DEVELOPMENT', 36, 362);
  }
  return finalizeTex(key, c);
}

// Section 5 + 1: Legible cloth spine with cream vertical JetBrains Mono lettering (#e8e2d4) directly on cloth (no blank beige rectangles)
export function makeSpineLabelTexture(indexNum: number, title: string, bgColor: string): THREE.CanvasTexture {
  const key = `spine-v3-${indexNum}-${title}-${bgColor}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 1024);

  // Subtle top/bottom cloth binding rules
  ctx.fillStyle = 'rgba(232, 226, 212, 0.35)';
  ctx.fillRect(28, 52, 456, 8);
  ctx.fillRect(28, 964, 456, 8);

  // Top catalog number in cream mono
  ctx.fillStyle = '#e8e2d4';
  ctx.font = '500 34px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(indexNum).padStart(2, '0'), 256, 104);

  // Vertical crisp book title in cream JetBrains Mono (#e8e2d4)
  ctx.save();
  ctx.translate(256, 540);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#e8e2d4';
  ctx.font = '500 44px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(title.toUpperCase().slice(0, 18), 0, 0);
  ctx.restore();

  return finalizeTex(key, c);
}

// Section 5: Experience binder spine with legible JetBrains Mono Org + Role label
export function makeNotebookSpineTexture(indexNum: number, orgShort: string, roleTitle: string, bgColor: string): THREE.CanvasTexture {
  const key = `binder-v1-${indexNum}-${orgShort}-${bgColor}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 1024);

  ctx.fillStyle = 'rgba(242, 236, 220, 0.92)';
  ctx.fillRect(44, 110, 424, 796);
  ctx.strokeStyle = '#262624';
  ctx.lineWidth = 6;
  ctx.strokeRect(54, 120, 404, 776);

  ctx.save();
  ctx.translate(256, 508);
  ctx.rotate(-Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#141412';
  ctx.font = '700 42px "JetBrains Mono", monospace';
  ctx.fillText(`${String(indexNum).padStart(2, '0')} ${orgShort.toUpperCase().slice(0, 18)}`, 0, -24);
  ctx.fillStyle = '#4a4742';
  ctx.font = '500 28px "JetBrains Mono", monospace';
  ctx.fillText(roleTitle.toUpperCase().slice(0, 24), 0, 34);
  ctx.restore();

  return finalizeTex(key, c);
}

// Section 5: Individual clickable category plate on Server Rack (LANGUAGES 9 / FRAMEWORKS 10 / CLOUD+DATA 7 / DEV TOOLS 6)
export function makeRackPlateTexture(group: SkillGroup, isActive: boolean): THREE.CanvasTexture {
  const key = `rack-plate-${group.id}-${isActive ? 'act' : 'idle'}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 240;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = isActive ? '#221f1a' : '#262930';
  ctx.fillRect(0, 0, 768, 240);
  ctx.strokeStyle = isActive ? '#d8a24a' : 'rgba(242, 239, 233, 0.22)';
  ctx.lineWidth = isActive ? 6 : 3;
  ctx.strokeRect(8, 8, 752, 224);

  // Cream mono category badge
  ctx.fillStyle = isActive ? '#d8a24a' : '#f2ecdc';
  ctx.fillRect(32, 34, 340, 58);
  ctx.fillStyle = '#141412';
  ctx.font = '700 32px "JetBrains Mono", monospace';
  ctx.fillText(group.rackLabel, 50, 74);

  // Preview of included tools on plate
  ctx.fillStyle = '#c9c6c0';
  ctx.font = '500 24px "JetBrains Mono", monospace';
  const preview = group.items.slice(0, 4).join(' · ').toUpperCase();
  ctx.fillText(preview.slice(0, 32), 32, 146);
  const restCount = group.items.length > 4 ? `+${group.items.length - 4} MORE IN PANEL` : `${group.items.length} TOOLS TOTAL`;
  ctx.fillStyle = '#8a8782';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText(restCount, 32, 194);

  // Machined vent slits on right side
  ctx.fillStyle = '#121316';
  for (let v = 0; v < 5; v++) {
    ctx.fillRect(580 + v * 30, 40, 14, 156);
  }

  return finalizeTex(key, c);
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
  ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;
  lines.forEach((ln, i) => ctx.fillText(ln, 62, 244 + i * stepY));
  return finalizeTex(key, c);
}

// Med #12: Soft architectural window sky + campus horizon parallax instead of cartoon triangle mountain poster
export function makeWindowExteriorTexture(isDay: boolean, layer: 'sky' | 'horizon' = 'sky'): THREE.CanvasTexture {
  const key = `window-ext-v2-${isDay ? 'day' : 'night'}-${layer}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  if (layer === 'sky') {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    if (isDay) {
      grad.addColorStop(0, '#7898b8');
      grad.addColorStop(0.55, '#b6cade');
      grad.addColorStop(1, '#dce3e8');
    } else {
      grad.addColorStop(0, '#071122');
      grad.addColorStop(0.65, '#132744');
      grad.addColorStop(1, '#2d3f54');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);

    if (!isDay) {
      ctx.fillStyle = 'rgba(242, 239, 233, 0.55)';
      for (let i = 0; i < 36; i++) {
        ctx.fillRect((i * 113) % 490, (i * 61) % 240, 1.5, 1.5);
      }
      const mg = ctx.createRadialGradient(365, 118, 12, 365, 118, 68);
      mg.addColorStop(0, 'rgba(242, 236, 220, 0.9)');
      mg.addColorStop(0.35, 'rgba(242, 236, 220, 0.25)');
      mg.addColorStop(1, 'rgba(242, 236, 220, 0)');
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.arc(365, 118, 68, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const sg = ctx.createRadialGradient(370, 108, 16, 370, 108, 150);
      sg.addColorStop(0, 'rgba(255, 250, 234, 0.9)');
      sg.addColorStop(0.45, 'rgba(255, 244, 214, 0.35)');
      sg.addColorStop(1, 'rgba(255, 244, 214, 0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(370, 108, 150, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Distant subtle architectural silhouette + oak tree crown masses (no sharp triangle poster)
    ctx.clearRect(0, 0, 512, 512);
    ctx.fillStyle = isDay ? '#566473' : '#0f1b2c';
    ctx.fillRect(0, 392, 512, 120);
    // Low lab hall roof blocks
    ctx.fillRect(28, 344, 110, 52);
    ctx.fillRect(160, 360, 74, 38);
    ctx.fillRect(360, 336, 122, 60);
    // Organic rounded tree canopy border
    ctx.fillStyle = isDay ? '#3c4b42' : '#0a1320';
    for (let cx = 20; cx < 520; cx += 48) {
      const r = 28 + ((cx * 17) % 16);
      ctx.beginPath();
      ctx.arc(cx, 398, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillRect(0, 410, 512, 102);
  }

  return finalizeTex(key, c);
}

export function makeClockFaceTexture(date: Date): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#e8e0cc';
  ctx.beginPath();
  ctx.arc(128, 128, 124, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#17181a';
  ctx.lineWidth = 4;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(128 + Math.sin(a) * 96, 128 - Math.cos(a) * 96);
    ctx.lineTo(128 + Math.sin(a) * 110, 128 - Math.cos(a) * 110);
    ctx.stroke();
  }

  const hrs = (date.getHours() % 12) + date.getMinutes() / 60;
  const mins = date.getMinutes();

  const drawHand = (ang: number, len: number, width: number) => {
    ctx.save();
    ctx.translate(128, 128);
    ctx.rotate(ang);
    ctx.strokeStyle = '#17181a';
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.lineTo(0, -len);
    ctx.stroke();
    ctx.restore();
  };

  drawHand((hrs / 12) * Math.PI * 2, 66, 6);
  drawHand((mins / 60) * Math.PI * 2, 92, 4);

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
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillStyle = '#4a4742';
  ctx.fillText('CS · STATS · MATH | DEC 2027', 40, 134);
  ctx.fillRect(40, 156, 432, 4);

  ['EDUCATION', 'EXPERIENCE', 'PROJECTS', 'SKILLS'].forEach((hdr, i) => {
    const y = 216 + i * 110;
    ctx.fillStyle = '#141412';
    ctx.font = '500 22px "JetBrains Mono", monospace';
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
