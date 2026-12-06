import { passedAngle } from './passedAngle';
import type { Reveal } from './Reveal';
import type { RevealInput } from './RevealInput';

export function isRevealed(state: Reveal, { angle, target, forecast }: RevealInput): boolean {
  const crossed = forecast !== null && passedAngle(state.previous, angle, forecast);
  return state.done || angle === target || crossed;
}
