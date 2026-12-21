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

export function TerminalScreen({
  position = [-0.195, 0.21, 0],
  rotation = [0, -Math.PI / 2, 0],
  size = [0.34, 0.25],
}: {
  position?: [number, number, number];
  rotation?: [number, number, number];
  size?: [number, number];
}) {
  const activeObject = useLabStore((s) => s.activeObject);
  const cameraPreset = useLabStore((s) => s.cameraPreset);
  const seated = useLabStore((s) => s.seated);
  const entered = useLabStore((s) => s.entered);
  const setTerminalState = useLabStore((s) => s.setTerminalState);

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
    t.anisotropy = 4;
    return t;
  }, [canvas]);

  // Hydrate and persist CRT session state in Zustand store across navigation & back-forward history
  const storeSnap = useLabStore.getState();
  const stateRef = useRef({
    started: storeSnap.terminalStarted,
    done: storeSnap.terminalDone,
    typedChars: storeSnap.terminalTypedChars,
    scrollOffset: storeSnap.terminalScrollOffset,
    blinkTimer: 0,
    input: storeSnap.terminalInput,
    extraLines: [...storeSnap.terminalExtraLines],
  });

  const totalChars = useMemo(
    () => fullBody.reduce((acc, l) => acc + l.length + 1, 0),
    [fullBody]
  );

  // Sync runtime CRT state back to Zustand store when updated or leaving terminal
  const persistTerminal = () => {
    const st = stateRef.current;
    setTerminalState({
      terminalStarted: st.started,
      terminalDone: st.done,
      terminalTypedChars: st.typedChars,
      terminalScrollOffset: st.scrollOffset,
      terminalInput: st.input,
      terminalExtraLines: [...st.extraLines],
    });
  };

  // Interactive shell commands when seated at terminal
  useEffect(() => {
    if (!seated) {
      persistTerminal();
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown' || e.key === 'ArrowLeft' || e.key === 'ArrowRight') return;
      const st = stateRef.current;
      if (!st.done) {
        st.typedChars = totalChars;
        st.done = true;
      }
      if (e.key === 'Backspace') {
        e.preventDefault();
        st.input = st.input.slice(0, -1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        const cmd = st.input.trim();
        st.extraLines.push(`dhruv@uw-madison ~ % ${cmd}`);
        if (cmd === 'help') {
          st.extraLines.push(...wrapText('Commands: help, cat about.txt, ls, whoami, skills, clear', 40));
        } else if (cmd === 'whoami') {
          st.extraLines.push(...wrapText('dhruv kithany — cs / stats / math @ uw-madison (dec 2027)', 40));
        } else if (cmd === 'ls') {
          st.extraLines.push('about.txt  projects/  experience/  writing/');
        } else if (cmd === 'skills') {
          st.extraLines.push(...wrapText('Python, C/C++, Rust, TypeScript, PyTorch, Azure OpenAI', 40));
        } else if (cmd === 'cat about.txt') {
          st.extraLines.push(...wrapText(ABOUT.terminalIntro, 40));
        } else if (cmd === 'clear') {
          st.extraLines = [];
        } else if (cmd.length > 0) {
          st.extraLines.push(...wrapText(`zsh: command not found: ${cmd}`, 40));
        }
        st.input = '';
        if (st.extraLines.length > 10) {
          st.extraLines = st.extraLines.slice(-10);
        }
        st.scrollOffset = Math.min(200, st.extraLines.length * 24);
      } else if (e.key.length === 1) {
        e.preventDefault();
        if (st.input.length < 28) st.input += e.key;
      }
      persistTerminal();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      persistTerminal();
      window.removeEventListener('keydown', onKey);
    };
  }, [seated, totalChars]);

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
      st.typedChars = Math.min(totalChars, st.typedChars + delta * 95);
      if (st.typedChars >= totalChars) st.done = true;
    } else if (!st.started) {
      st.typedChars = 'dhruv@uw-madison ~ % '.length;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Warm off-white text on near-black CRT phosphor with subtle vignette (Section 8)
    const bg = ctx.createRadialGradient(320, 230, 80, 320, 230, 400);
    bg.addColorStop(0, '#0d1318');
    bg.addColorStop(1, '#050709');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = 'rgba(244, 243, 239, 0.025)';
    for (let y = 0; y < canvas.height; y += 4) {
      ctx.fillRect(0, y, canvas.width, 1);
    }

    ctx.font = '16px "Lucida Console", "Courier New", monospace';
    const linesToDraw = st.done
      ? [...fullBody.slice(0, -1), ...st.extraLines, `dhruv@uw-madison ~ % ${st.input}`]
      : fullBody;

    let remaining = st.done ? 99999 : Math.floor(st.typedChars);
    let y = 38 - st.scrollOffset;

    for (let i = 0; i < linesToDraw.length; i++) {
      const line = linesToDraw[i];
      if (remaining <= 0) break;
      const slice = line.slice(0, remaining);
      remaining -= line.length + 1;

      const isPrompt = line.startsWith('dhruv@uw-madison');
      ctx.fillStyle = isPrompt ? '#ffb454' : '#f4f3ef';
      ctx.fillText(slice, 22, y);

      if ((i === linesToDraw.length - 1 || remaining <= 0) && Math.floor(st.blinkTimer * 2) % 2 === 0) {
        const w = ctx.measureText(slice).width;
        ctx.fillStyle = '#f4f3ef';
        ctx.fillRect(24 + w, y - 14, 9, 17);
      }
      y += 25;
    }

    // Scrollbar hint
    ctx.fillStyle = 'rgba(244, 243, 239, 0.2)';
    ctx.fillRect(canvas.width - 10, 16 + (st.scrollOffset / 120) * 320, 4, 96);

    texture.needsUpdate = true;
  });

  return (
    <mesh position={position} rotation={rotation}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={texture} toneMapped={false} />
    </mesh>
  );
}
