import type { SelectOption } from '../../ui/Form/SelectOption';

export const REPEAT_OPTIONS: readonly SelectOption[] = [
  { value: 'month', label: 'Каждый месяц' },
  { value: 'week', label: 'Каждую неделю' },
  { value: 'year', label: 'Каждый год' },
  { value: 'once', label: 'Один раз' },
];
