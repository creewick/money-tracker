import type { LinePoint } from './LinePoint';

export function valueRuns(values: readonly (number | null)[]): LinePoint[][] {
  const runs: LinePoint[][] = [];
  values.forEach((value, index) => {
    if (value === null) return;
    const run = runs.at(-1);
    if (run?.at(-1)?.index === index - 1) run.push({ index, value });
    else runs.push([{ index, value }]);
  });
  return runs.filter((run) => run.length > 1);
}
