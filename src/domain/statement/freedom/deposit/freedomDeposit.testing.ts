import type { TextItem } from '../../TextItem';
import { centered } from '../freedomFixtures.testing';

export const FAKE_DEPOSIT_IBAN = 'KZ00551A000000009KZT';

function line(y: number, cells: readonly (readonly [number, string])[], page = 1): TextItem[] {
  return cells.map(([x, text]) => ({ page, x, y, text }));
}

type Row = { y: number; date: string; amount: string; description: readonly string[] };

function depositRow({ y, date, amount, description }: Row): TextItem[] {
  return [
    ...line(
      y,
      [
        [70, date],
        [391, amount],
        [491, amount],
      ],
      2,
    ),
    ...centered({ page: 2, y, x: 154, lines: description }),
  ];
}

export function depositStatement(closing: string): TextItem[] {
  return [
    ...line(711, [[423, 'АО "Фридом Банк Казахстан"']]),
    ...line(538, [[57, 'Выписка по депозиту "Тест"']]),
    ...line(507, [[57, 'за период с 01.03.2030 по 31.03.2030']]),
    ...line(416, [
      [60, 'Номер счета:'],
      [163, FAKE_DEPOSIT_IBAN],
    ]),
    ...line(453, [
      [306, 'Остаток на начало периода:'],
      [495, '1 000.00 ₸'],
    ]),
    ...line(392, [
      [311, 'Остаток на конец месяца:'],
      [506, closing],
    ]),
    ...depositRow({
      y: 689,
      date: '02.03.2030',
      amount: '2 000,00 ₸',
      description: ['Прием вклада по договору', 'Вкладчик: TEST'],
    }),
    ...depositRow({
      y: 640,
      date: '03.03.2030',
      amount: '12,50 ₸',
      description: ['Выплата процентов по вкладу №', 'за период', 'Вкладчик', 'TEST'],
    }),
    ...depositRow({
      y: 590,
      date: '03.03.2030',
      amount: '-500,00 ₸',
      description: ['Выплата вклада по Договору №', 'Вкладчик: TEST'],
    }),
  ];
}
