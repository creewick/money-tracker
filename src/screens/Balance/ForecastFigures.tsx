import type { FlowKind } from '../../domain/forecast/FlowKind';
import { ForecastBar } from './ForecastBar';
import { ForecastCells } from './ForecastCells';

type Props = { kind: FlowKind; fact: number; total: number; past: boolean; scale: number };

export function ForecastFigures({ kind, fact, total, past, scale }: Props): React.JSX.Element {
  return (
    <>
      <ForecastCells kind={kind} fact={fact} total={total} past={past} />
      <ForecastBar kind={kind} fact={fact} total={total} scale={scale} />
    </>
  );
}
