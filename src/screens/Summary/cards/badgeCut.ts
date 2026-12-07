const CHIP = 56;
const SMALLEST = 22;
const DIGIT = 8;
const RIGHT_OVERHANG = 8;
const TOP = -8;
const GAP = 2;
const RADIUS = SMALLEST / 2 + GAP;

type BadgeCut = { width: number; mask: string };

export function badgeCut(count: number): BadgeCut {
  const width = SMALLEST + (String(count).length - 1) * DIGIT;
  const left = CHIP + RIGHT_OVERHANG - width - GAP;
  return { width, mask: maskOf(holePath(left, width + 2 * GAP - 2 * RADIUS)) };
}

function holePath(left: number, flat: number): string {
  const arc = (dx: number) => `a${String(RADIUS)} ${String(RADIUS)} 0 0 1 ${String(dx)} `;
  const start = `M${String(left + RADIUS)} ${String(TOP)}h${String(flat)}`;
  return `${start}${arc(0)}${String(2 * RADIUS)}h${String(-flat)}${arc(0)}${String(-RADIUS * 2)}Z`;
}

function maskOf(hole: string): string {
  const box = `0 0 ${String(CHIP)} ${String(CHIP)}`;
  const path = `<path fill-rule='evenodd' d='M0 0H${String(CHIP)}V${String(CHIP)}H0Z${hole}'/>`;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='${box}'>${path}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
