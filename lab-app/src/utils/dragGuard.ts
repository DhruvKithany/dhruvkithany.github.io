let blockUntilMs = 0;

export function markCanvasDragClickBlocked(durationMs = 140) {
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  blockUntilMs = now + durationMs;
}

export function isCanvasDragClickBlocked(): boolean {
  if (!blockUntilMs) return false;
  const now = typeof performance !== 'undefined' ? performance.now() : Date.now();
  return now <= blockUntilMs;
}
