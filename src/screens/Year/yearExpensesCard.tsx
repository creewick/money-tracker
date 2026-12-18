import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { monthlyCard } from './monthlyCard';
import type { MonthlyLook } from './MonthlyLook';
import type { YearFigures } from './YearFigures';
import { YEAR_LOOKS } from './YEAR_LOOKS';

const SPEC: MonthlyLook = {
  look: YEAR_LOOKS.expenses,
  tone: 'expense',
  pick: (m) => m.expenses,
  topWord: 'Дороже всего',
};

export function yearExpensesCard(figures: YearFigures, onOpen: () => void): GlassCardProps {
  return { ...monthlyCard(figures, SPEC), onOpen };
}
