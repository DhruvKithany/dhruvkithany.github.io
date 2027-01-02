/**
 * NEURAL SCROLL ENGINE // DHRUV KITHANY PORTFOLIO
 * High-performance, single-canvas, scroll-scrubbed neural trace.
 * Stabilized and trimmed: 0 layout thrashing, procedural visible spine, batched DOM writes,
 * safe layer isolation, and pure transform/opacity arrival reveals.
 */

(function () {
  'use strict';

  // -------------------------------------------------------------
  // 1. PALETTE & THEME
  // -------------------------------------------------------------
  const THEME = {
    bg: '#070709',
    coreWhite: '#F4F3EF',
    neutralRgb: { r: 142, g: 142, b: 142 }, // Pure neutral gray (0 chroma)
    neutralSolid: '#8E8E93',
    hairline: 'rgba(244, 243, 239, 0.12)',
    dormantNode: 'rgba(244, 243, 239, 0.28)'
  };

  const SECTIONS = {
    hero: { id: 'hero', name: 'Overview', color: '#e8e8e6', rgb: { r: 232, g: 232, b: 230 }, token: '--lobe-overview' },
    work: { id: 'work', name: 'Projects', color: '#c89b5c', rgb: { r: 200, g: 155, b: 92 }, token: '--accent-work' },
    experience: { id: 'experience', name: 'Experience', color: '#6d9bc3', rgb: { r: 109, g: 155, b: 195 }, token: '--accent-exp' },
    education: { id: 'education', name: 'Education', color: '#6aa383', rgb: { r: 106, g: 163, b: 131 }, token: '--accent-bg' },
    skills: { id: 'skills', name: 'Skills', color: '#6d9bc3', rgb: { r: 109, g: 155, b: 195 }, token: '--accent-exp' },
    writing: { id: 'writing', name: 'Writing', color: '#a18ec2', rgb: { r: 161, g: 142, b: 194 }, token: '--accent-writing' },
    contact: { id: 'contact', name: 'Contact', color: '#6ba6a8', rgb: { r: 107, g: 166, b: 168 }, token: '--accent-contact' }
  };

  function normalizeSectionKey(key) {
    if (!key) return 'hero';
    const k = String(key).toLowerCase();
    if (k === 'compute' || k === 'motor' || k === 'work' || k === 'projects') return 'work';
    if (k === 'executive' || k === 'experience') return 'experience';
    if (k === 'associative' || k === 'sensory' || k === 'education') return 'education';
    if (k === 'skills') return 'skills';
    if (k === 'limbic' || k === 'writing') return 'writing';
    if (k === 'contact') return 'contact';
    if (k === 'global' || k === 'hero') return 'hero';
    return SECTIONS[k] ? k : 'hero';
  }

  function getSectionData(key) {
    const norm = normalizeSectionKey(key);
    return SECTIONS[norm] || SECTIONS.hero;
  }

  function mixRgb(c1, c2, t) {
    const cl = Math.max(0, Math.min(1, t));
    const r = Math.round(c1.r * (1 - cl) + c2.r * cl);
    const g = Math.round(c1.g * (1 - cl) + c2.g * cl);
    const b = Math.round(c1.b * (1 - cl) + c2.b * cl);
    return `rgb(${r}, ${g}, ${b})`;
  }

  // -------------------------------------------------------------
  // 2. CANVAS & RESIZE HYGIENE
  // -------------------------------------------------------------
  const canvas = document.getElementById('neural-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  function fillCanvasBg() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    THEME.bg = isLight ? '#ffffff' : '#0b0d10';
    THEME.coreWhite = isLight ? '#111111' : '#e8e8e6';
    THEME.neutralRgb = isLight ? { r: 95, g: 95, b: 95 } : { r: 142, g: 142, b: 142 };
    SECTIONS.hero.rgb = isLight ? { r: 17, g: 17, b: 17 } : { r: 232, g: 232, b: 230 };
    SECTIONS.work.rgb = isLight ? { r: 138, g: 97, b: 36 } : { r: 200, g: 155, b: 92 };
    SECTIONS.experience.rgb = isLight ? { r: 46, g: 93, b: 136 } : { r: 109, g: 155, b: 195 };
    SECTIONS.skills.rgb = SECTIONS.experience.rgb;
    SECTIONS.education.rgb = isLight ? { r: 47, g: 107, b: 75 } : { r: 106, g: 163, b: 131 };
    SECTIONS.writing.rgb = isLight ? { r: 93, g: 73, b: 130 } : { r: 161, g: 142, b: 194 };
    SECTIONS.contact.rgb = isLight ? { r: 43, g: 107, b: 110 } : { r: 107, g: 166, b: 168 };
    ctx.fillStyle = THEME.bg;
    ctx.fillRect(0, 0, width, height);
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let totalDocHeight = 0;
  let trunkScreenX = 140;

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let prefersReducedMotion = motionQuery.matches;
  if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', (e) => {
      prefersReducedMotion = e.matches;
      if (prefersReducedMotion) {
        renderStaticFrame();
      } else if (isPageVisible) {
        lastTime = performance.now();
        requestAnimationFrame(render);
      }
    });
  // Listen for global reduce motion toggle
  window.addEventListener('reducemotionchange', (e) => {
    prefersReducedMotion = e.detail.reduceMotion || motionQuery.matches;
    if (prefersReducedMotion) {
      renderStaticFrame();
    } else if (isPageVisible) {
      lastTime = performance.now();
      requestAnimationFrame(renderLoop);
    }
  });

  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    measureTrunkPosition();
    measureAnchors();
    measureSectionBounds();
  }

  function measureTrunkPosition() {
    const lane = document.querySelector('.neural-trunk-lane');
    if (lane && window.getComputedStyle(lane).display !== 'none') {
      const rect = lane.getBoundingClientRect();
      trunkScreenX = Math.round(rect.left + rect.width * 0.86);
    } else {
      trunkScreenX = 18;
    }
  }

  // -------------------------------------------------------------
  // STAT COUNTERS & TABULAR FIGURES VIA --reach (PHASE 6)
  // -------------------------------------------------------------
  function initStatCounters() {
    const cards = document.querySelectorAll('.role-entry, .system-spread');
    cards.forEach(card => {
      const statEls = card.querySelectorAll('.stat-row strong, .role-telemetry strong');
      statEls.forEach(el => {
        if (el.hasAttribute('data-stat-target')) return;
        const text = el.textContent.trim();
        const match = text.match(/^([^0-9]*)([\d,]+(?:\.\d+)?)(.*)$/);
        if (match) {
          const prefix = match[1];
          const rawNum = match[2];
          const suffix = match[3];
          const numVal = parseFloat(rawNum.replace(/,/g, ''));
          if (!isNaN(numVal)) {
            el.setAttribute('data-stat-target', text);
            el.setAttribute('data-stat-num', numVal.toString());
            el.setAttribute('data-stat-prefix', prefix);
            el.setAttribute('data-stat-suffix', suffix);
            el.setAttribute('data-stat-has-comma', rawNum.includes(',') ? 'true' : 'false');
            el.setAttribute('data-stat-decimals', rawNum.includes('.') ? String(rawNum.split('.')[1].length) : '0');
          }
        }
      });
    });
  }

  function updateCardStats(card, reach) {
    if (!card) return;
    const statEls = card.querySelectorAll('strong[data-stat-target]');
    if (reach >= 0.95 || card.getAttribute('data-reached') === 'true') {
      statEls.forEach(el => {
        const targetText = el.getAttribute('data-stat-target');
        if (el.textContent !== targetText) {
          el.textContent = targetText;
        }
      });
      return;
    }

    statEls.forEach(el => {
      const numTarget = parseFloat(el.getAttribute('data-stat-num'));
      const prefix = el.getAttribute('data-stat-prefix') || '';
      const suffix = el.getAttribute('data-stat-suffix') || '';
      const hasComma = el.getAttribute('data-stat-has-comma') === 'true';
      const decimals = parseInt(el.getAttribute('data-stat-decimals') || '0', 10);

      const curVal = numTarget * reach;
      let formattedNum = decimals > 0 ? curVal.toFixed(decimals) : Math.round(curVal);
      if (hasComma) {
        formattedNum = Number(formattedNum).toLocaleString();
      }
      const newText = prefix + formattedNum + suffix;
      if (el.textContent !== newText) {
        el.textContent = newText;
      }
    });
  }

  // -------------------------------------------------------------
  // 3. ANCHOR MANAGEMENT (UPDATE IN-PLACE, NO WIPING)
  // -------------------------------------------------------------
  const domAnchors = [];
  const anchorMap = new Map(); // id -> anchor object

  function measureAnchors() {
    initStatCounters();
    const scroll = window.scrollY;
    totalDocHeight = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
      window.innerHeight
    );

    const els = document.querySelectorAll('.neural-anchor');
    els.forEach((el, idx) => {
      const id = el.getAttribute('data-node-id') || `anchor-${idx}`;
      const section = el.getAttribute('data-section') || el.getAttribute('data-section') || 'executive';
      const date = el.getAttribute('data-date') || '';
      const rect = el.getBoundingClientRect();
      const parent = el.closest('.role-entry, .system-spread, .writing-row, .hero-section, .section-wrap');

      let entryLeft = rect.left;
      let entryRight = rect.left + 500;
      let entryWidth = 500;
      let entryBottom = rect.top + scroll + 300;

      if (parent) {
        const pr = parent.getBoundingClientRect();
        entryLeft = pr.left;
        entryRight = pr.right;
        entryWidth = pr.width;
        entryBottom = pr.top + scroll + pr.height;
      }

      const worldX = rect.left + rect.width * 0.5;
      const worldY = rect.top + scroll + rect.height * 0.5;

      if (anchorMap.has(id)) {
        // UPDATE existing object in place without resetting dynamic scroll state
        const a = anchorMap.get(id);
        a.section = section;
        a.date = date;
        a.el = el;
        a.parent = parent;
        a.worldX = worldX;
        a.worldY = worldY;
        a.entryLeft = entryLeft;
        a.entryRight = entryRight;
        a.entryWidth = entryWidth;
        a.entryBottom = entryBottom;
        a.color = getSectionData(section).color;
        a.glow = getSectionData(section).glow;
      } else {
        // Create new anchor object
        const newAnchor = {
          id,
          section,
          el,
          parent,
          date,
          worldX,
          worldY,
          targetWidth: rect.width,
          entryLeft,
          entryRight,
          entryWidth,
          entryBottom,
          color: getSectionData(section).color,
          glow: getSectionData(section).glow,
          activation: 0,
          reach: 0,
          branchGrowth: 0,
          branchProgress: 0,
          prevReach: 0,
          prevReached: false,
          pulses: []
        };
        anchorMap.set(id, newAnchor);
        domAnchors.push(newAnchor);
      }

      // Generate deterministic polyline branch (regenerated only on remeasure)
      const trunkY = worldY - 24;
      const srcX = trunkScreenX + Math.sin(trunkY * 0.0035) * 6;
      const anchorObj = anchorMap.get(id);
      anchorObj.branchData = generateBranchPolyline(id, { x: srcX, y: trunkY }, { x: worldX, y: worldY });
    });

    domAnchors.sort((a, b) => a.worldY - b.worldY);
  }


  // -------------------------------------------------------------
  // 3B. SECTION BOUNDS & SCROLL-DRIVEN ACTIVATION (PHASE 3)
  // -------------------------------------------------------------
  const trackedSectionIds = ['hero', 'work', 'experience', 'education', 'skills', 'writing', 'contact'];
  const sectionBounds = [];
  let currentActivations = {};

  function measureSectionBounds() {
    sectionBounds.length = 0;
    const scroll = window.scrollY;
    for (let i = 0; i < trackedSectionIds.length; i++) {
      const id = trackedSectionIds[i];
      const el = document.getElementById(id);
      if (el) {
        const r = el.getBoundingClientRect();
        const headingEl = el.querySelector('.section-title') || el;
        const hr = headingEl.getBoundingClientRect();
        sectionBounds.push({
          id,
          el,
          worldTop: r.top + scroll,
          worldBottom: r.bottom + scroll,
          worldHeadingY: hr.top + scroll + hr.height * 0.5,
          height: r.height,
          data: SECTIONS[id] || SECTIONS.hero
        });
      }
    }
  }

  function getSectionAtWorldY(wy) {
    for (let i = 0; i < sectionBounds.length; i++) {
      const s = sectionBounds[i];
      if (wy >= s.worldTop && wy <= s.worldBottom) {
        return s.id;
      }
    }
    if (sectionBounds.length > 0) {
      if (wy < sectionBounds[0].worldTop) return sectionBounds[0].id;
      for (let i = 0; i < sectionBounds.length - 1; i++) {
        if (wy >= sectionBounds[i].worldTop && wy < sectionBounds[i + 1].worldTop) {
          return sectionBounds[i].id;
        }
      }
      return sectionBounds[sectionBounds.length - 1].id;
    }
    return 'hero';
  }

  function computeSectionActivations(scroll) {
    const H = height || window.innerHeight;
    const focusY = 0.45 * H;

    const rawActivations = [];
    for (let i = 0; i < sectionBounds.length; i++) {
      const sec = sectionBounds[i];
      const headingScreenY = sec.worldHeadingY - scroll;
      const dist = Math.abs(headingScreenY - focusY);
      const u = Math.max(0, 1.0 - (dist / (0.45 * H)));
      // smoothstep
      const rawA = u * u * (3.0 - 2.0 * u);
      rawActivations.push({ id: sec.id, rawA, dist, index: i });
    }

    // Find section with maximum activation
    let maxIdx = 0;
    let maxVal = -1;
    for (let i = 0; i < rawActivations.length; i++) {
      if (rawActivations[i].rawA > maxVal) {
        maxVal = rawActivations[i].rawA;
        maxIdx = i;
      }
    }

    const activations = {};
    const dominant = rawActivations[maxIdx];
    const dominantA = dominant ? dominant.rawA : 0;

    for (let i = 0; i < rawActivations.length; i++) {
      const item = rawActivations[i];
      if (i === maxIdx) {
        activations[item.id] = dominantA;
      } else {
        // Hysteresis: ensure no other section has a > 0.5 at any time
        const maxAllowed = Math.min(0.20, Math.max(0, 1.0 - dominantA) * 0.20);
        activations[item.id] = Math.min(item.rawA, maxAllowed);
      }
    }

    return activations;
  }

  let lastReplacedHash = window.location.hash ? window.location.hash.slice(1) : '';
  const initialHash = lastReplacedHash;
  let allowHashSync = !initialHash;
  if (initialHash) {
    const unlockHashSync = function () { allowHashSync = true; };
    window.addEventListener('wheel', unlockHashSync, { passive: true, once: true });
    window.addEventListener('touchmove', unlockHashSync, { passive: true, once: true });
    window.addEventListener('keydown', unlockHashSync, { passive: true, once: true });
    window.addEventListener('mousedown', unlockHashSync, { passive: true, once: true });
  }

  function updateActivations(scroll) {
    currentActivations = computeSectionActivations(scroll);
    for (let i = 0; i < sectionBounds.length; i++) {
      const sec = sectionBounds[i];
      const a = currentActivations[sec.id] || 0;
      const isActive = a > 0.5;
      if (sec.el) {
        const curActive = sec.el.getAttribute('data-active') === 'true';
        if (isActive !== curActive) {
          pendingDomUpdates.push({
            type: 'attr',
            el: sec.el,
            name: 'data-active',
            val: isActive ? 'true' : 'false'
          });
        }
        pendingDomUpdates.push({
          type: 'style',
          el: sec.el,
          name: '--section-activation',
          val: a.toFixed(3)
        });
      }
    }
    const activeKey = getActiveSectionKey();
    if (allowHashSync && activeKey !== lastReplacedHash && window.history && window.history.replaceState) {
      lastReplacedHash = activeKey;
      const targetUrl = activeKey === 'hero'
        ? (window.location.pathname + window.location.search)
        : ('#' + activeKey);
      window.history.replaceState(null, '', targetUrl);
    }
  }

  function getActiveSectionKey() {
    let maxA = 0;
    let bestKey = 'hero';
    for (const key in currentActivations) {
      if (currentActivations[key] > maxA) {
        maxA = currentActivations[key];
        bestKey = key;
      }
    }
    return bestKey;
  }



  // -------------------------------------------------------------
  // 5. PROCEDURAL SPINAL HIGHWAY & DATE STAMPS (NO FIXED ARRAY)
  // -------------------------------------------------------------
// getSectionAtWorldY defined in section 3B above

  function drawProceduralSpineWithDates(timeSec) {
    const startY = Math.max(0, Math.floor((camY - 300) / 40) * 40);
    const endY = Math.ceil((camY + height + 300) / 40) * 40;

    // 1. Dynamic Section-Colored Sheath & Core Filament Segments
    for (let wy = startY; wy < endY; wy += 40) {
      const wyNext = wy + 40;
      const sy1 = wy - camY;
      const sy2 = wyNext - camY;
      const wave1 = Math.sin(wy * 0.0035) * 6;
      const wave2 = Math.sin(wyNext * 0.0035) * 6;
      const x1 = trunkScreenX + wave1;
      const x2 = trunkScreenX + wave2;

      const secKey = getSectionAtWorldY(wy);
      const sec = SECTIONS[secKey] || SECTIONS.hero;
      const a = currentActivations[secKey] || 0;
      const segColor = mixRgb(THEME.neutralRgb, sec.rgb, a);

      // Outer Glowing Sheath in gated color
      ctx.beginPath();
      ctx.moveTo(x1, sy1);
      ctx.lineTo(x2, sy2);
      ctx.strokeStyle = segColor;
      ctx.lineWidth = 1.4 + 2.8 * a;
      ctx.globalAlpha = 0.10 + 0.35 * a;
      ctx.stroke();

      // High-Voltage Core
      ctx.beginPath();
      ctx.moveTo(x1, sy1);
      ctx.lineTo(x2, sy2);
      ctx.strokeStyle = a > 0.85 ? THEME.coreWhite : segColor;
      ctx.lineWidth = 1.0 + 0.6 * a;
      ctx.globalAlpha = 0.35 + 0.60 * a;
      ctx.stroke();
    }

    // 2. Spinal Nodes with Glowing Section Colors
    for (let wy = startY; wy <= endY; wy += 80) {
      const sy = wy - camY;
      if (sy < -40 || sy > height + 40) continue;

      const wave = Math.sin(wy * 0.0035) * 6;
      const x = trunkScreenX + wave;
      const isActive = Math.abs(wy - traceWorldY) < 140;
      const secKey = getSectionAtWorldY(wy);
      const sec = SECTIONS[secKey] || SECTIONS.hero;
      const a = currentActivations[secKey] || 0;
      const nodeColor = mixRgb(THEME.neutralRgb, sec.rgb, a);

      // Halo
      ctx.beginPath();
      ctx.arc(x, sy, isActive ? (5.0 + 2.0 * a) : (3.5 + 2.0 * a), 0, Math.PI * 2);
      ctx.fillStyle = nodeColor;
      ctx.globalAlpha = isActive ? (0.25 + 0.25 * a) : (0.10 + 0.20 * a);
      ctx.fill();

      // Core dot
      ctx.beginPath();
      ctx.arc(x, sy, isActive ? 4.0 : (2.0 + 1.5 * a), 0, Math.PI * 2);
      ctx.fillStyle = isActive ? THEME.coreWhite : nodeColor;
      ctx.globalAlpha = isActive ? 1.0 : (0.45 + 0.50 * a);
      ctx.fill();
    }

    // 4. Date Stamps on the Spine (Resume dates next to anchors)
    for (let i = 0; i < domAnchors.length; i++) {
      const anchor = domAnchors[i];
      if (!anchor.date) continue;
      const screenY = anchor.worldY - camY;
      if (screenY < -60 || screenY > height + 60) continue;

      const wave = Math.sin(anchor.worldY * 0.0035) * 6;
      const x = trunkScreenX + wave;
      const isPassed = traceWorldY >= anchor.worldY - 20;
      const secKey = normalizeSectionKey(anchor.section);
      const sec = SECTIONS[secKey] || SECTIONS.hero;
      const a = currentActivations[secKey] || 0;
      const dateColor = mixRgb(THEME.neutralRgb, sec.rgb, a);

      // Node Terminal Tick
      ctx.beginPath();
      ctx.moveTo(x - 8, screenY);
      ctx.lineTo(x + 8, screenY);
      ctx.strokeStyle = isPassed ? (a > 0.5 ? dateColor : THEME.coreWhite) : THEME.dormantNode;
      ctx.lineWidth = isPassed ? 1.8 : 1.0;
      ctx.globalAlpha = isPassed ? 0.95 : 0.35;
      ctx.stroke();

      // Spine Node Circle
      ctx.beginPath();
      ctx.arc(x, screenY, isPassed ? 4.5 : 2.8, 0, Math.PI * 2);
      ctx.fillStyle = isPassed ? dateColor : THEME.dormantNode;
      ctx.globalAlpha = isPassed ? 0.95 : 0.45;
      ctx.fill();

      // Date Stamp Label on Desktop
      if (width >= 1024) {
        ctx.font = '500 10px "JetBrains Mono", monospace';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = isPassed ? (a > 0.5 ? dateColor : THEME.coreWhite) : THEME.dormantNode;
        ctx.globalAlpha = isPassed ? 0.95 : 0.40;

        let displayDate = anchor.date;
        if (displayDate.includes(' - ')) {
          displayDate = displayDate.split(' - ')[0].trim();
        } else if (displayDate.includes('·')) {
          displayDate = displayDate.split('·')[0].trim();
        }

        const tw = ctx.measureText(displayDate).width;
        if (x - tw - 14 >= 10) {
          ctx.textAlign = 'right';
          ctx.fillText(displayDate, x - 14, screenY);
        } else {
          ctx.textAlign = 'left';
          ctx.fillText(displayDate, x + 14, screenY);
        }
      }
    }
  }


  // -------------------------------------------------------------
  // 6A. DETERMINISTIC SEEDED POLYLINE GENERATOR (PHASE 4)
  // -------------------------------------------------------------
  function hashString(str) {
    let hash = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 0x01000193);
    }
    return hash >>> 0;
  }

  function createSeededRng(seed) {
    let s = seed >>> 0;
    return function() {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function generateBranchPolyline(anchorId, p0, p3) {
    const seed = hashString(anchorId);
    const rng = createSeededRng(seed);

    const dx = p3.x - p0.x;
    const dy = p3.y - p0.y;

    const p1 = {
      x: p0.x + dx * (0.32 + rng() * 0.10),
      y: p0.y + dy * 0.15 + (rng() - 0.5) * 10
    };
    const p2 = {
      x: p0.x + dx * (0.68 + rng() * 0.10),
      y: p0.y + dy * 0.85 + (rng() - 0.5) * 10
    };

    const polyline = [];
    const SAMPLES = 20;
    let prev = p0;
    let totalLength = 0;
    const cumLengths = [0];
    polyline.push({ x: p0.x, y: p0.y });

    for (let i = 1; i <= SAMPLES; i++) {
      const t = i / SAMPLES;
      const it = 1 - t;
      const x = it*it*it*p0.x + 3*it*it*t*p1.x + 3*it*t*t*p2.x + t*t*t*p3.x;
      const y = it*it*it*p0.y + 3*it*it*t*p1.y + 3*it*t*t*p2.y + t*t*t*p3.y;
      const d = Math.hypot(x - prev.x, y - prev.y);
      totalLength += d;
      cumLengths.push(totalLength);
      polyline.push({ x, y });
      prev = { x, y };
    }

    const numTwigs = 1 + Math.floor(rng() * 2);
    const twigs = [];
    for (let k = 0; k < numTwigs; k++) {
      const forkT = 0.35 + rng() * 0.35;
      const forkLen = totalLength * forkT;
      const forkIdx = Math.max(1, Math.min(SAMPLES - 1, Math.floor(forkT * SAMPLES)));
      const origin = polyline[forkIdx];
      const sign = (k % 2 === 0) ? 1 : -1;
      const twigAngle = Math.atan2(dy, dx) + sign * (0.45 + rng() * 0.3);
      const twigLen = 14 + rng() * 14;
      twigs.push({
        forkLen,
        origin,
        end: {
          x: origin.x + Math.cos(twigAngle) * twigLen,
          y: origin.y + Math.sin(twigAngle) * twigLen
        },
        len: twigLen
      });
    }

    const numDendrites = 3 + Math.floor(rng() * 3);
    const dendrites = [];
    for (let k = 0; k < numDendrites; k++) {
      const spread = (k / (numDendrites - 1) - 0.5) * 1.1;
      const angle = Math.atan2(dy, dx) + spread;
      const len = 8 + rng() * 10;
      dendrites.push({
        origin: p3,
        end: {
          x: p3.x + Math.cos(angle) * len,
          y: p3.y + Math.sin(angle) * len
        },
        len
      });
    }

    return { polyline, cumLengths, totalLength, twigs, dendrites };
  }

  // -------------------------------------------------------------
  // 6. SCRUBBED AXON BRANCHES & BATCHED DOM REVEALS
  // -------------------------------------------------------------
  const pendingDomUpdates = [];

    function drawScrubbedBranches(timeSec) {
    if (width < 420) return; // Mobile (<420px): no branches, clean 1px spine
    const H = height || window.innerHeight;
    const vpBottom = camY + H;

    for (let i = 0; i < domAnchors.length; i++) {
      const anchor = domAnchors[i];
      const screenTargetY = anchor.worldY - camY;
      if (screenTargetY < -140 || screenTargetY > H + 140) continue;

      // Pure scroll-driven deterministic growth g in [0, 1]
      // Starts at 0.95H from top (enters lower viewport) and completes at 0.40H from top
      const rawG = (vpBottom - anchor.worldY - 0.15 * H) / (0.45 * H);
      const clampedG = Math.max(0, Math.min(1, rawG));
      const g = clampedG * clampedG * (3.0 - 2.0 * clampedG);

      anchor.reach = g;
      anchor.branchGrowth = g;
      anchor.branchProgress = g;
      anchor.activation = g;

      // Queue DOM updates (batched at end of frame, no layout changes)
      if (anchor.parent) {
        if (g >= 0.5 && !anchor.prevReached) {
          anchor.prevReached = true;
          pendingDomUpdates.push({ type: 'attr', el: anchor.parent, name: 'data-reached', val: 'true' });
        } else if (g <= 0.2 && anchor.prevReached) {
          anchor.prevReached = false;
          pendingDomUpdates.push({ type: 'attr', el: anchor.parent, name: 'data-reached', val: 'false' });
        }

        if (Math.abs(g - anchor.prevReach) > 0.015) {
          anchor.prevReach = g;
          pendingDomUpdates.push({ type: 'style', el: anchor.parent, name: '--reach', val: g.toFixed(3) });
          pendingDomUpdates.push({ type: 'stats', el: anchor.parent, val: g });
        }
      }

      if (g <= 0.005) continue;

      if (!anchor.branchData) {
        const trunkY = anchor.worldY - 24;
        const srcX = trunkScreenX + Math.sin(trunkY * 0.0035) * 6;
        anchor.branchData = generateBranchPolyline(anchor.id, { x: srcX, y: trunkY }, { x: anchor.worldX, y: anchor.worldY });
      }

      const branch = anchor.branchData;
      const targetL = g * branch.totalLength;
      const pts = branch.polyline;
      const lens = branch.cumLengths;

      const secKey = normalizeSectionKey(anchor.section);
      const sec = SECTIONS[secKey] || SECTIONS.hero;
      const a = currentActivations[secKey] || 0;
      const branchColor = mixRgb(THEME.neutralRgb, sec.rgb, a);

      // 1. Draw Main Polyline Prefix
      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y - camY);

      let tipX = pts[0].x;
      let tipY = pts[0].y - camY;
      let tipAngle = 0;

      for (let p = 1; p < pts.length; p++) {
        const curY = pts[p].y - camY;
        if (lens[p] <= targetL) {
          ctx.lineTo(pts[p].x, curY);
          tipX = pts[p].x;
          tipY = curY;
          tipAngle = Math.atan2(curY - (pts[p-1].y - camY), pts[p].x - pts[p-1].x);
        } else {
          const segL = lens[p] - lens[p - 1];
          const frac = segL > 0 ? (targetL - lens[p - 1]) / segL : 0;
          const prevY = pts[p - 1].y - camY;
          tipX = pts[p - 1].x + (pts[p].x - pts[p - 1].x) * frac;
          tipY = prevY + (curY - prevY) * frac;
          ctx.lineTo(tipX, tipY);
          tipAngle = Math.atan2(curY - prevY, pts[p].x - pts[p - 1].x);
          break;
        }
      }

      // Outer sheath
      ctx.strokeStyle = branchColor;
      ctx.lineWidth = Math.max(1.4, 3.2 * g);
      ctx.globalAlpha = Math.max(0.10, 0.45 * (0.3 + 0.7 * a));
      ctx.stroke();

      // Core filament
      ctx.strokeStyle = (g > 0.85 && a > 0.8) ? THEME.coreWhite : branchColor;
      ctx.lineWidth = Math.max(0.8, 1.6 * g);
      ctx.globalAlpha = Math.max(0.20, 0.90 * (0.4 + 0.6 * a));
      ctx.stroke();

      // 2. Growth Cone (Tip of growing axon when g < 0.98)
      if (g < 0.98) {
        const coneLen = 6.0;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tipX + Math.cos(tipAngle) * coneLen, tipY + Math.sin(tipAngle) * coneLen);
        ctx.strokeStyle = (a > 0.5) ? THEME.coreWhite : branchColor;
        ctx.lineWidth = 1.4;
        ctx.globalAlpha = 0.85;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(tipX, tipY, 2.6, 0, Math.PI * 2);
        ctx.fillStyle = branchColor;
        ctx.globalAlpha = 0.95;
        ctx.fill();
      }

      // 3. Side Twigs (start only once fork point is reached)
      for (let k = 0; k < branch.twigs.length; k++) {
        const twig = branch.twigs[k];
        if (targetL > twig.forkLen) {
          const twigProg = Math.min(1.0, (targetL - twig.forkLen) / (twig.len * 1.1));
          const ox = twig.origin.x;
          const oy = twig.origin.y - camY;
          const ex = ox + (twig.end.x - twig.origin.x) * twigProg;
          const ey = oy + (twig.end.y - twig.origin.y) * twigProg;

          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ex, ey);
          ctx.strokeStyle = branchColor;
          ctx.lineWidth = Math.max(0.8, 1.3 * twigProg);
          ctx.globalAlpha = 0.45 * (0.3 + 0.7 * a) * twigProg;
          ctx.stroke();
        }
      }

      // 4. Dendritic Twigs into heading (drawn progressively when g > 0.85)
      if (g > 0.85) {
        const dendProg = (g - 0.85) / 0.15;
        for (let d = 0; d < branch.dendrites.length; d++) {
          const dend = branch.dendrites[d];
          const ox = dend.origin.x;
          const oy = dend.origin.y - camY;
          const ex = ox + (dend.end.x - dend.origin.x) * dendProg;
          const ey = oy + (dend.end.y - dend.origin.y) * dendProg;

          ctx.beginPath();
          ctx.moveTo(ox, oy);
          ctx.lineTo(ex, ey);
          ctx.strokeStyle = branchColor;
          ctx.lineWidth = 0.9;
          ctx.globalAlpha = 0.55 * (0.3 + 0.7 * a) * dendProg;
          ctx.stroke();
        }
      }

      // 5. Synapse Terminal (when g >= 0.98, holds with halo and bouton)
      if (g >= 0.98) {
        const termX = pts[pts.length - 1].x;
        const termY = pts[pts.length - 1].y - camY;

        ctx.beginPath();
        ctx.arc(termX, termY, 6.0, 0, Math.PI * 2);
        ctx.fillStyle = branchColor;
        ctx.globalAlpha = 0.25 * (0.3 + 0.7 * a);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(termX, termY, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = (a > 0.6) ? THEME.coreWhite : branchColor;
        ctx.globalAlpha = 0.95;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(termX - 6, termY);
        ctx.lineTo(termX + 6, termY);
        ctx.moveTo(termX, termY - 6);
        ctx.lineTo(termX, termY + 6);
        ctx.strokeStyle = branchColor;
        ctx.lineWidth = 1.0;
        ctx.globalAlpha = 0.75 * (0.3 + 0.7 * a);
        ctx.stroke();
      }
    }
  }

  // -------------------------------------------------------------
  // 7. ACTION POTENTIALS (SPINE & BRANCHES)
  // -------------------------------------------------------------
  const spinalPulses = [];
  const branchPulses = [];
  let pulseTimer = 0;

  class SpinalPulse {
    constructor(startY, targetY, speed, color) {
      this.worldY = startY;
      this.targetY = targetY;
      this.speed = speed;
      this.color = color;
      this.history = [];
      this.dead = false;
    }
    update(dt) {
      this.history.unshift(this.worldY);
      if (this.history.length > 8) this.history.pop();
      this.worldY += this.speed * (dt * 0.06);
      if (this.worldY >= this.targetY) this.dead = true;
    }
  }

  class BranchPulse {
    constructor(anchor, speed) {
      this.anchor = anchor;
      this.progress = 0;
      this.speed = speed;
      this.dead = false;
    }
    update(dt) {
      this.progress += this.speed * (dt * 0.06);
      if (this.progress >= 1.0) this.dead = true;
    }
  }

  function updateAndDrawActionPotentials(dt, timeSec) {
    if (prefersReducedMotion) return;

    // Spawn pulses tied to scroll velocity (zero when stopped, max 6 concurrent)
    const scrollVel = Math.abs(targetScrollY - lastCamY);
    lastCamY = camY;

    if (scrollVel > 1.5 && (spinalPulses.length + branchPulses.length) < 6) {
      pulseTimer += dt;
      if (pulseTimer > 60) {
        pulseTimer = 0;
        const activeSec = getActiveSectionKey();
        const sec = SECTIONS[activeSec] || SECTIONS.hero;
        const a = currentActivations[activeSec] || 0;
        if (a > 0.3) {
          const startY = Math.max(0, traceWorldY - window.innerHeight * 0.8);
          const targetY = traceWorldY + 60;
          spinalPulses.push(new SpinalPulse(startY, targetY, 12.0, mixRgb(THEME.neutralRgb, sec.rgb, a)));
        }
      }
    } else if (scrollVel <= 1.0) {
      // When scrolling stops, zero pulses immediately (Phase 4 requirement: zero when stopped)
      pulseTimer = 0;
      spinalPulses.length = 0;
      branchPulses.length = 0;
    }

    // Draw Spinal Pulses
    for (let i = spinalPulses.length - 1; i >= 0; i--) {
      const pulse = spinalPulses[i];
      pulse.update(dt);
      if (pulse.dead) { spinalPulses.splice(i, 1); continue; }

      const screenY = pulse.worldY - camY;
      if (screenY < -40 || screenY > height + 40) continue;

      const wave = Math.sin(pulse.worldY * 0.0035) * 6;
      const px = trunkScreenX + wave;

      ctx.beginPath();
      ctx.moveTo(px, screenY);
      for (let h = 0; h < pulse.history.length; h++) {
        const hy = pulse.history[h] - camY;
        const hx = trunkScreenX + Math.sin(pulse.history[h] * 0.0035) * 6;
        ctx.lineTo(hx, hy);
      }
      ctx.strokeStyle = pulse.color;
      ctx.lineWidth = 2.4;
      ctx.globalAlpha = 0.7;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(px, screenY, 3.2, 0, Math.PI * 2);
      ctx.fillStyle = THEME.coreWhite;
      ctx.globalAlpha = 1.0;
      ctx.fill();
    }

    // Draw Branch Pulses
    for (let i = branchPulses.length - 1; i >= 0; i--) {
      const bp = branchPulses[i];
      bp.update(dt);
      if (bp.dead) { branchPulses.splice(i, 1); continue; }

      const anchor = bp.anchor;
      const screenTargetY = anchor.worldY - camY;
      if (screenTargetY < -50 || screenTargetY > height + 50) continue;

      const trunkWorldY = anchor.worldY - 24;
      const trunkScreenY = trunkWorldY - camY;
      const sourceX = trunkScreenX + Math.sin(trunkWorldY * 0.0035) * 6;
      const sourceY = trunkScreenY;

      const dx = anchor.worldX - sourceX;
      const p0 = { x: sourceX, y: sourceY };
      const p1 = { x: sourceX + dx * 0.38, y: sourceY + (screenTargetY - sourceY) * 0.05 };
      const p2 = { x: sourceX + dx * 0.72, y: screenTargetY - (screenTargetY - sourceY) * 0.12 };
      const p3 = { x: anchor.worldX, y: screenTargetY };

      const sub = splitCubicBezier(p0, p1, p2, p3, bp.progress);
      ctx.beginPath();
      ctx.arc(sub.p3.x, sub.p3.y, 2.8, 0, Math.PI * 2);
      ctx.fillStyle = THEME.coreWhite;
      ctx.globalAlpha = 0.95;
      ctx.fill();
    }
  }

  // -------------------------------------------------------------
  // 8. LEADING SCROLL-TRACE SPARK (The Wavefront)
  // -------------------------------------------------------------
  function drawTraceWavefront(timeSec) {
    const screenSparkY = traceWorldY - camY;
    if (screenSparkY < -80 || screenSparkY > height + 80) return;

    const wave = Math.sin(traceWorldY * 0.0035) * 6;
    const sparkX = Math.max(18, Math.min(width - 18, trunkScreenX + wave));
    const activeSection = getSectionAtWorldY(traceWorldY);
    const sectionData = getSectionData(activeSection);

    const pulseRing = (Math.sin(traceWorldY * 0.015) + 1) * 0.5;
    ctx.beginPath();
    ctx.arc(sparkX, screenSparkY, 14 + pulseRing * 12, 0, Math.PI * 2);
    ctx.strokeStyle = sectionData.color;
    ctx.lineWidth = 1.0;
    ctx.globalAlpha = 0.45 * (1 - pulseRing * 0.5);
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(sparkX, screenSparkY, 7.5, 0, Math.PI * 2);
    ctx.fillStyle = sectionData.color;
    ctx.globalAlpha = 0.85;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(sparkX, screenSparkY, 2.8, 0, Math.PI * 2);
    ctx.fillStyle = THEME.coreWhite;
    ctx.globalAlpha = 1.0;
    ctx.fill();

    for (let k = 0; k < 4; k++) {
      const angle = (k / 4) * Math.PI * 2 + traceWorldY * 0.01;
      const len = 16 + (k * 2);
      ctx.beginPath();
      ctx.moveTo(sparkX, screenSparkY);
      ctx.lineTo(sparkX + Math.cos(angle) * len, screenSparkY + Math.sin(angle) * len);
      ctx.strokeStyle = THEME.coreWhite;
      ctx.lineWidth = 1.2;
      ctx.globalAlpha = 0.75;
      ctx.stroke();
    }
  }

  // -------------------------------------------------------------
  // 9. SECTION HUD (Plain Words)
  // -------------------------------------------------------------
  function drawSectionHUD() {
    // Replaced by live attention readout whenever desktop HUD (>=1025px) is mounted
    if (width >= 1025) return;
    if (readoutNav && window.getComputedStyle(readoutNav).display !== 'none') return;
    if (width < 768) return;

    const activeSecKey = getActiveSectionKey();
    const sec = SECTIONS[activeSecKey] || SECTIONS.hero;
    const a = currentActivations[activeSecKey] || 0;
    if (a < 0.1) return;

    const hudX = 32;
    const hudY = height - 72; // Lifted >64px off bottom edge

    ctx.font = '500 13px "Inter", -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.fillStyle = mixRgb(THEME.neutralRgb, sec.rgb, a);
    ctx.globalAlpha = 0.35 + 0.65 * a;
    ctx.fillText(sec.name, hudX, hudY);
  }


  // -------------------------------------------------------------
  // 9B. ATTENTION ARCS TOY (FLUID SOFTMAX + VERLET STRINGS + DIAL + SAMPLE)
  // -------------------------------------------------------------
  const readoutNav = typeof document !== 'undefined' ? document.getElementById('section-readout') : null;
  const attnSvg = readoutNav ? readoutNav.querySelector('.attn-svg') : null;
  const attnTokens = readoutNav ? Array.from(readoutNav.querySelectorAll('.attn-token')) : [];
  const attnArcs = readoutNav ? Array.from(readoutNav.querySelectorAll('.attn-arc')) : [];
  const attnFlows = readoutNav ? Array.from(readoutNav.querySelectorAll('.attn-flow')) : [];
  const attnEndDots = readoutNav ? Array.from(readoutNav.querySelectorAll('.attn-end-dot')) : [];
  const attnHistBars = readoutNav ? Array.from(readoutNav.querySelectorAll('.attn-hist-bar')) : [];
  const attnHistTrue = readoutNav ? Array.from(readoutNav.querySelectorAll('.attn-hist-true')) : [];
  const attnBoundary = document.getElementById('attn-boundary-link');
  const attnDotGroup = document.getElementById('attn-scroll-dot');
  const attnDotHit = attnDotGroup ? attnDotGroup.querySelector('.attn-dot-hit') : null;
  const attnQueryDot = document.getElementById('attn-query-dot');
  const attnTempEl = document.getElementById('attn-temp');
  const attnRegimeEl = document.getElementById('attn-regime');
  const attnManualEl = document.getElementById('attn-manual-mark');
  const attnSampleBtn = document.getElementById('attn-sample-btn');
  const attnHistCapEl = document.getElementById('attn-hist-cap');
  const attnHintEl = document.getElementById('attn-hint');
  const attnShotDot = document.getElementById('attn-shot-dot');
  const attnShotTrail = document.getElementById('attn-shot-trail');
  const attnLiveEl = document.getElementById('attn-live-region');

  const READOUT_SECTIONS = [
    { key: 'work', selector: '#work', targetId: 'work', cssVar: '--accent-work', label: 'Work' },
    { key: 'experience', selector: '#experience', targetId: 'experience', cssVar: '--accent-exp', label: 'Experience' },
    { key: 'education', selector: '#education', targetId: 'education', cssVar: '--accent-bg', label: 'Education' },
    { key: 'writing', selector: '#writing', targetId: 'writing', cssVar: '--accent-writing', label: 'Writing' },
    { key: 'contact', selector: '#contact', targetId: 'contact', cssVar: '--accent-contact', label: 'Contact' }
  ];

  const DOT_X = 20;
  const END_X = 170;
  const RAIL_TOP = 20;
  const RAIL_BOT = 120;
  const TOKEN_Y = [26, 48, 70, 92, 114];
  const DARK_RGB = [[200, 155, 92], [109, 155, 195], [106, 163, 131], [161, 142, 194], [107, 166, 168]];
  const LIGHT_RGB = [[138, 97, 36], [46, 93, 136], [47, 107, 75], [93, 73, 130], [43, 107, 110]];

  function srgbToLin(c) {
    const x = c / 255;
    return x <= 0.04045 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4);
  }
  function linToSrgb(x) {
    const c = x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(Math.max(0, x), 1 / 2.4) - 0.055;
    return Math.round(Math.max(0, Math.min(1, c)) * 255);
  }

  // Cached layout geometry (never read inside rAF)
  let cachedCenters = [400, 900, 1400, 1900, 2400];
  let cachedWinH = typeof window !== 'undefined' ? Math.max(1, window.innerHeight) : 800;
  let cachedMaxScroll = 2000;
  let cachedSvgRect = null;

  function cacheAttentionGeometry() {
    if (!readoutNav) return;
    cachedWinH = Math.max(1, window.innerHeight);
    cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - cachedWinH);
    const scroll = window.scrollY;
    for (let i = 0; i < READOUT_SECTIONS.length; i++) {
      const s = READOUT_SECTIONS[i];
      const el = document.querySelector(s.selector);
      if (!el) continue;
      const r = el.getBoundingClientRect();
      const top = r.top + scroll;
      let bottom = r.bottom + scroll;
      if (s.key === 'education') {
        const skillsEl = document.querySelector('#skills');
        if (skillsEl) bottom = skillsEl.getBoundingClientRect().bottom + scroll;
      }
      cachedCenters[i] = (top + bottom) * 0.5;
    }
    if (attnSvg) cachedSvgRect = attnSvg.getBoundingClientRect();
  }

  // Continuous scroll & softmax state
  let smoothScroll = typeof window !== 'undefined' ? window.scrollY : 0;
  let smoothScrollVel = 0;
  let speedEma = 0;
  let autoTemp = 0.35;
  let manualTemp = null;
  let currentTemp = 0.35;
  let targetP = [1, 0, 0, 0, 0];
  let dispP = [1, 0, 0, 0, 0];
  let velP = [0, 0, 0, 0, 0];
  let dotY = TOKEN_Y[0];
  let dotVelY = 0;
  let flowOffsets = [0, 0, 0, 0, 0];
  let boundaryDashOffset = 0;
  let lastInteractionTs = performance.now();
  let lastTempTextTs = 0;
  let lastArgmaxIdx = -1;
  let attnRafId = null;
  let lastFrameTs = 0;
  let isHudVisible = true;

  // Scrubber & inertia state
  let isDraggingDot = false;
  let dragDotY = TOKEN_Y[0];
  let dragDotPrevY = TOKEN_Y[0];
  let dragDotVelPx = 0;
  let inertiaActive = false;
  let inertiaVelScroll = 0;

  // Temperature dial state
  let isDraggingTemp = false;
  let tempDragStartY = 0;
  let tempDragStartVal = 0.35;
  let isOverTemp = false;

  // 14-point Verlet strings
  const STR_N = 14;
  const strings = [];
  for (let i = 0; i < 5; i++) {
    const px = new Float32Array(STR_N);
    const py = new Float32Array(STR_N);
    const ox = new Float32Array(STR_N);
    const oy = new Float32Array(STR_N);
    const rx = new Float32Array(STR_N);
    const ry = new Float32Array(STR_N);
    for (let j = 0; j < STR_N; j++) {
      const t = j / (STR_N - 1);
      px[j] = ox[j] = rx[j] = DOT_X + (END_X - DOT_X) * t;
      py[j] = oy[j] = ry[j] = TOKEN_Y[0] + (TOKEN_Y[i] - TOKEN_Y[0]) * t;
    }
    strings.push({ px, py, ox, oy, rx, ry, active: false });
  }

  let pointerSvgX = -999;
  let pointerSvgY = -999;
  let prevPointerSvgX = -999;
  let prevPointerSvgY = -999;

  // Sample shot & histogram state
  let shotActive = false;
  let shotIdx = 0;
  let shotT = 0;
  let histCounts = [0, 0, 0, 0, 0];
  let histTotal = 0;
  let histVisibleUntil = 0;
  let sampleHoldTimer = null;
  let sampleRepeatTimer = null;
  let isHoldingSample = false;
  let hintShown = false;

  function wakeAttentionLoop() {
    if (!readoutNav || document.hidden || !isHudVisible) return;
    if (!attnRafId) {
      lastFrameTs = performance.now();
      attnRafId = requestAnimationFrame(tickAttention);
    }
  }

  function computeSoftmax(scrollPos, tempVal) {
    const H = cachedWinH;
    const focusY = scrollPos + H * 0.45;
    const sigma = 0.48;
    const logits = new Array(5);
    for (let i = 0; i < 5; i++) {
      const d = (focusY - cachedCenters[i]) / H;
      logits[i] = -(d * d) / (2 * sigma * sigma);
    }
    const T = Math.max(0.05, Math.min(3.0, tempVal));
    const scaled = logits.map(l => l / T);
    const maxL = Math.max(...scaled);
    const exps = scaled.map(v => Math.exp(v - maxL));
    const sumExp = exps.reduce((a, b) => a + b, 0) || 1;
    for (let i = 0; i < 5; i++) targetP[i] = exps[i] / sumExp;
  }

  function evalBezierPoint(p0x, p0y, c1x, c1y, c2x, c2y, p3x, p3y, t) {
    const u = 1 - t;
    const tt = t * t;
    const uu = u * u;
    const uuu = uu * u;
    const ttt = tt * t;
    return {
      x: uuu * p0x + 3 * uu * t * c1x + 3 * u * tt * c2x + ttt * p3x,
      y: uuu * p0y + 3 * uu * t * c1y + 3 * u * tt * c2y + ttt * p3y
    };
  }

  function pointsToSmoothPath(xs, ys, n) {
    let d = `M ${xs[0].toFixed(1)} ${ys[0].toFixed(1)}`;
    for (let j = 1; j < n - 1; j++) {
      const mx = (xs[j] + xs[j + 1]) * 0.5;
      const my = (ys[j] + ys[j + 1]) * 0.5;
      d += ` Q ${xs[j].toFixed(1)} ${ys[j].toFixed(1)}, ${mx.toFixed(1)} ${my.toFixed(1)}`;
    }
    d += ` L ${xs[n - 1].toFixed(1)} ${ys[n - 1].toFixed(1)}`;
    return d;
  }

  function sampleFromSoftmax() {
    const r = Math.random();
    let acc = 0;
    for (let i = 0; i < 5; i++) {
      acc += targetP[i];
      if (r <= acc) return i;
    }
    return 4;
  }

  function triggerSample(scrollToTarget, recordHist) {
    const idx = sampleFromSoftmax();
    shotIdx = idx;
    shotT = 0;
    shotActive = true;
    lastInteractionTs = performance.now();

    if (recordHist) {
      histCounts[idx]++;
      histTotal++;
      histVisibleUntil = performance.now() + 2000;
      if (attnHistCapEl) attnHistCapEl.hidden = histTotal < 20;
    }

    const tok = attnTokens[idx];
    if (tok) {
      tok.classList.add('is-flashed');
      setTimeout(() => tok.classList.remove('is-flashed'), 260);
    }
    if (attnLiveEl) attnLiveEl.textContent = `Sampled ${READOUT_SECTIONS[idx].label}`;

    if (scrollToTarget) {
      const targetEl = document.getElementById(READOUT_SECTIONS[idx].targetId);
      if (targetEl) {
        const isReduced = prefersReducedMotion || document.documentElement.getAttribute('data-reduce-motion') === 'true';
        targetEl.scrollIntoView({ behavior: isReduced ? 'instant' : 'smooth' });
      }
    }
    wakeAttentionLoop();
  }

  function updateRegimeUi() {
    if (attnManualEl) attnManualEl.hidden = manualTemp === null;
    if (attnRegimeEl) {
      if (currentTemp < 0.15) attnRegimeEl.textContent = 'greedy';
      else if (currentTemp > 2.0) attnRegimeEl.textContent = 'uniform';
      else attnRegimeEl.textContent = '';
    }
    if (attnTempEl) {
      attnTempEl.setAttribute('aria-valuenow', currentTemp.toFixed(2));
    }
  }

  function tickAttention(ts) {
    attnRafId = null;
    if (document.hidden || !isHudVisible) return;

    const dt = lastFrameTs ? Math.min(0.05, Math.max(0.001, (ts - lastFrameTs) / 1000)) : 0.016;
    lastFrameTs = ts;
    const isReduced = prefersReducedMotion || document.documentElement.getAttribute('data-reduce-motion') === 'true';
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const palette = isLight ? LIGHT_RGB : DARK_RGB;

    // 1. Continuous smoothed scroll s (or drag/inertia)
    const rawScroll = window.scrollY;
    if (isDraggingDot) {
      const norm = Math.max(0, Math.min(1, (dragDotY - RAIL_TOP) / (RAIL_BOT - RAIL_TOP)));
      const targetScroll = norm * cachedMaxScroll;
      smoothScrollVel = (targetScroll - smoothScroll) / dt;
      smoothScroll = targetScroll;
      window.scrollTo(0, smoothScroll);
      lastInteractionTs = ts;
    } else if (inertiaActive && !isReduced) {
      smoothScroll += inertiaVelScroll * dt;
      inertiaVelScroll *= Math.exp(-dt * 4.5);
      if (smoothScroll < 0) {
        smoothScroll = 0;
        inertiaVelScroll *= -0.25;
      } else if (smoothScroll > cachedMaxScroll) {
        smoothScroll = cachedMaxScroll;
        inertiaVelScroll *= -0.25;
      }
      window.scrollTo(0, smoothScroll);
      if (Math.abs(inertiaVelScroll) < 12) {
        inertiaActive = false;
        inertiaVelScroll = 0;
      }
      lastInteractionTs = ts;
    } else if (isReduced) {
      smoothScrollVel = (rawScroll - smoothScroll) / dt;
      smoothScroll = rawScroll;
    } else {
      // Critically damped spring chasing window.scrollY
      const ks = 140;
      const cs = 2 * Math.sqrt(ks);
      const fs = ks * (rawScroll - smoothScroll) - cs * smoothScrollVel;
      smoothScrollVel += fs * dt;
      smoothScroll += smoothScrollVel * dt;
    }

    // 2. Auto Temperature with asymmetric smoothing (80ms rise, 450ms fall)
    const speedPx = isDraggingDot ? Math.abs(dragDotVelPx) * 20 : Math.abs(smoothScrollVel);
    const speedNorm = Math.min(1, speedPx / 2200);
    const tau = speedNorm > speedEma ? 0.08 : 0.45;
    const alpha = 1 - Math.exp(-dt / tau);
    speedEma += (speedNorm - speedEma) * alpha;
    autoTemp = Math.max(0.35, Math.min(1.4, 0.35 + speedEma * 0.9));
    currentTemp = manualTemp !== null ? manualTemp : autoTemp;

    computeSoftmax(smoothScroll, currentTemp);

    // 3. Asymmetric arc probability springs (attack k=220, release k=90)
    let anySpringMoving = Math.abs(rawScroll - smoothScroll) > 0.5 || Math.abs(smoothScrollVel) > 1 || speedEma > 0.005 || inertiaActive || isDraggingDot;
    for (let i = 0; i < 5; i++) {
      if (isReduced) {
        dispP[i] = targetP[i];
        velP[i] = 0;
      } else {
        const k = targetP[i] > dispP[i] ? 220 : 90;
        const c = 2 * 0.85 * Math.sqrt(k);
        const f = k * (targetP[i] - dispP[i]) - c * velP[i];
        velP[i] += f * dt;
        dispP[i] += velP[i] * dt;
        dispP[i] = Math.max(0, Math.min(1, dispP[i]));
        if (Math.abs(targetP[i] - dispP[i]) > 0.0008 || Math.abs(velP[i]) > 0.0008) anySpringMoving = true;
      }
    }

    // 4. Scroll dot Y along rail
    let dotTargetY = 0;
    for (let i = 0; i < 5; i++) dotTargetY += dispP[i] * TOKEN_Y[i];
    if (isDraggingDot) {
      dotY = dragDotY;
      dotVelY = 0;
    } else if (isReduced) {
      dotY = dotTargetY;
      dotVelY = 0;
    } else {
      const fDot = 170 * (dotTargetY - dotY) - 18 * dotVelY;
      dotVelY += fDot * dt;
      dotY += dotVelY * dt;
      if (Math.abs(dotTargetY - dotY) > 0.05 || Math.abs(dotVelY) > 0.05) anySpringMoving = true;
    }

    // 5. Update argmax & linear-RGB blended --accent-live
    let maxIdx = 0;
    let secondIdx = 1;
    if (dispP[1] > dispP[0]) { maxIdx = 1; secondIdx = 0; }
    for (let i = 2; i < 5; i++) {
      if (dispP[i] > dispP[maxIdx]) { secondIdx = maxIdx; maxIdx = i; }
      else if (dispP[i] > dispP[secondIdx]) { secondIdx = i; }
    }

    let linR = 0, linG = 0, linB = 0;
    for (let i = 0; i < 5; i++) {
      const w = dispP[i];
      linR += w * srgbToLin(palette[i][0]);
      linG += w * srgbToLin(palette[i][1]);
      linB += w * srgbToLin(palette[i][2]);
    }
    document.documentElement.style.setProperty('--accent-live', `rgb(${linToSrgb(linR)}, ${linToSrgb(linG)}, ${linToSrgb(linB)})`);

    // 6. Verlet 14-point string physics + S-curve rest shape
    const spanX = END_X - DOT_X;
    const c1x = DOT_X + spanX * 0.55;
    const c2x = END_X - spanX * 0.55;
    let anyStringActive = false;

    for (let i = 0; i < 5; i++) {
      const st = strings[i];
      const ty = TOKEN_Y[i];
      const c1y = dotY + (ty - dotY) * 0.15 * (1 - dispP[i]);
      const c2y = ty - (ty - dotY) * 0.15;

      for (let j = 0; j < STR_N; j++) {
        const pt = evalBezierPoint(DOT_X, dotY, c1x, c1y, c2x, c2y, END_X, ty, j / (STR_N - 1));
        st.rx[j] = pt.x;
        st.ry[j] = pt.y;
      }

      if (isReduced || !st.active) {
        for (let j = 0; j < STR_N; j++) {
          st.px[j] = st.ox[j] = st.rx[j];
          st.py[j] = st.oy[j] = st.ry[j];
        }
      } else {
        let energy = 0;
        const damp = 0.92;
        const kRest = 0.12;
        for (let j = 1; j < STR_N - 1; j++) {
          const vx = (st.px[j] - st.ox[j]) * damp;
          const vy = (st.py[j] - st.oy[j]) * damp;
          st.ox[j] = st.px[j];
          st.oy[j] = st.py[j];
          st.px[j] += vx + (st.rx[j] - st.px[j]) * kRest;
          st.py[j] += vy + (st.ry[j] - st.py[j]) * kRest;

          // Cap wobble amplitude at 12px
          const dy = st.py[j] - st.ry[j];
          if (Math.abs(dy) > 12) st.py[j] = st.ry[j] + Math.sign(dy) * 12;
        }
        st.px[0] = st.rx[0]; st.py[0] = st.ry[0];
        st.px[STR_N - 1] = st.rx[STR_N - 1]; st.py[STR_N - 1] = st.ry[STR_N - 1];

        for (let iter = 0; iter < 2; iter++) {
          for (let j = 0; j < STR_N - 1; j++) {
            const dx = st.px[j + 1] - st.px[j];
            const dy = st.py[j + 1] - st.py[j];
            const dist = Math.hypot(dx, dy) || 1;
            const rdx = st.rx[j + 1] - st.rx[j];
            const rdy = st.ry[j + 1] - st.ry[j];
            const restDist = Math.hypot(rdx, rdy) || 1;
            const diff = (dist - restDist) / dist;
            if (j > 0) { st.px[j] += dx * 0.25 * diff; st.py[j] += dy * 0.25 * diff; }
            if (j + 1 < STR_N - 1) { st.px[j + 1] -= dx * 0.25 * diff; st.py[j + 1] -= dy * 0.25 * diff; }
          }
        }
        for (let j = 1; j < STR_N - 1; j++) {
          energy += Math.abs(st.px[j] - st.rx[j]) + Math.abs(st.py[j] - st.ry[j]) + Math.abs(st.py[j] - st.oy[j]);
        }
        if (energy < 0.08) st.active = false;
        else anyStringActive = true;
      }

      // Write SVG arc & flow overlay
      const p = dispP[i];
      const arc = attnArcs[i];
      const flow = attnFlows[i];
      const endDot = attnEndDots[i];
      const pathD = pointsToSmoothPath(st.px, st.py, STR_N);

      if (p < 0.02 && !st.active) {
        arc.style.display = 'none';
        if (flow) flow.style.display = 'none';
      } else {
        arc.style.display = '';
        arc.setAttribute('d', pathD);
        arc.setAttribute('stroke-width', (0.5 + 2.5 * p).toFixed(2));
        const op = p < 0.02 ? 0.14 : (isLight ? Math.min(1, Math.pow(p, 0.6) * 1.15) : Math.pow(p, 0.6));
        arc.style.opacity = op.toFixed(3);
        arc.style.stroke = `var(${READOUT_SECTIONS[i].cssVar})`;

        if (flow && !isReduced && p > 0.05) {
          const idleMul = (ts - lastInteractionTs > 1500) ? 0.25 : 1.0;
          const speed = (8 + 32 * p) * idleMul;
          flowOffsets[i] -= speed * dt;
          flow.style.display = '';
          flow.setAttribute('d', pathD);
          flow.setAttribute('stroke-width', (0.6 + 1.4 * p).toFixed(2));
          flow.style.stroke = `var(${READOUT_SECTIONS[i].cssVar})`;
          flow.style.opacity = Math.min(0.95, p * 0.85).toFixed(3);
          flow.style.strokeDashoffset = flowOffsets[i].toFixed(1);
        } else if (flow) {
          flow.style.display = 'none';
        }
      }

      if (endDot) {
        endDot.setAttribute('r', (1.0 + 1.8 * p).toFixed(2));
        endDot.style.fill = i === maxIdx ? `var(${READOUT_SECTIONS[i].cssVar})` : 'var(--text-muted)';
        endDot.style.opacity = (0.35 + 0.65 * p).toFixed(3);
      }
    }

    // 7. Boundary link
    if (attnBoundary) {
      const p1 = dispP[maxIdx];
      const p2 = dispP[secondIdx];
      if (p1 > 0.2 && p2 > 0.2) {
        attnBoundary.style.display = '';
        attnBoundary.setAttribute('y1', String(TOKEN_Y[maxIdx]));
        attnBoundary.setAttribute('y2', String(TOKEN_Y[secondIdx]));
        attnBoundary.style.opacity = Math.min(0.85, Math.min(p1, p2) * 1.5).toFixed(3);
        if (!isReduced) {
          boundaryDashOffset -= 10 * dt;
          attnBoundary.style.strokeDashoffset = boundaryDashOffset.toFixed(1);
        }
      } else {
        attnBoundary.style.display = 'none';
      }
    }

    // 8. Query dot position + tokens
    if (attnQueryDot) attnQueryDot.setAttribute('cy', dotY.toFixed(2));
    if (attnDotHit) attnDotHit.setAttribute('cy', dotY.toFixed(2));
    if (attnDotGroup) attnDotGroup.setAttribute('aria-valuenow', String(Math.round(((dotY - RAIL_TOP) / (RAIL_BOT - RAIL_TOP)) * 100)));

    for (let i = 0; i < attnTokens.length; i++) {
      const tok = attnTokens[i];
      const p = dispP[i];
      const isActive = i === maxIdx;
      tok.setAttribute('data-active', isActive ? 'true' : 'false');
      const shiftX = (p * 6).toFixed(2);
      tok.style.transform = `translate3d(${shiftX}px, -50%, 0)`;
      if (isActive) {
        tok.setAttribute('aria-current', 'true');
        tok.style.color = `var(${READOUT_SECTIONS[i].cssVar})`;
        tok.style.opacity = '1';
      } else {
        tok.removeAttribute('aria-current');
        tok.style.color = 'var(--text-muted)';
        tok.style.opacity = (0.4 + 0.6 * p).toFixed(3);
      }
      const pEl = tok.querySelector('.attn-p');
      if (pEl) pEl.textContent = p.toFixed(2);
    }

    // 9. Sample shot particle
    if (shotActive && attnShotDot && attnShotTrail) {
      shotT += dt / 0.4;
      if (shotT >= 1) {
        shotActive = false;
        attnShotDot.style.display = 'none';
        attnShotTrail.style.display = 'none';
      } else {
        const ty = TOKEN_Y[shotIdx];
        const c1y = dotY + (ty - dotY) * 0.15 * (1 - dispP[shotIdx]);
        const c2y = ty - (ty - dotY) * 0.15;
        const pos = evalBezierPoint(DOT_X, dotY, c1x, c1y, c2x, c2y, END_X, ty, shotT);
        const tPos = evalBezierPoint(DOT_X, dotY, c1x, c1y, c2x, c2y, END_X, ty, Math.max(0, shotT - 0.08));
        attnShotDot.style.display = '';
        attnShotDot.setAttribute('cx', pos.x.toFixed(1));
        attnShotDot.setAttribute('cy', pos.y.toFixed(1));
        attnShotDot.style.fill = `var(${READOUT_SECTIONS[shotIdx].cssVar})`;
        attnShotTrail.style.display = '';
        attnShotTrail.setAttribute('cx', tPos.x.toFixed(1));
        attnShotTrail.setAttribute('cy', tPos.y.toFixed(1));
        attnShotTrail.style.fill = `var(${READOUT_SECTIONS[shotIdx].cssVar})`;
        attnShotTrail.style.opacity = '0.45';
      }
    }

    // 10. Histogram ticks
    const showHist = histTotal > 0 && (isHoldingSample || ts < histVisibleUntil);
    for (let i = 0; i < 5; i++) {
      const bar = attnHistBars[i];
      const tru = attnHistTrue[i];
      if (!bar || !tru) continue;
      if (!showHist) {
        bar.style.display = 'none';
        tru.style.display = 'none';
      } else {
        const frac = histCounts[i] / histTotal;
        const h = frac * 18;
        const th = dispP[i] * 18;
        bar.style.display = '';
        bar.setAttribute('y1', (TOKEN_Y[i] + 9).toFixed(1));
        bar.setAttribute('y2', (TOKEN_Y[i] + 9 - h).toFixed(1));
        bar.style.stroke = `var(${READOUT_SECTIONS[i].cssVar})`;
        tru.style.display = '';
        tru.setAttribute('y1', (TOKEN_Y[i] + 9 - th).toFixed(1));
        tru.setAttribute('y2', (TOKEN_Y[i] + 9 - th).toFixed(1));
      }
    }
    if (!showHist && histTotal > 0 && ts >= histVisibleUntil) {
      histCounts = [0, 0, 0, 0, 0];
      histTotal = 0;
      if (attnHistCapEl) attnHistCapEl.hidden = true;
    }

    // 11. Live region & 10Hz T readout
    if (maxIdx !== lastArgmaxIdx) {
      lastArgmaxIdx = maxIdx;
      if (attnLiveEl) attnLiveEl.textContent = `Current section: ${READOUT_SECTIONS[maxIdx].label}`;
    }
    if (attnTempEl && ts - lastTempTextTs >= 100) {
      lastTempTextTs = ts;
      attnTempEl.textContent = `T=${currentTemp.toFixed(2)}`;
      updateRegimeUi();
    }

    const keepFlowing = !isReduced && dispP.some(p => p > 0.05);
    if (anySpringMoving || anyStringActive || shotActive || showHist || keepFlowing) {
      attnRafId = requestAnimationFrame(tickAttention);
    }
  }

  function updateLiveReadout(scrollYNow, force = false) {
    if (!readoutNav) return;
    lastInteractionTs = performance.now();
    if (force) {
      cacheAttentionGeometry();
      smoothScroll = scrollYNow;
      smoothScrollVel = 0;
      speedEma = 0;
      computeSoftmax(smoothScroll, manualTemp !== null ? manualTemp : 0.35);
      dispP = targetP.slice();
      velP = [0, 0, 0, 0, 0];
      let dotTargetY = 0;
      for (let i = 0; i < 5; i++) dotTargetY += dispP[i] * TOKEN_Y[i];
      dotY = dotTargetY;
      tickAttention(performance.now());
      return;
    }
    wakeAttentionLoop();
  }

  // Interactive bindings (pluck, scrub, T dial, sample, keyboard, visibility)
  if (readoutNav) {
    cacheAttentionGeometry();
    window.addEventListener('resize', () => { cacheAttentionGeometry(); wakeAttentionLoop(); }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && attnRafId) {
        cancelAnimationFrame(attnRafId);
        attnRafId = null;
      } else if (!document.hidden) {
        wakeAttentionLoop();
      }
    });

    if ('IntersectionObserver' in window) {
      const hudObs = new IntersectionObserver((entries) => {
        isHudVisible = entries[0] ? entries[0].isIntersecting : true;
        if (isHudVisible) wakeAttentionLoop();
        else if (attnRafId) { cancelAnimationFrame(attnRafId); attnRafId = null; }
      });
      hudObs.observe(readoutNav);
    }

    // One-time hover discoverability hint
    readoutNav.addEventListener('mouseenter', () => {
      if (!hintShown && attnHintEl) {
        hintShown = true;
        attnHintEl.hidden = false;
        setTimeout(() => { attnHintEl.hidden = true; }, 3000);
      }
    });

    // Pluckable strings on pointer sweep
    if (attnSvg) {
      attnSvg.addEventListener('pointermove', (e) => {
        const isReduced = prefersReducedMotion || document.documentElement.getAttribute('data-reduce-motion') === 'true';
        if (isReduced || isDraggingDot || isDraggingTemp) return;
        const rect = cachedSvgRect || attnSvg.getBoundingClientRect();
        const sx = ((e.clientX - rect.left) / rect.width) * 182;
        const sy = ((e.clientY - rect.top) / rect.height) * 134;
        if (pointerSvgX < 0) { pointerSvgX = prevPointerSvgX = sx; pointerSvgY = prevPointerSvgY = sy; return; }
        const pvy = sy - prevPointerSvgY;
        prevPointerSvgX = pointerSvgX; prevPointerSvgY = pointerSvgY;
        pointerSvgX = sx; pointerSvgY = sy;

        for (let i = 0; i < 5; i++) {
          const st = strings[i];
          for (let j = 1; j < STR_N - 1; j++) {
            const dist = Math.hypot(sx - st.px[j], sy - st.py[j]);
            if (dist < 14) {
              const push = Math.max(-8, Math.min(8, pvy * 0.65));
              st.py[j] += push;
              st.active = true;
            }
          }
        }
        lastInteractionTs = performance.now();
        wakeAttentionLoop();
      });
    }

    // Draggable scroll dot
    if (attnDotGroup) {
      attnDotGroup.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        isDraggingDot = true;
        inertiaActive = false;
        attnDotGroup.classList.add('is-dragging');
        attnDotGroup.setPointerCapture(e.pointerId);
        const rect = attnSvg.getBoundingClientRect();
        dragDotY = dragDotPrevY = Math.max(RAIL_TOP, Math.min(RAIL_BOT, ((e.clientY - rect.top) / rect.height) * 134));
        dragDotVelPx = 0;
        wakeAttentionLoop();
      });
      attnDotGroup.addEventListener('pointermove', (e) => {
        if (!isDraggingDot) return;
        const rect = attnSvg.getBoundingClientRect();
        dragDotPrevY = dragDotY;
        dragDotY = Math.max(RAIL_TOP, Math.min(RAIL_BOT, ((e.clientY - rect.top) / rect.height) * 134));
        dragDotVelPx = dragDotY - dragDotPrevY;
      });
      const endDotDrag = (e) => {
        if (!isDraggingDot) return;
        isDraggingDot = false;
        attnDotGroup.classList.remove('is-dragging');
        if (attnDotGroup.hasPointerCapture(e.pointerId)) attnDotGroup.releasePointerCapture(e.pointerId);
        const isReduced = prefersReducedMotion || document.documentElement.getAttribute('data-reduce-motion') === 'true';
        if (!isReduced && Math.abs(dragDotVelPx) > 0.6) {
          inertiaActive = true;
          inertiaVelScroll = (dragDotVelPx / (RAIL_BOT - RAIL_TOP)) * cachedMaxScroll * 18;
        }
        wakeAttentionLoop();
      };
      attnDotGroup.addEventListener('pointerup', endDotDrag);
      attnDotGroup.addEventListener('pointercancel', endDotDrag);
      attnDotGroup.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          const step = cachedMaxScroll * 0.05 * (e.key === 'ArrowDown' ? 1 : -1);
          window.scrollTo({ top: Math.max(0, Math.min(cachedMaxScroll, window.scrollY + step)), behavior: 'auto' });
        }
      });
    }

    // Temperature dial
    if (attnTempEl) {
      attnTempEl.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        isDraggingTemp = true;
        tempDragStartY = e.clientY;
        tempDragStartVal = manualTemp !== null ? manualTemp : currentTemp;
        attnTempEl.setPointerCapture(e.pointerId);
      });
      attnTempEl.addEventListener('pointermove', (e) => {
        if (!isDraggingTemp) return;
        const dy = tempDragStartY - e.clientY; // up = hotter
        const logVal = Math.log(tempDragStartVal) + dy * 0.025;
        manualTemp = Math.max(0.05, Math.min(3.0, Math.exp(logVal)));
        currentTemp = manualTemp;
        attnTempEl.textContent = `T=${currentTemp.toFixed(2)}`;
        updateRegimeUi();
        wakeAttentionLoop();
      });
      const endTempDrag = (e) => {
        if (!isDraggingTemp) return;
        isDraggingTemp = false;
        if (attnTempEl.hasPointerCapture(e.pointerId)) attnTempEl.releasePointerCapture(e.pointerId);
      };
      attnTempEl.addEventListener('pointerup', endTempDrag);
      attnTempEl.addEventListener('pointercancel', endTempDrag);
      attnTempEl.addEventListener('dblclick', () => {
        manualTemp = null;
        updateRegimeUi();
        wakeAttentionLoop();
      });
      attnTempEl.addEventListener('mouseenter', () => { isOverTemp = true; });
      attnTempEl.addEventListener('mouseleave', () => { isOverTemp = false; });
      attnTempEl.addEventListener('wheel', (e) => {
        if (!isOverTemp) return;
        e.preventDefault();
        const cur = manualTemp !== null ? manualTemp : currentTemp;
        const logVal = Math.log(cur) + (e.deltaY < 0 ? 0.12 : -0.12);
        manualTemp = Math.max(0.05, Math.min(3.0, Math.exp(logVal)));
        currentTemp = manualTemp;
        attnTempEl.textContent = `T=${currentTemp.toFixed(2)}`;
        updateRegimeUi();
        wakeAttentionLoop();
      }, { passive: false });
      attnTempEl.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          manualTemp = null;
          updateRegimeUi();
          wakeAttentionLoop();
        } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          const cur = manualTemp !== null ? manualTemp : currentTemp;
          const logVal = Math.log(cur) + (e.key === 'ArrowUp' ? 0.15 : -0.15);
          manualTemp = Math.max(0.05, Math.min(3.0, Math.exp(logVal)));
          currentTemp = manualTemp;
          attnTempEl.textContent = `T=${currentTemp.toFixed(2)}`;
          updateRegimeUi();
          wakeAttentionLoop();
        }
      });
    }

    // Sample button (click = 1 sample + scroll; hold > 350ms = 8Hz rapid fire + histogram)
    if (attnSampleBtn) {
      attnSampleBtn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0) return;
        isHoldingSample = false;
        sampleHoldTimer = setTimeout(() => {
          isHoldingSample = true;
          triggerSample(false, true);
          sampleRepeatTimer = setInterval(() => triggerSample(false, true), 125);
        }, 350);
      });
      const endSampleHold = () => {
        clearTimeout(sampleHoldTimer);
        clearInterval(sampleRepeatTimer);
        if (!isHoldingSample) triggerSample(true, false);
        isHoldingSample = false;
      };
      attnSampleBtn.addEventListener('pointerup', endSampleHold);
      attnSampleBtn.addEventListener('pointercancel', endSampleHold);
      attnSampleBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerSample(true, false);
        }
      });
    }

    // Token click smooth-scroll
    attnTokens.forEach((tok, idx) => {
      tok.addEventListener('click', (e) => {
        e.preventDefault();
        const targetEl = document.getElementById(READOUT_SECTIONS[idx].targetId);
        if (!targetEl) return;
        const isReduced = prefersReducedMotion || document.documentElement.getAttribute('data-reduce-motion') === 'true';
        targetEl.scrollIntoView({ behavior: isReduced ? 'instant' : 'smooth' });
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + READOUT_SECTIONS[idx].targetId);
        }
      });
    });

    // Global keyboard shortcuts: 's' samples, '1'..'5' jumps with dot shot
    window.addEventListener('keydown', (e) => {
      const tag = document.activeElement ? document.activeElement.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (document.activeElement && document.activeElement.isContentEditable)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 's' || e.key === 'S') {
        triggerSample(true, false);
      } else if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        shotIdx = idx;
        shotT = 0;
        shotActive = true;
        const targetEl = document.getElementById(READOUT_SECTIONS[idx].targetId);
        if (targetEl) {
          const isReduced = prefersReducedMotion || document.documentElement.getAttribute('data-reduce-motion') === 'true';
          targetEl.scrollIntoView({ behavior: isReduced ? 'instant' : 'smooth' });
        }
        wakeAttentionLoop();
      }
    });

    window.addEventListener('themechange', () => wakeAttentionLoop());
  }



  // -------------------------------------------------------------
  // 10. DEBUG OVERLAY & SAFE LAYER WRAPPER
  // -------------------------------------------------------------
  const isDebug = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('debug') === '1';
  const layerStats = {};
  const loggedErrors = new Set();
  let debugOverlayEl = null;

  if (isDebug && typeof document !== 'undefined') {
    debugOverlayEl = document.createElement('div');
    debugOverlayEl.id = 'system-debug-overlay';
    debugOverlayEl.style.cssText = 'position:fixed;bottom:12px;right:12px;background:rgba(7,7,9,0.92);border:1px solid #38BDF8;color:#F4F3EF;font-family:monospace;font-size:11px;line-height:1.4;padding:10px 14px;z-index:99999;max-width:440px;pointer-events:none;border-radius:4px;box-shadow:0 4px 16px rgba(0,0,0,0.6);';
    document.body.appendChild(debugOverlayEl);
  }

  function safe(name, fn) {
    if (!layerStats[name]) {
      layerStats[name] = { lastMs: 0, errorCount: 0, lastError: null };
    }
    const t0 = performance.now();
    ctx.save();
    try {
      fn();
    } catch (err) {
      layerStats[name].errorCount++;
      layerStats[name].lastError = err.message || String(err);
      const errKey = name + ':' + err.message;
      if (!loggedErrors.has(errKey)) {
        loggedErrors.add(errKey);
        console.error(`[hero.js layer error in ${name} at camY=${Math.round(camY)}]:`, err);
      }
    } finally {
      ctx.restore();
      layerStats[name].lastMs = performance.now() - t0;
    }
  }

  function updateDebugOverlay() {
    if (!isDebug || !debugOverlayEl) return;
    const thrown = Object.entries(layerStats).filter(([_, s]) => s.errorCount > 0);
    const thrownHtml = thrown.length === 0
      ? '<span style="color:#10B981;">0 errors</span>'
      : thrown.map(([n, s]) => `<div style="color:#EF4444;">${n}: ${s.lastError} (${s.errorCount}x)</div>`).join('');

    const curDocH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    const layerMsList = Object.entries(layerStats).map(([n, s]) => `${n}: ${s.lastMs.toFixed(2)}ms`).join(' | ');

    debugOverlayEl.innerHTML = `
      <div style="font-weight:700;color:#38BDF8;margin-bottom:4px;">SYSTEM DEBUGGER (?debug=1)</div>
      <div><strong>Errors:</strong> ${thrownHtml}</div>
      <div><strong>camY:</strong> ${Math.round(camY)}px | <strong>traceWorldY:</strong> ${Math.round(traceWorldY)}px</div>
      <div><strong>DocHeight:</strong> ${curDocH}px vs totalDocHeight: ${Math.round(totalDocHeight)}px</div>
      <div><strong>Anchors:</strong> ${domAnchors.length} | <strong>trunkScreenX:</strong> ${trunkScreenX}px</div>
      <div style="margin-top:4px;color:#A1A1AA;font-size:10px;word-break:break-all;"><strong>Layers:</strong> ${layerMsList}</div>
    `;
  }

  // -------------------------------------------------------------
  // 11. MAIN RENDER LOOP
  // -------------------------------------------------------------
  let targetScrollY = window.scrollY;
  let camY = window.scrollY;
  let lastCamY = window.scrollY;
  let targetTraceWorldY = window.scrollY + window.innerHeight * 0.45;
  let traceWorldY = targetTraceWorldY;

  window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY;
    targetTraceWorldY = window.scrollY + window.innerHeight * 0.45;
    updateLiveReadout(targetScrollY);
  }, { passive: true });

  let lastTime = performance.now();
  let isPageVisible = !document.hidden;

  function renderStaticFrame() {
    targetScrollY = window.scrollY;
    camY = targetScrollY;
    traceWorldY = targetScrollY + window.innerHeight * 0.45;
    updateActivations(camY);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1.0;
    fillCanvasBg();
safe('proceduralSpine', () => drawProceduralSpineWithDates(0));
    safe('scrubbedBranches', () => drawScrubbedBranches(0));
    safe('traceWavefront', () => drawTraceWavefront(0));
    safe('sectionHUD', () => drawSectionHUD());

    if (pendingDomUpdates.length > 0) {
      for (let i = 0; i < pendingDomUpdates.length; i++) {
        const u = pendingDomUpdates[i];
        if (u.type === 'attr') {
          u.el.setAttribute(u.name, u.val);
        } else if (u.type === 'style') {
          u.el.style.setProperty(u.name, u.val);
        } else if (u.type === 'stats') {
          updateCardStats(u.el, u.val);
        }
      }
      pendingDomUpdates.length = 0;
    }

    updateLiveReadout(camY, true);
    if (isDebug) updateDebugOverlay();
  }

  function render(now) {
    if (!isPageVisible) return;
    if (prefersReducedMotion) {
      renderStaticFrame();
      return;
    }

    requestAnimationFrame(render);

    const dt = Math.min(now - lastTime, 40);
    lastTime = now;
    const timeSec = now * 0.001;

    // Camera damping with snap
    if (Math.abs(targetScrollY - camY) < 0.5) {
      camY = targetScrollY;
    } else {
      camY += (targetScrollY - camY) * 0.22;
    }
    if (Math.abs(targetTraceWorldY - traceWorldY) < 0.5) {
      traceWorldY = targetTraceWorldY;
    } else {
      traceWorldY += (targetTraceWorldY - traceWorldY) * 0.24;
    }
    updateActivations(camY);

    // Reset canvas transform & alpha
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalAlpha = 1.0;
    fillCanvasBg();

    // 1. HERO MESH HANDOFF (FIRST 100VH)
// 2. PROCEDURAL SPINAL HIGHWAY & RESUME DATE STAMPS
    safe('proceduralSpine', () => drawProceduralSpineWithDates(timeSec));

    // 3. SCRUBBED AXON BRANCHES & ARRIVAL REVEALS
    safe('scrubbedBranches', () => drawScrubbedBranches(timeSec));

    // 4. ACTION POTENTIAL COMETS (SPINE & BRANCHES)
    safe('actionPotentials', () => updateAndDrawActionPotentials(dt, timeSec));

    // 5. LEADING SCROLL SPARK (WAVEFRONT)
    safe('traceWavefront', () => drawTraceWavefront(timeSec));

    // 6. SECTION HUD
    safe('sectionHUD', () => drawSectionHUD());

    // Flush batched DOM updates at end of frame
    if (pendingDomUpdates.length > 0) {
      for (let i = 0; i < pendingDomUpdates.length; i++) {
        const u = pendingDomUpdates[i];
        if (u.type === 'attr') {
          u.el.setAttribute(u.name, u.val);
        } else if (u.type === 'style') {
          u.el.style.setProperty(u.name, u.val);
        } else if (u.type === 'stats') {
          updateCardStats(u.el, u.val);
        }
      }
      pendingDomUpdates.length = 0;
    }

    if (isDebug) updateDebugOverlay();
  }

  // -------------------------------------------------------------
  // 12. INITIALIZATION & ROBUST RESIZEOBSERVER
  // -------------------------------------------------------------
  window.addEventListener('themechange', () => { if (prefersReducedMotion) renderStaticFrame(); });
  resize();

  window.addEventListener('resize', () => {
    window.addEventListener('themechange', () => { if (prefersReducedMotion) renderStaticFrame(); });
  resize();
  }, { passive: true });

  let remeasureDebounce = null;
  let lastBodyHeight = document.body.scrollHeight;

  function triggerRemeasure() {
    if (remeasureDebounce) clearTimeout(remeasureDebounce);
    remeasureDebounce = setTimeout(() => {
      measureTrunkPosition();
      measureAnchors();
      measureSectionBounds();
    }, 250); // Throttled to once per 250ms
  }

  window.remeasureConnectome = triggerRemeasure;
  window.heroLayerStats = layerStats;
  window.heroTrunkScreenX = () => trunkScreenX;

  if (typeof ResizeObserver !== 'undefined') {
    const bodyRo = new ResizeObserver((entries) => {
      const curHeight = document.body.scrollHeight;
      // Only fire when body height changes by more than 2px
      if (Math.abs(curHeight - lastBodyHeight) > 2) {
        lastBodyHeight = curHeight;
        triggerRemeasure();
      }
    });
    bodyRo.observe(document.body);
  }

  // Visibility Change Listener
  document.addEventListener('visibilitychange', () => {
    isPageVisible = !document.hidden;
    if (isPageVisible && !prefersReducedMotion) {
      lastTime = performance.now();
      requestAnimationFrame(render);
    }
  });

  // Reduced motion single static frame re-render on scroll
  let reducedScrollScheduled = false;
  window.addEventListener('scroll', () => {
    targetScrollY = window.scrollY;
    targetTraceWorldY = window.scrollY + window.innerHeight * 0.45;

    if (prefersReducedMotion) {
      if (!reducedScrollScheduled) {
        reducedScrollScheduled = true;
        requestAnimationFrame(() => {
          renderStaticFrame();
          reducedScrollScheduled = false;
        });
      }
    }
  }, { passive: true });

  updateLiveReadout(window.scrollY, true);
  if (prefersReducedMotion) {
    renderStaticFrame();
  } else {
    requestAnimationFrame(render);
  }

})();
