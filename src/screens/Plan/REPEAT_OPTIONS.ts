import type { SelectOption } from '../../ui/Form/SelectOption';

export const REPEAT_OPTIONS: readonly SelectOption[] = [
  { value: 'once', label: 'Один раз' },
  { value: 'week', label: 'Раз в неделю' },
  { value: 'biweek', label: 'Раз в 2 недели' },
  { value: 'month', label: 'Раз в месяц' },
  { value: 'quarter', label: 'Раз в 3 месяца' },
  { value: 'halfyear', label: 'Раз в 6 месяцев' },
  { value: 'year', label: 'Раз в год' },
];
