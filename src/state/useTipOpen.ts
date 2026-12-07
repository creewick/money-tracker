import type { TipId } from '../domain/tips/TipId';
import { closedTipsState } from './closedTipsState';
import { useValueStore } from './useValueStore';

export function useTipOpen(id: TipId): boolean {
  const closed = useValueStore(closedTipsState);
  return closed !== null && !closed.includes(id);
}
