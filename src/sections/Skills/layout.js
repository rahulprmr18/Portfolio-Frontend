// Pure layout helpers for the sticker board: input sizes, output positions.
// No DOM access here, which keeps them easy to reason about (and to test).

/** Small seeded PRNG (mulberry32), so a given shuffle seed always gives the same scatter. */
export function seededRandom(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Flow items into centred rows, like flex-wrap.
 * @returns {{ positions: Record<string,{x:number,y:number}>, height: number }}
 */
export function tidyLayout(items, width, { pad = 20, gap = 12, rowGap = 14 } = {}) {
  const rows = [];
  let row = { items: [], width: 0, height: 0 };

  for (const item of items) {
    const needed = row.items.length ? row.width + gap + item.w : item.w;
    if (row.items.length && needed > width - pad * 2) {
      rows.push(row);
      row = { items: [], width: 0, height: 0 };
    }
    row.width = row.items.length ? row.width + gap + item.w : item.w;
    row.height = Math.max(row.height, item.h);
    row.items.push(item);
  }
  if (row.items.length) rows.push(row);

  const positions = {};
  let y = pad;
  for (const r of rows) {
    let x = (width - r.width) / 2;
    for (const item of r.items) {
      positions[item.id] = { x, y: y + (r.height - item.h) / 2 };
      x += item.w + gap;
    }
    y += r.height + rowGap;
  }

  return { positions, height: y - rowGap + pad };
}

/**
 * Scatter items across the board with as little overlap as possible:
 * try a handful of random spots for each item and keep the least crowded one.
 */
export function scatterLayout(items, width, height, seed, { pad = 16, margin = 10, attempts = 70 } = {}) {
  const random = seededRandom(seed);
  const placed = [];
  const positions = {};
  // Big stickers first: they are the hardest to fit.
  const sorted = [...items].sort((a, b) => b.w * b.h - a.w * a.h);

  for (const item of sorted) {
    const maxX = Math.max(pad, width - item.w - pad);
    const maxY = Math.max(pad, height - item.h - pad);
    let best = { x: pad, y: pad };
    let bestOverlap = Infinity;

    for (let i = 0; i < attempts; i += 1) {
      const x = pad + random() * (maxX - pad);
      const y = pad + random() * (maxY - pad);
      let overlap = 0;
      for (const p of placed) {
        const ox = Math.min(x + item.w + margin, p.x + p.w) - Math.max(x - margin, p.x);
        const oy = Math.min(y + item.h + margin, p.y + p.h) - Math.max(y - margin, p.y);
        if (ox > 0 && oy > 0) overlap += ox * oy;
      }
      if (overlap < bestOverlap) {
        bestOverlap = overlap;
        best = { x, y };
        if (overlap === 0) break;
      }
    }

    placed.push({ ...best, w: item.w, h: item.h });
    positions[item.id] = best;
  }

  return positions;
}

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
