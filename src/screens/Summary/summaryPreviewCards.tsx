import { CardCaption } from '../../ui/GlassCard/CardCaption';
import { CardValue } from '../../ui/GlassCard/CardValue';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';

export const SUMMARY_PREVIEW_CARDS: readonly GlassCardProps[] = [
  {
    title: 'Баланс',
    hue: 285,
    children: (
      <>
        <CardValue unit="₸">20 000</CardValue>
        <CardCaption>пример данных</CardCaption>
      </>
    ),
    foot: 'Все операции разобраны',
  },
  { title: 'Доходы и расходы', hue: 250 },
  { title: 'До зарплаты', hue: 65, warm: true },
  { title: 'Операции', hue: 250 },
  { title: 'Накопления', hue: 150 },
  { title: 'Категории', hue: 25.8, chroma: 1.006 },
];
