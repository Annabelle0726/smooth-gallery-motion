const clamp = value => Math.max(0, Math.min(1, value));
const smooth = u => u * u * (3 - 2 * u);
const smoother = u => u ** 3 * (10 - 15 * u + 6 * u ** 2);

/** Evaluate CSS cubic-bezier(x1, 0, x2, 1) at normalized time. */
export function easeInOut(progress, x1 = .38, x2 = .42) {
  const p = clamp(progress);
  if (p === 0 || p === 1) return p;
  let low = 0, high = 1;
  for (let i = 0; i < 22; i++) {
    const u = (low + high) / 2;
    const v = 1 - u;
    const x = 3 * x1 * v ** 2 * u + 3 * x2 * v * u ** 2 + u ** 3;
    if (x < p) low = u;
    else high = u;
  }
  return smooth((low + high) / 2);
}

/** Travel between two stops with a longer slowdown than launch. */
export function stopTravel(progress) {
  const p = clamp(progress);
  const launch = .22, brake = .46;
  const area = 1 - (launch + brake) / 2;
  const integral = u => u ** 3 * (1 - .5 * u);
  if (p < launch) return launch * integral(p / launch) / area;
  if (p > 1 - brake) return 1 - brake * integral((1 - p) / brake) / area;
  return (p - launch / 2) / area;
}

/** Cross slots with matched speed and zero endpoint acceleration. */
export function throughTravel(progress, startTangent, endTangent) {
  const u = clamp(progress), v = 1 - u;
  const from = u * v ** 3 * (1 + 3 * u);
  const to = -(u ** 3) * v * (1 + 3 * v);
  return smoother(u) + from * startTangent + to * endTangent;
}

/** Return the positive scroll distance across a gap. Gaps must be positive. */
export function trackOffset(progress, previousGap, gap, nextGap) {
  const u = clamp(progress), v = 1 - u;
  const startSlope = 2 * previousGap * gap / (previousGap + gap);
  const endSlope = 2 * gap * nextGap / (gap + nextGap);
  return gap * smooth(u) + u * v * (v * startSlope - u * endSlope);
}
