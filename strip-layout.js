export const STRIP_SPECS = {
  '2x6': { width: 600, height: 1800, strips: 1 },
  '4x6': { width: 1200, height: 1800, strips: 2 },
  a4: { width: 2480, height: 3508, strips: 4 },
  letter: { width: 2550, height: 3300, strips: 4 }
};

export function computeFrameRects(format = '2x6', opts = {}) {
  const spec = STRIP_SPECS[format] || STRIP_SPECS['2x6'];
  const frames = opts.frames ?? 4;
  const pad = opts.padding ?? 36;
  const gap = opts.gap ?? 28;
  const footer = opts.footer ?? 210;
  const stripW = 600;
  const stripH = 1800;
  const frameW = stripW - pad * 2;
  const frameH = Math.floor((stripH - pad - footer - gap * (frames - 1)) / frames);
  const rects = Array.from({ length: frames }, (_, i) => ({
    x: pad,
    y: pad + i * (frameH + gap),
    w: frameW,
    h: frameH
  }));
  return { width: spec.width, height: spec.height, strips: spec.strips, rects };
}
