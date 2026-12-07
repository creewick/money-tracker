import type { CSSProperties } from 'react';
import { frameClasses } from './frameClasses';
import { shakeStyle } from './shakeStyle';

type State = { index: number; editing: boolean; dragging: boolean; hidden: boolean };

export function frameLook(state: State): { className: string; style: CSSProperties } {
  return { className: frameClasses(state), style: shakeStyle(state.index) };
}
