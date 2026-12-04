import { useState } from 'react';
import { parsePlanAmount } from '../../domain/plans/parsePlanAmount';
import type { PlanSectionProps } from './PlanSectionProps';
import { usePlanFlow } from './usePlanFlow';

type AmountText = [text: string, change: (text: string) => void];

export function useAmountText({ plan, update }: PlanSectionProps): AmountText {
  const flow = usePlanFlow(plan);
  const [text, setText] = useState(plan.amount === 0 ? '' : String(Math.abs(plan.amount)));
  const change = (value: string): void => {
    setText(value);
    const amount = parsePlanAmount(value, flow);
    if (amount !== null) update({ amount });
  };
  return [text, change];
}
