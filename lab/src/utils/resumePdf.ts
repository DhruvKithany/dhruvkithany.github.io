const pdfDocCache = new Map<string, Promise<any>>();

/**
 * Loads and caches a PDFDocumentProxy via pdfjs-dist so both the 3D laptop
 * display and the in-panel Resume viewer share one single source of truth.
 */
export async function loadPdfDocument(url: string): Promise<any> {
  const cached = pdfDocCache.get(url);
  if (cached) return cached;

  const promise = (async () => {
    const pdfjsLib = await import('pdfjs-dist');
    if (!pdfjsLib.GlobalWorkerOptions.workerSrc) {
      pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url
      ).toString();
    }
    const loadingTask = pdfjsLib.getDocument({ url });
    return loadingTask.promise;
  })();

  pdfDocCache.set(url, promise);
  try {
    return await promise;
  } catch (err) {
    pdfDocCache.delete(url);
    throw err;
  }
}

/**
 * Renders Page 1 of the live resume PDF into a dark-framed Preview window canvas
 * sized >= 1024px so name, triple major, and Dec 2027 read clearly on the laptop.
 */
export async function renderResumeLaptopCanvas(url: string): Promise<HTMLCanvasElement> {
  const doc = await loadPdfDocument(url);
  const page = await doc.getPage(1);

  const canvasW = 1200;
  const canvasH = 880;
  const titleBarH = 38;
  const pageDrawW = 1040;

  const baseVp = page.getViewport({ scale: 1 });
  const scale = pageDrawW / baseVp.width;
  const viewport = page.getViewport({ scale });

  const pageCanvas = document.createElement('canvas');
  pageCanvas.width = Math.ceil(viewport.width);
  pageCanvas.height = Math.ceil(viewport.height);
  const pCtx = pageCanvas.getContext('2d');
  if (!pCtx) throw new Error('Unable to create offscreen PDF page canvas');

  pCtx.fillStyle = '#fcfaf4';
  pCtx.fillRect(0, 0, pageCanvas.width, pageCanvas.height);

  await page.render({
    canvasContext: pCtx,
    canvas: pageCanvas,
    viewport,
  }).promise;

  const out = document.createElement('canvas');
  out.width = canvasW;
  out.height = canvasH;
  const ctx = out.getContext('2d');
  if (!ctx) throw new Error('Unable to create laptop screen canvas');

  // Dark slate macOS Preview-style PDF window backdrop
  ctx.fillStyle = '#18191d';
  ctx.fillRect(0, 0, canvasW, canvasH);

  // Subtle top document bar
  ctx.fillStyle = '#22242a';
  ctx.fillRect(0, 0, canvasW, titleBarH);
  ctx.fillStyle = 'rgba(244,243,239,0.12)';
  ctx.fillRect(0, titleBarH - 1, canvasW, 1);

  const dotColors = ['#8c4b45', '#8c723e', '#466e56'];
  dotColors.forEach((c, idx) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(20 + idx * 16, titleBarH / 2, 4.5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#c8c3b8';
  ctx.font = '500 14px "Roboto Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('Dhruv_Kithany_Resume__Website.pdf  —  Page 1 of 1', canvasW / 2, 24);
  ctx.textAlign = 'left';

  // Draw the top section of rendered Page 1 scaled cleanly across the display
  const destX = (canvasW - pageDrawW) / 2;
  const destY = titleBarH + 14;
  const visibleH = canvasH - destY - 12;

  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(destX + 4, destY + 6, pageDrawW, visibleH);

  ctx.drawImage(
    pageCanvas,
    0,
    0,
    pageCanvas.width,
    Math.min(pageCanvas.height, visibleH),
    destX,
    destY,
    pageDrawW,
    visibleH
  );

  // Right scrollbar indicator showing full page continues downward
  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  ctx.fillRect(canvasW - 14, destY, 6, visibleH);
  ctx.fillStyle = 'rgba(216,162,74,0.65)';
  ctx.fillRect(canvasW - 14, destY, 6, Math.round(visibleH * (visibleH / pageCanvas.height)));

  return out;
}
