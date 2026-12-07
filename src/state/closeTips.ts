import type { TipId } from '../domain/tips/TipId';
import { closedTipsState } from './closedTipsState';
import { updateClosedTips } from './updateClosedTips';

export function closeTips(ids: readonly TipId[]): void {
  const closed = closedTipsState.get();
  if (closed === null) return;
  const added = ids.filter((id) => !closed.includes(id));
  if (added.length > 0) updateClosedTips([...closed, ...added]);
}
