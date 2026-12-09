import * as THREE from 'three';

const CACHE = new Map<string, THREE.CanvasTexture>();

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

// Section 7: Walnut floor (staggered hardwood planks, continuous subtle grain, no repetitive tick-marks)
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

      // Long grain streaks across entire plank length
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

      // Subtle thin cross joint between planks
      if (cursor > 0) {
        ctx.fillStyle = 'rgba(24, 14, 8, 0.42)';
        ctx.fillRect(cursor, y, 1.5, plankH);
      }
      cursor += segW;
    }
    // Thin horizontal plank groove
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

// Section 7: Wall plaster (#cfc4ae, fine noise +/-3%, subtle vertical streaks)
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
  for (let i = 0; i < 6500; i++) {
    const x = rand() * 1024;
    const y = rand() * 1024;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(40,30,20,0.03)';
    ctx.fillRect(x, y, 3, 3);
  }
  for (let x = 0; x < 1024; x += 28) {
    ctx.fillStyle = 'rgba(60, 48, 36, 0.018)';
    ctx.fillRect(x, 0, 8, 1024);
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

// Section 7 + 8: Chalkboard (base #232b28, dust noise, smudge ellipses, jittered chalk)
export function makeChalkboardTexture(): THREE.CanvasTexture {
  const key = 'chalkboard';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#232b28';
  ctx.fillRect(0, 0, 1024, 512);

  // Erased smudge ellipses
  for (let i = 0; i < 12; i++) {
    ctx.fillStyle = 'rgba(244, 243, 239, 0.035)';
    ctx.beginPath();
    ctx.ellipse(90 + i * 78, 140 + ((i * 53) % 240), 75, 28, (i % 5) * 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dust specks (heavier near bottom tray)
  let s = 91;
  const rand = () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
  for (let i = 0; i < 2400; i++) {
    const x = rand() * 1024;
    const y = Math.pow(rand(), 0.72) * 512;
    ctx.fillStyle = `rgba(244, 243, 239, ${(0.02 + rand() * 0.06).toFixed(3)})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  ctx.strokeStyle = 'rgba(244, 243, 239, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(340, 32);
  ctx.lineTo(340, 480);
  ctx.moveTo(680, 32);
  ctx.lineTo(680, 480);
  ctx.stroke();

  const drawJitterLine = (text: string, x: number, y: number, color: string, font: string, angleJitter: number) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((angleJitter * Math.PI) / 180);
    ctx.fillStyle = color;
    ctx.font = font;
    ctx.fillText(text, 0, 0);
    ctx.restore();
  };

  const drawBlock = (x: number, title: string, lines: string[]) => {
    drawJitterLine(title, x, 66, 'rgba(245, 200, 110, 0.88)', 'bold 23px "Segoe Print", "Comic Sans MS", monospace', -0.35);
    ctx.strokeStyle = 'rgba(245, 200, 110, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, 76);
    ctx.lineTo(x + 250, 77);
    ctx.stroke();

    lines.forEach((ln, idx) => {
      const jit = ((idx % 2 === 0 ? 1 : -1) * 0.35);
      drawJitterLine(ln, x, 122 + idx * 42, 'rgba(244, 243, 239, 0.85)', '20px "Segoe Print", "Bradley Hand", monospace', jit);
    });
  };

  drawBlock(34, 'LINEAR ALGEBRA', [
    'A = Q Λ Q⁻¹',
    'Avᵢ = λᵢ vᵢ',
    'Jacobi rotations (EFA)',
    "Horn's Parallel Analysis",
    'Promax oblique rotation',
  ]);

  drawBlock(368, 'PROBABILITY', [
    'P(A|B) = P(B|A)P(A)/P(B)',
    'E[X] = Σ x · p(x)',
    'Var(X) = E[X²] − E[X]²',
    'W₁(P, Q) Wasserstein',
  ]);

  drawBlock(704, 'DISCRETE MATH', [
    'G = (V, E)',
    'Base: P(0)',
    'Step: P(k) → P(k+1)',
    '∴ ∀n ∈ ℕ, P(n)',
  ]);

  // Graph sketch in discrete column
  const nodes: [number, number][] = [[750, 355], [860, 330], [940, 405], [795, 445]];
  ctx.strokeStyle = 'rgba(244, 243, 239, 0.65)';
  ctx.lineWidth = 2;
  [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]].forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[a][0], nodes[a][1]);
    ctx.lineTo(nodes[b][0], nodes[b][1]);
    ctx.stroke();
  });
  ctx.fillStyle = 'rgba(244, 243, 239, 0.85)';
  nodes.forEach(([nx, ny]) => {
    ctx.beginPath();
    ctx.arc(nx, ny, 5.5, 0, Math.PI * 2);
    ctx.fill();
  });

  return finalizeTex(key, c);
}

// Section 7 + 8: Paper plots for Stats bench & plotter
export function makeStatsPlotTexture(kind: 'drafting' | 'plotter' = 'drafting'): THREE.CanvasTexture {
  const key = `stats-plot-${kind}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(0, 0, 512, 512);

  // Faint millimeter grid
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

  ctx.fillStyle = '#2b2b2b';
  ctx.font = 'bold 14px monospace';
  if (kind === 'plotter') {
    ctx.fillText('RESIDUALS vs FITTED // PRCA-24', 36, 36);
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
      ctx.fillStyle = i % 5 === 0 ? '#10b981' : '#2b2b2b';
      ctx.beginPath();
      ctx.arc(fx, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    ctx.fillText('N(0,1) DENSITY & REGRESSION // WISCURDS', 36, 36);
    // Top: Normal bell curve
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
    ctx.strokeStyle = '#0f766e';
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Bottom: Scatter + regression line
    ctx.strokeStyle = '#2b2b2b';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(36, 265, 440, 210);
    ctx.beginPath();
    ctx.moveTo(54, 448);
    ctx.lineTo(458, 294);
    ctx.strokeStyle = '#0f766e';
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
  const key = `placard-${title}-${metric}-${inDev}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = 'rgba(24, 24, 28, 0.25)';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 492, 236);

  ctx.fillStyle = '#18181b';
  ctx.font = 'bold 34px monospace';
  ctx.fillText(title.toUpperCase(), 28, 76);

  ctx.fillStyle = 'rgba(24, 24, 28, 0.3)';
  ctx.fillRect(28, 98, 456, 2);

  ctx.fillStyle = '#334155';
  ctx.font = '24px monospace';
  ctx.fillText(metric, 28, 150);

  if (inDev) {
    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 20px monospace';
    ctx.fillText('IN DEVELOPMENT', 28, 206);
  }
  return finalizeTex(key, c);
}

export function makeSpineLabelTexture(text: string, bgColor: string, textColor = '#f2ecdc'): THREE.CanvasTexture {
  const key = `spine-${text}-${bgColor}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 256, 512);

  // Raised band lines
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.fillRect(0, 42, 256, 8);
  ctx.fillRect(0, 462, 256, 8);

  // Cream label strip
  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(28, 86, 200, 340);
  ctx.strokeStyle = 'rgba(24, 24, 28, 0.35)';
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 94, 184, 324);

  ctx.save();
  ctx.translate(128, 256);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#18181b';
  ctx.font = 'bold 26px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text.slice(0, 22), 0, 0);
  ctx.restore();

  void textColor;
  return finalizeTex(key, c);
}

export function makeRackTexture(labels: string[]): THREE.CanvasTexture {
  const key = 'rack-face';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 1024;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#252930';
  ctx.fillRect(0, 0, 512, 1024);

  const count = labels.length;
  const slotH = Math.floor(960 / count);
  labels.forEach((lbl, idx) => {
    const y = 32 + idx * slotH;
    ctx.fillStyle = '#313640';
    ctx.fillRect(24, y, 464, slotH - 14);
    ctx.strokeStyle = 'rgba(244, 243, 239, 0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, y, 464, slotH - 14);

    // Mono label strip
    ctx.fillStyle = '#f2ecdc';
    ctx.fillRect(42, y + 18, 220, 34);
    ctx.fillStyle = '#18181b';
    ctx.font = 'bold 21px monospace';
    ctx.fillText(lbl, 52, y + 42);

    // Vent slits
    ctx.fillStyle = '#14171c';
    for (let v = 0; v < 5; v++) {
      ctx.fillRect(290 + v * 26, y + 16, 12, slotH - 48);
    }
  });
  return finalizeTex(key, c);
}

export function makeFrameTexture(title: string, lines: string[], accent: string): THREE.CanvasTexture {
  const key = `frame-${title}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 640;
  const ctx = c.getContext('2d')!;

  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(0, 0, 512, 640);
  ctx.strokeStyle = '#3a332a';
  ctx.lineWidth = 8;
  ctx.strokeRect(22, 22, 468, 596);
  ctx.fillStyle = accent;
  ctx.fillRect(46, 58, 110, 5);
  ctx.fillStyle = '#18181b';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText(title, 46, 112);
  ctx.fillStyle = '#334155';
  ctx.font = '20px monospace';
  lines.forEach((ln, i) => ctx.fillText(ln, 46, 174 + i * 44));
  return finalizeTex(key, c);
}

export function makeWindowExteriorTexture(isDay: boolean): THREE.CanvasTexture {
  const key = `window-ext-${isDay ? 'day' : 'night'}`;
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  if (isDay) {
    grad.addColorStop(0, '#93c5fd');
    grad.addColorStop(0.75, '#dbeafe');
    grad.addColorStop(1, '#f8fafc');
  } else {
    grad.addColorStop(0, '#0b1a33');
    grad.addColorStop(0.72, '#274b73');
    grad.addColorStop(1, '#b35c2e');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  if (!isDay) {
    // Stars
    ctx.fillStyle = 'rgba(244, 243, 239, 0.75)';
    for (let i = 0; i < 45; i++) {
      ctx.fillRect((i * 97) % 500, (i * 53) % 240, 2, 2);
    }
    // Moon disc with soft halo
    const mg = ctx.createRadialGradient(360, 120, 18, 360, 120, 72);
    mg.addColorStop(0, 'rgba(242, 236, 220, 0.95)');
    mg.addColorStop(0.35, 'rgba(242, 236, 220, 0.35)');
    mg.addColorStop(1, 'rgba(242, 236, 220, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.arc(360, 120, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f2ecdc';
    ctx.beginPath();
    ctx.arc(360, 120, 22, 0, Math.PI * 2);
    ctx.fill();
  }

  // Far mountain silhouette
  ctx.fillStyle = isDay ? '#64748b' : '#16283f';
  ctx.beginPath();
  ctx.moveTo(0, 410);
  ctx.lineTo(120, 320);
  ctx.lineTo(260, 385);
  ctx.lineTo(390, 310);
  ctx.lineTo(512, 370);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Near mountain silhouette
  ctx.fillStyle = isDay ? '#475569' : '#0e1c2e';
  ctx.beginPath();
  ctx.moveTo(0, 445);
  ctx.lineTo(180, 375);
  ctx.lineTo(320, 425);
  ctx.lineTo(512, 390);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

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
  const key = 'resume-clipboard';
  if (CACHE.has(key)) return CACHE.get(key)!;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 340;
  const ctx = c.getContext('2d')!;
  ctx.fillStyle = '#f2ecdc';
  ctx.fillRect(0, 0, 256, 340);

  ctx.fillStyle = '#18181b';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('Dhruv Kithany', 20, 48);
  ctx.font = '10px monospace';
  ctx.fillStyle = '#475569';
  ctx.fillText('CS · Statistics · Math', 20, 68);
  ctx.fillRect(20, 80, 216, 2);

  ['EDUCATION', 'EXPERIENCE', 'PROJECTS', 'SKILLS'].forEach((hdr, i) => {
    const y = 108 + i * 56;
    ctx.fillStyle = '#18181b';
    ctx.font = 'bold 11px monospace';
    ctx.fillText(hdr, 20, y);
    ctx.fillStyle = 'rgba(24,24,28,0.22)';
    ctx.fillRect(20, y + 10, 195, 4);
    ctx.fillRect(20, y + 20, 175, 4);
    ctx.fillRect(20, y + 30, 188, 4);
  });
  return finalizeTex(key, c);
}
