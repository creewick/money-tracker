import { areaPath } from './areaPath';
import { CHART_BOX } from './CHART_BOX';
import type { LinePoint } from './LinePoint';
import { linePath } from './linePath';
import type { LineSeries } from './LineSeries';
import type { Point } from './Point';
import { valueRuns } from './valueRuns';

type Place = (point: LinePoint) => Point;

export function placeSeries(values: readonly (number | null)[], place: Place): LineSeries {
  const runs = valueRuns(values).map((run) => run.map(place));
  return { lines: runs.map(linePath), areas: runs.map((run) => areaPath(run, CHART_BOX.height)) };
}
