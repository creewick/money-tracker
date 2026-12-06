import { HATCH } from './HATCH';

const PATTERN = {
  width: HATCH.size,
  height: HATCH.size,
  patternUnits: 'userSpaceOnUse',
  patternTransform: `rotate(${String(HATCH.angle)})`,
} as const;

const mix = (color: string, share: number): string =>
  `color-mix(in srgb, ${color} ${String(share)}%, var(--bg))`;

export function MonthBarHatch({ id, color }: { id: string; color: string }): React.JSX.Element {
  return (
    <defs>
      <pattern id={id} {...PATTERN}>
        <rect width={HATCH.size} height={HATCH.size} style={{ fill: mix(color, HATCH.light) }} />
        <rect width={HATCH.stripe} height={HATCH.size} style={{ fill: mix(color, HATCH.strong) }} />
      </pattern>
    </defs>
  );
}
