import { isRevealed } from './isRevealed';
import type { Reveal } from './Reveal';
import type { RevealInput } from './RevealInput';

export function nextReveal(state: Reveal, input: RevealInput): Reveal {
  const { key, angle, target } = input;
  if (state.key !== key) return { key, previous: angle, done: angle === target };
  const done = isRevealed(state, input);
  return done === state.done && angle === state.previous ? state : { key, previous: angle, done };
}
