import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { monthlyCard } from './monthlyCard';
import type { MonthlyLook } from './MonthlyLook';
import type { YearFigures } from './YearFigures';
import { YEAR_LOOKS } from './YEAR_LOOKS';

const SPEC: MonthlyLook = {
  look: YEAR_LOOKS.income,
  tone: 'saving',
  pick: (m) => m.income,
  topWord: 'Больше всего',
};

export function yearIncomeCard(figures: YearFigures, onOpen: () => void): GlassCardProps {
  return { ...monthlyCard(figures, SPEC), onOpen };
}
