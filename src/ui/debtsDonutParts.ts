import type { DonutPart } from '../charts/DonutPart';
import type { DebtTotals } from '../domain/debts/DebtTotals';
import { paletteCss } from './paletteCss';

export function debtsDonutParts({ youOwe, owedToYou }: DebtTotals): DonutPart[] {
  return [
    { value: youOwe, color: paletteCss('red') },
    { value: owedToYou, color: paletteCss('green') },
  ];
}
