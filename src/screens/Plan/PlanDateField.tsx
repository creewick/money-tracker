import { DateField } from '../../ui/Form/DateField';
import type { PlanSectionProps } from './PlanSectionProps';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

export function PlanDateField({ plan, update }: PlanSectionProps): React.JSX.Element {
  const change = (date: string): void => {
    if (DATE_PATTERN.test(date)) update({ date });
  };
  const label = plan.repeat === 'once' ? 'Дата' : 'Дата первого платежа';
  return <DateField label={label} value={plan.date} onChange={change} />;
}
