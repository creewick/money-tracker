import { storage } from '../app/storage';
import { saveClosedTips } from '../data/saveClosedTips';
import { closedTipsState } from './closedTipsState';
import { tipsSaveQueue } from './tipsSaveQueue';

export function updateClosedTips(closed: readonly string[]): void {
  closedTipsState.set(closed);
  tipsSaveQueue.push(() => saveClosedTips(storage, closed));
}
