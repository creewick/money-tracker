import type { Plan } from '../../domain/plans/Plan';

export function workdayHint({ laterOnDayOff }: Pick<Plan, 'laterOnDayOff'>): string {
  const side = laterOnDayOff ? 'после него' : 'до него';
  return `Если дата выпадает на выходной, платёж ожидается в ближайший будний день ${side}`;
}
