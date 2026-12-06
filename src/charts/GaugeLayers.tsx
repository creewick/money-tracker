import type { GaugeRun } from './GaugeRun';
import { GaugeMark } from './GaugeMark';
import { GaugeMasked } from './GaugeMasked';
import { GaugeMask } from './GaugeMask';
import { useGaugeMaskId } from './useGaugeMaskId';

type Props = { run: GaugeRun; forecastShare: number | undefined };

export function GaugeLayers({ run, forecastShare }: Props): React.JSX.Element {
  const id = useGaugeMaskId();
  return (
    <>
      <GaugeMask id={id} />
      <GaugeMasked id={id} run={run} forecastShare={forecastShare} />
      <GaugeMark />
    </>
  );
}
