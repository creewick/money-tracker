type Gap = { previous: number; size: number; middle: number };

export function rowBoundary(upper: number, lower: number, columnYs: readonly number[]): number {
  const inside = columnYs.filter((y) => y < upper && y > lower).sort((a, b) => b - a);
  const start: Gap = { previous: upper, size: -1, middle: upper };
  return [...inside, lower].reduce(widerGap, start).middle;
}

function widerGap(gap: Gap, y: number): Gap {
  const size = gap.previous - y;
  if (size <= gap.size) return { ...gap, previous: y };
  return { previous: y, size, middle: (gap.previous + y) / 2 };
}
