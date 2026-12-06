import { useState } from 'react';
import { nextReveal } from './nextReveal';
import type { Reveal } from './Reveal';
import { shareAngle } from './shareAngle';

type Input = { angle: number; target: number; forecastShare: number | undefined };

export function useForecastReveal({ angle, target, forecastShare }: Input): boolean {
  const forecast = forecastShare === undefined ? null : shareAngle(forecastShare);
  const key = `${String(target)}|${String(forecast)}`;
  const [reveal, setReveal] = useState<Reveal>({ key, previous: angle, done: angle === target });
  const next = nextReveal(reveal, { key, angle, target, forecast });
  if (next !== reveal) setReveal(next);
  return next.done;
}
