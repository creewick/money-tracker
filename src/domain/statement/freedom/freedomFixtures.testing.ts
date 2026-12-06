import type { TextItem } from '../TextItem';

type Cell = readonly [x: number, text: string];

export const FAKE_TENGE_IBAN = 'KZ00551B000000001KZT';
export const FAKE_SECOND_IBAN = 'KZ00551A000000002KZT';

const COLUMN = { date: 70, amount: 200, currency: 272, operation: 309, details: 384 } as const;
const LINE = 13;

function row(page: number, y: number, cells: readonly Cell[]): TextItem[] {
  return cells.map(([x, text]) => ({ page, x, y, text }));
}

type CardHeader = { page: number; title: string; iban: string; balance: string; issued: string };

export function cardHeader({ page, title, iban, balance, issued }: CardHeader): TextItem[] {
  return [
    ...row(page, 711, [[423, 'АО "Фридом Банк Казахстан"']]),
    ...row(page, 538, [[57, `Выписка по карте ${title}`]]),
    ...row(page, 507, [[57, 'за период с 01.03.2030 по 31.03.2030']]),
    ...row(page, 473, [
      [305, 'Номер счёта'],
      [453, 'Валюта'],
      [515, 'Остаток'],
    ]),
    ...row(page, 453, [
      [305, 'KZ00551B000000003USD'],
      [460, 'USD'],
      [512, '1.25 $'],
    ]),
    ...row(page, 433, [
      [305, iban],
      [461, 'KZT'],
      [507, `${balance} ₸`],
    ]),
    ...row(page, 364, [
      [60, 'Дата:'],
      [139, issued],
    ]),
    ...row(page, 312, [[337, 'Краткое содержание операций по карте:']]),
    ...row(page, 291, [
      [305, 'Покупка'],
      [485, '-2,222.00₸'],
    ]),
  ];
}

export function tableHeader(page: number, y = 630): TextItem[] {
  return row(page, y, [
    [83, 'Дата'],
    [223, 'Сумма'],
    [264, 'Валюта'],
    [321, 'Операция'],
    [452, 'Детали'],
  ]);
}

type Operation = {
  page: number;
  y: number;
  date: string;
  amount: string;
  operation?: readonly string[];
  details?: readonly string[];
};

export function operation({ page, y, date, amount, ...rest }: Operation): TextItem[] {
  const currency = amount.endsWith('$') ? 'USD' : 'KZT';
  return [
    ...row(page, y, [
      [COLUMN.date, date],
      [COLUMN.amount, amount],
      [COLUMN.currency, currency],
    ]),
    ...centered({ page, y, x: COLUMN.operation, lines: rest.operation ?? ['Покупка'] }),
    ...centered({ page, y, x: COLUMN.details, lines: rest.details ?? [] }),
  ];
}

type Block = { page: number; y: number; x: number; lines: readonly string[] };

export function centered({ page, y, x, lines }: Block): TextItem[] {
  const top = y + ((lines.length - 1) * LINE) / 2;
  return lines.flatMap((text, index) => row(page, top - index * LINE, [[x, text]]));
}

export function footer(page: number): TextItem[] {
  return row(page, 56, [[164, 'Подлинность справки можете проверить']]);
}

export const DETAILS_X = COLUMN.details;
