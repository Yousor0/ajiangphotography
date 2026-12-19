// Justified-row layout (the "horizontal" gallery used by Pixieset, Flickr, Squarespace).
//
// Every row spans the full container width and all photos in a row share one height,
// so there are no ragged column bottoms. Rows are chosen with a dynamic-programming
// pass over the whole list (not greedily), which keeps row heights close to the target
// all the way down, including the last row.

// A row may not shrink below this fraction of the target height...
const MIN_RATIO = 0.55;
// ...and a row that can't avoid being taller than this is capped and centred
// (only happens when a lone photo or a very short list can't fill the width).
const MAX_RATIO = 1.6;

/**
 * @param {number[]} aspects   width / height for each photo, in display order
 * @param {number}   width     container content width in px
 * @param {number}   target    ideal row height in px
 * @param {number}   gap       space between photos in px
 * @returns {{ start: number, end: number, height: number, capped: boolean }[]}
 *          rows as [start, end) index ranges with their rendered height
 */
export function justifyRows(aspects, width, target, gap) {
  const n = aspects.length;
  if (!n || width <= 0) return [];

  const rowHeight = (i, j, sum) => (width - gap * (j - i - 1)) / sum;

  // best[j] = lowest total cost of laying out photos [0, j)
  const best = new Float64Array(n + 1).fill(Infinity);
  const from = new Int32Array(n + 1);
  best[0] = 0;

  for (let i = 0; i < n; i++) {
    if (best[i] === Infinity) continue;
    let sum = 0;
    for (let j = i + 1; j <= n; j++) {
      sum += aspects[j - 1];
      const h = rowHeight(i, j, sum);
      const r = h / target;
      // Once the row is too short, adding more photos only makes it shorter.
      if (r < MIN_RATIO && j > i + 1) break;
      // Log error treats "twice as tall" and "half as tall" as equally bad.
      let cost = Math.log(r) ** 2;
      // Over-tall rows read as gaps; make them a last resort.
      if (r > MAX_RATIO) cost += 4 + (r - MAX_RATIO) * 4;
      const total = best[i] + cost;
      if (total < best[j]) {
        best[j] = total;
        from[j] = i;
      }
    }
  }

  const rows = [];
  for (let j = n; j > 0; j = from[j]) {
    const i = from[j];
    let sum = 0;
    for (let k = i; k < j; k++) sum += aspects[k];
    const h = rowHeight(i, j, sum);
    const capped = h > target * MAX_RATIO;
    rows.push({ start: i, end: j, height: capped ? target * MAX_RATIO : h, capped });
  }
  return rows.reverse();
}
