export interface EnvironmentCapabilities {
  webglAvailable: boolean;
  isMobileNarrow: boolean;
  isLowPower: boolean;
  prefersReducedMotion: boolean;
  gateReason: string | null;
}

export function detectCapabilities(): EnvironmentCapabilities {
  if (typeof window === 'undefined') {
    return {
      webglAvailable: true,
      isMobileNarrow: false,
      isLowPower: false,
      prefersReducedMotion: false,
      gateReason: null,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const forced = params.get('mode');

  let webglAvailable = forced !== 'no-webgl';
  if (webglAvailable) {
    try {
      const c = document.createElement('canvas');
      webglAvailable = Boolean(c.getContext('webgl2') || c.getContext('webgl'));
    } catch {
      webglAvailable = false;
    }
  }

  const isMobileNarrow = forced === 'mobile' || window.innerWidth <= 760;
  const nav = navigator as Navigator & { deviceMemory?: number };
  const isLowPower =
    forced === 'lowpower' ||
    (typeof nav.hardwareConcurrency === 'number' && nav.hardwareConcurrency <= 2) ||
    (typeof nav.deviceMemory === 'number' && nav.deviceMemory <= 2);

  const prefersReducedMotion =
    forced === 'reduced' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let gateReason: string | null = null;
  if (!webglAvailable) {
    gateReason = 'WebGL is unavailable in this browser; use the Classic 2D portfolio, resume, or email below.';
  } else if (isLowPower) {
    gateReason = 'Low-power hardware detected; Classic 2D view is recommended, or enter the 3D lab anyway.';
  } else if (isMobileNarrow) {
    gateReason = 'Narrow mobile viewport detected; Classic 2D view is available below, or enter the touch 3D lab.';
  } else if (prefersReducedMotion) {
    gateReason = 'Reduced motion preference detected; animations are disabled if you enter the 3D lab.';
  }

  return {
    webglAvailable,
    isMobileNarrow,
    isLowPower,
    prefersReducedMotion,
    gateReason,
  };
}
