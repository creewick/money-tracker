import { bindScreen } from '../../../app/bindScreen';
import { monthOf } from '../../../domain/dates/monthOf';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { CARD_HUES } from './CARD_HUES';
import { MiniCalendar } from './MiniCalendar';
import { PlannedRows } from './PlannedRows';
import { PlannedTotal } from './PlannedTotal';
import { PlannedValue } from './PlannedValue';
import { scheduleInputFrom } from './scheduleInputFrom';
import type { ScheduleInput } from '../../../domain/plans/ScheduleInput';
import type { SummaryInput } from './SummaryInput';

const FOOT_ITEMS = { wide: 1, large: 12 } as const;
const LOOK = { title: 'Планы', hue: CARD_HUES.planned, artShape: 'fit' } as const;

type Props = { input: ScheduleInput; month: string };

function plannedParts(props: Props): Pick<GlassCardProps, 'children' | 'art' | 'small'> {
  return {
    children: <PlannedValue {...props} />,
    art: <MiniCalendar {...props} />,
    small: { children: <PlannedTotal {...props} /> },
  };
}

function plannedFoot(props: Props, categories: SummaryInput['categories']) {
  const rows = (count: number, spaced: boolean) => (
    <PlannedRows {...props} categories={categories} count={count} spaced={spaced} />
  );
  const large = { foot: rows(FOOT_ITEMS.large, true), side: true, fill: true };
  return { foot: rows(FOOT_ITEMS.wide, false), large };
}

export function plannedCard(summary: SummaryInput): GlassCardProps | null {
  const input = scheduleInputFrom(summary);
  if (input === null) return null;
  const props = { input, month: monthOf(summary.today) };
  const onOpen = bindScreen(summary.open, { name: 'planned' });
  return { ...LOOK, ...plannedParts(props), ...plannedFoot(props, summary.categories), onOpen };
}
