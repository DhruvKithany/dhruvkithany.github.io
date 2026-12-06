import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { ABOUT } from '../content/about';
import { useLabStore } from '../store/useLabStore';

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxChars) {
      if (cur) lines.push(cur);
      cur = w;
    } else {
      cur = (cur + ' ' + w).trim();
    }
  }
  if (cur) lines.push(cur);
  return lines;
}

export function TerminalScreen() {
  const activeObject = useLabStore((s) => s.activeObject);
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const seated = useLabStore((s) => s.seated);
  const entered = useLabStore((s) => s.entered);

  const isFramed =
    entered &&
    (seated || activeObject === 'cs-terminal' || cameraPreset === 'cs');

  const fullBody = useMemo(() => {
    return [
      'dhruv@uw-madison ~ % cat about.txt',
      '',
      ...wrapText(ABOUT.terminalIntro, 38),
      '',
      ...wrapText(ABOUT.terminalNow, 38),
      '',
      'dhruv@uw-madison ~ % ',
    ];
  }, []);

  const canvas = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 640;
    c.height = 460;
    return c;
  }, []);

  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [canvas]);

  const stateRef = useRef({
    started: false,
    done: false,
    typedChars: 0,
    scrollOffset: 0,
    blinkTimer: 0,
  });

  const totalChars = useMemo(
    () => fullBody.reduce((acc, l) => acc + l.length + 1, 0),
    [fullBody]
  );

  useEffect(() => {
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isFramed && !stateRef.current.started) {
      stateRef.current.started = true;
      if (reduced) {
        stateRef.current.typedChars = totalChars;
        stateRef.current.done = true;
      }
    }
  }, [isFramed, totalChars]);

  // Allow wheel scrolling on terminal when framed
  useEffect(() => {
    if (!isFramed) return;
    const onWheel = (e: WheelEvent) => {
      if (seated || activeObject === 'cs-terminal') {
        stateRef.current.scrollOffset = THREE.MathUtils.clamp(
          stateRef.current.scrollOffset + Math.sign(e.deltaY) * 18,
          0,
          120
        );
      }
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    return () => window.removeEventListener('wheel', onWheel);
  }, [isFramed, seated, activeObject]);

  useFrame((_, delta) => {
    const st = stateRef.current;
    st.blinkTimer += delta;

    if (st.started && !st.done) {
      st.typedChars = Math.min(totalChars, st.typedChars + delta * 85);
      if (st.typedChars >= totalChars) {
        st.done = true;
      }
    } else if (!st.started) {
      // Idle prompt before first framing
      st.typedChars = 'dhruv@uw-madison ~ % '.length;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#081018';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle scanlines
    ctx.fillStyle = 'rgba(56, 189, 248, 0.03)';
    for (let y = 0; y < canvas.height; y += 4) {
      ctx.fillRect(0, y, canvas.width, 1);
    }

    ctx.font = '18px monospace';
    let remaining = Math.floor(st.typedChars);
    let y = 40 - st.scrollOffset;

    for (let i = 0; i < fullBody.length; i++) {
      const line = fullBody[i];
      if (remaining <= 0) break;
      const slice = line.slice(0, remaining);
      remaining -= line.length + 1;

      ctx.fillStyle = i === 0 || i === fullBody.length - 1 ? '#38bdf8' : '#e2e8f0';
      ctx.fillText(slice, 26, y);

      if (remaining <= 0 && Math.floor(st.blinkTimer * 2) % 2 === 0) {
        const w = ctx.measureText(slice).width;
        ctx.fillStyle = '#38bdf8';
        ctx.fillRect(28 + w, y - 15, 10, 18);
      }
      y += 28;
    }

    // Visible scrollbar hint
    ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
    ctx.fillRect(canvas.width - 10, 16 + (st.scrollOffset / 120) * 320, 4, 96);

    texture.needsUpdate = true;
  });

  return (
    <mesh position={[-0.1, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
      <planeGeometry args={[0.84, 0.6]} />
      <meshBasicMaterial map={texture} />
    </mesh>
  );
}
