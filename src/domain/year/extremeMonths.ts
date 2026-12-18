type ExtremeMonths = { top: number; bottom: number };

export function extremeMonths(values: readonly number[]): ExtremeMonths | null {
  const filled = values.filter((value) => value > 0);
  if (filled.length < 2) return null;
  const [top, bottom] = [Math.max(...filled), Math.min(...filled)];
  return { top: values.indexOf(top), bottom: values.indexOf(bottom) };
}
