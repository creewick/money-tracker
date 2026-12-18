import { Bars } from '../../charts/Bars';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { monthlyFoot } from './monthlyFoot';
import type { MonthlyLook } from './MonthlyLook';
import { MonthlyValue } from './MonthlyValue';
import { monthValues } from './monthValues';
import type { YearFigures } from './YearFigures';

export function monthlyCard(figures: YearFigures, spec: MonthlyLook): GlassCardProps {
  const { look, tone, pick } = spec;
  const children = <MonthlyValue figures={figures} pick={pick} />;
  const art = <Bars values={monthValues(figures.months, pick)} tone={tone} tight />;
  return { ...look, children, art, foot: monthlyFoot(figures, spec) };
}
