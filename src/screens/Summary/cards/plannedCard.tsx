import { bindScreen } from '../../../app/bindScreen';
import { monthOf } from '../../../domain/dates/monthOf';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { MiniCalendar } from './MiniCalendar';
import { PlannedNext } from './PlannedNext';
import { PlannedValue } from './PlannedValue';
import { scheduleInputFrom } from './scheduleInputFrom';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Планы', hue: CARD_HUES.planned, artShape: 'fit' } as const;

export function plannedCard(summary: SummaryInput): GlassCardProps | null {
  const input = scheduleInputFrom(summary);
  if (input === null) return null;
  const props = { input, month: monthOf(summary.today) };
  const parts = { children: <PlannedValue {...props} />, art: <MiniCalendar {...props} /> };
  const onOpen = bindScreen(summary.open, { name: 'planned' });
  return { ...LOOK, ...parts, foot: <PlannedNext {...props} />, onOpen };
}
