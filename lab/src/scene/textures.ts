import * as THREE from 'three';

export function makeChalkboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#14221b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle chalk dust texture
  ctx.fillStyle = 'rgba(244, 243, 239, 0.03)';
  for (let i = 0; i < 600; i++) {
    ctx.fillRect((i * 73) % 1024, (i * 137) % 640, 2, 2);
  }

  ctx.strokeStyle = 'rgba(244, 243, 239, 0.2)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(340, 40);
  ctx.lineTo(340, 600);
  ctx.moveTo(680, 40);
  ctx.lineTo(680, 600);
  ctx.stroke();

  const drawBlock = (x: number, title: string, lines: string[]) => {
    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 26px monospace';
    ctx.fillText(title, x, 75);

    ctx.fillStyle = 'rgba(244, 243, 239, 0.88)';
    ctx.font = '22px monospace';
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, x, 130 + idx * 44);
    });
  };

  drawBlock(34, 'LINEAR ALGEBRA', [
    'A = Q Λ Q⁻¹',
    'Av_i = λ_i v_i',
    'Jacobi rotations',
    'Horn parallel test',
    'Promax (κ = 4)',
  ]);

  drawBlock(366, 'PROBABILITY', [
    'P(A|B) = P(B|A)P(A)/P(B)',
    'E[X] = Σ x · p(x)',
    'Var(X) = E[X²] - E[X]²',
    'W_1(P, Q) transport',
  ]);

  drawBlock(706, 'DISCRETE MATH', [
    'G = (V, E)',
    'Induction:',
    '  P(0) ∧ (P(k)→P(k+1))',
    '  ⇒ ∀n ∈ ℕ, P(n)',
  ]);

  // Small graph sketch in discrete math column
  const nodes: [number, number][] = [
    [760, 420],
    [870, 390],
    [940, 470],
    [810, 530],
  ];
  ctx.strokeStyle = 'rgba(244, 243, 239, 0.65)';
  ctx.lineWidth = 2.5;
  [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]].forEach(([a, b]) => {
    ctx.beginPath();
    ctx.moveTo(nodes[a][0], nodes[a][1]);
    ctx.lineTo(nodes[b][0], nodes[b][1]);
    ctx.stroke();
  });
  ctx.fillStyle = '#f4f3ef';
  nodes.forEach(([nx, ny]) => {
    ctx.beginPath();
    ctx.arc(nx, ny, 7, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeStatsPlotTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#ebe6da';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#181b20';
  ctx.font = 'bold 26px monospace';
  ctx.fillText('STATISTICS // APPLIED MODELING', 40, 58);
  ctx.font = '18px monospace';
  ctx.fillStyle = '#475569';
  ctx.fillText('133,000+ data cells · 66+ datasets', 40, 92);

  // Top panel: Normal distribution curve N(0, 1)
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 130, 672, 360);
  ctx.beginPath();
  for (let px = 0; px <= 620; px += 4) {
    const z = ((px / 620) * 6) - 3;
    const yVal = Math.exp(-0.5 * z * z);
    const sx = 74 + px;
    const sy = 455 - yVal * 270;
    if (px === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.strokeStyle = '#0f766e';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.font = '16px monospace';
  ctx.fillText('f(z) = (1/√2π) exp(-z²/2)', 74, 165);

  // Bottom panel: Residual-vs-fitted scatter plot
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 540, 672, 420);
  ctx.beginPath();
  ctx.moveTo(48, 750);
  ctx.lineTo(720, 750);
  ctx.strokeStyle = '#cbd5e1';
  ctx.setLineDash([8, 6]);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = '#0f766e';
  for (let i = 0; i < 64; i++) {
    const fx = 80 + ((i * 37) % 600);
    const res = Math.sin(i * 1.9) * 90 + Math.cos(i * 3.1) * 40;
    ctx.beginPath();
    ctx.arc(fx, 750 + res, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = '#1e293b';
  ctx.font = '16px monospace';
  ctx.fillText('Residuals vs. Fitted (PRCA-24)', 74, 575);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeFrameTexture(title: string, lines: string[], accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e7e3d8';
  ctx.fillRect(0, 0, 512, 640);

  ctx.strokeStyle = '#252932';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, 464, 592);

  ctx.fillStyle = accent;
  ctx.fillRect(48, 62, 120, 6);

  ctx.fillStyle = '#111317';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText(title, 48, 122);

  ctx.fillStyle = '#334155';
  ctx.font = '20px monospace';
  lines.forEach((ln, i) => {
    ctx.fillText(ln, 48, 185 + i * 44);
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeRackTexture(labels: string[]): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#161920';
  ctx.fillRect(0, 0, 512, 768);

  labels.forEach((lbl, idx) => {
    const y = 52 + idx * 136;
    ctx.fillStyle = '#20242e';
    ctx.fillRect(28, y, 456, 108);
    ctx.strokeStyle = 'rgba(244, 243, 239, 0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(28, y, 456, 108);

    ctx.fillStyle = '#f4f3ef';
    ctx.font = 'bold 32px monospace';
    ctx.fillText(lbl, 56, y + 64);

    // Vent slots on right
    ctx.fillStyle = '#0c0e12';
    for (let v = 0; v < 4; v++) {
      ctx.fillRect(360 + v * 22, y + 32, 10, 44);
    }
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function makeWoodTexture(baseHex = '#2a241e'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.14)';
  for (let y = 0; y < 256; y += 6) {
    ctx.fillRect(0, y, 256, 2);
  }
  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  for (let y = 2; y < 256; y += 11) {
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

export function makeContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}
