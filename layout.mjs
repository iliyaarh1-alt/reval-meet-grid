/** Balanced, gap-aware partitions in CSS pixels. No DOM dependencies.
 * Rectangles follow input order and fill the available stage completely.
 */
export function layout(count, width, height, gap = 12) {
  if (!Number.isInteger(count) || count < 1 || width <= 0 || height <= 0) return [];
  const g = Math.max(0, Math.min(gap, Math.min(width, height) / (count * 2)));
  if (count === 1) return [{x: 0, y: 0, width, height}];
  if (count === 2) {
    const wide = width >= height;
    const w = wide ? (width - g) / 2 : width;
    const h = wide ? height : (height - g) / 2;
    return [0, 1].map(i => ({x: wide ? i * (w + g) : 0, y: wide ? 0 : i * (h + g), width: w, height: h}));
  }
  // Score both horizontal rows and vertical columns. A balanced final
  // row/column avoids the single leftover thumbnail of a fixed CSS grid.
  let best = Infinity, result = [];
  for (const columns of [false, true]) {
    const across = columns ? height : width;
    const down = columns ? width : height;
    for (let lines = 1; lines <= count; lines++) {
      if (count === 4 && width < height && lines !== 2) continue;
      const base = Math.floor(count / lines), extra = count % lines;
      const sizes = Array.from({length: lines}, (_, i) =>
        base + Number(columns ? i >= lines - extra : i < extra));
      // Share some spare space with the denser lines to reduce area differences.
      const weights = sizes.map(n => Math.pow(n, 0.32));
      const unit = (down - (lines - 1) * g) / weights.reduce((s,n) => s+n, 0);
      let offset = 0, score = 0;
      const rects = [];
      sizes.forEach((n, i) => {
        const a = (across - (n - 1) * g) / n, b = unit * weights[i];
        const w = columns ? b : a, h = columns ? a : b;
        const ratio = w / h;
        score += n * (Math.log(ratio / (width < height && count >= 4 ? 1.05 : 1.48)) ** 2
          + 0.35 * Math.log(w * h * count / (width * height)) ** 2
          + 2 * Math.max(0, Math.log(ratio / 2.15)) ** 2);
        for (let j = 0; j < n; j++) {
          const start = j * (a + g);
          rects.push({x: columns ? offset : start, y: columns ? start : offset, width: w, height: h});
        }
        offset += b + g;
      });
      if (score < best - 1e-8) { best = score; result = rects; }
    }
  }
  return result;
}
