import type { FlowKind } from '../forecast/FlowKind';
import { roundMoney } from '../money/roundMoney';

export function parsePlanAmount(text: string, flow: FlowKind): number | null {
  const value = Number(text.replace(/\s/g, '').replace(',', '.'));
  if (!Number.isFinite(value) || value < 0) return null;
  return roundMoney(value) * (flow === 'income' ? 1 : -1);
}
