import { useEffect, useRef, useState } from 'react';
import { gaugeInitialAngle } from './gaugeInitialAngle';
import { runGauge } from './runGauge';

export function useGaugeAngle(target: number): number {
  const [angle, setAngle] = useState(() => gaugeInitialAngle(target));
  const shown = useRef(angle);
  useEffect(() => {
    shown.current = angle;
  }, [angle]);
  useEffect(() => runGauge({ from: shown.current, to: target, onFrame: setAngle }), [target]);
  return angle;
}
