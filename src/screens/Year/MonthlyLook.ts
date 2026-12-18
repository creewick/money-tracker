import type { MonthTotals } from '../../domain/summary/MonthTotals';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';

export type MonthlyLook = {
  look: GlassCardProps;
  tone: 'expense' | 'saving';
  pick: (month: MonthTotals) => number;
  topWord: string;
};
