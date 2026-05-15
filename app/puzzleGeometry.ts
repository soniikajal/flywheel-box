/**
 * Counts 1–4: rounded rects (same path structure, morph in place).
 * Count 5: referencePaths.ts
 */

import { REFERENCE_PATHS } from './referencePaths';

const P = 14;
const INNER_W = 360 - P * 2;
const INNER_H = 500 - P * 2;
const G = 8;

function roundedRect(x: number, y: number, w: number, h: number, r: number): string {
  const x2 = x + w;
  const y2 = y + h;
  const cr = Math.min(r, w / 2, h / 2);
  return [
    `M ${x + cr} ${y}`,
    `H ${x2 - cr}`,
    `Q ${x2} ${y} ${x2} ${y + cr}`,
    `V ${y2 - cr}`,
    `Q ${x2} ${y2} ${x2 - cr} ${y2}`,
    `H ${x + cr}`,
    `Q ${x} ${y2} ${x} ${y2 - cr}`,
    `V ${y + cr}`,
    `Q ${x} ${y} ${x + cr} ${y}`,
    'Z',
  ].join(' ');
}

/** Target boxes that rects grow into before puzzle crossfade */
const TARGET: [number, number, number, number][] = [
  [P, P, 168 - G - P, 176 - G - P],
  [168 + G, P, 360 - P - 168 - G, 268 - P],
  [P, 176 + G, 156 - G - P, 402 - G - 176 - G],
  [156 + G, 218 + G, 360 - P - 156 - G, 402 - G - 218 - G],
  [P, 402 + G, INNER_W, 500 - P - 402 - G],
];

function layoutRect(index: number, count: number): [number, number, number, number] {
  const c = Math.max(count, index + 1);

  if (c === 1) {
    const w = INNER_W * 0.68;
    const h = INNER_H * 0.48;
    return [P + (INNER_W - w) / 2, P + (INNER_H - h) / 2, w, h];
  }
  if (c === 2) {
    const w = (INNER_W - G) / 2;
    const h = INNER_H * 0.48;
    const y = P + (INNER_H - h) / 2;
    if (index === 0) return [P, y, w, h];
    return [P + w + G, y, w, h];
  }
  if (c === 3) {
    const topH = INNER_H * 0.34;
    const w = (INNER_W - G) / 2;
    if (index === 0) return [P, P, w, topH];
    if (index === 1) return [P + w + G, P, w, topH];
    return [P, P + topH + G, INNER_W, INNER_H - topH - G];
  }
  if (c === 4) {
    // 2×2 grid, close to final layout
    const w = (INNER_W - G) / 2;
    const h = (INNER_H * 0.56 - G) / 2;
    const y1 = P + h + G;
    if (index === 0) return [P, P, w, h];
    if (index === 1) return [P + w + G, P, w, h];
    if (index === 2) return [P, y1, w, h];
    return [P + w + G, y1, w, h];
  }
  return TARGET[index];
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function layoutRectProgress(index: number, count: number): [number, number, number, number] {
  const base = layoutRect(index, count);
  const target = TARGET[index];
  if (count >= 4) {
    const t = count === 4 ? 0.55 : 1;
    return [
      lerp(base[0], target[0], t),
      lerp(base[1], target[1], t),
      lerp(base[2], target[2], t),
      lerp(base[3], target[3], t),
    ];
  }
  return base;
}

export function getShapePath(shapeIndex: number, count: number): string {
  if (count >= 5) return REFERENCE_PATHS[shapeIndex];
  const [x, y, w, h] = layoutRectProgress(shapeIndex, count);
  return roundedRect(x, y, w, h, 26);
}

export const SHAPE_COLORS = ['#FF8C42', '#FFD95A', '#C9A8E8', '#87CEEB', '#AADB1E'];
