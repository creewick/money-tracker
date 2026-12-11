import { DAY_FORMS } from '../../../domain/format/DAY_FORMS';
import { plural } from '../../../domain/format/plural';
import type { Payday } from '../../../domain/payday/Payday';
import { CardValue } from '../../../ui/GlassCard/CardValue';

export function PaydayDays({ payday: { days } }: { payday: Payday }): React.JSX.Element {
  const [value, unit] = days === 0 ? ['Сегодня'] : [String(days), plural(days, DAY_FORMS)];
  return <CardValue unit={unit}>{value}</CardValue>;
}
