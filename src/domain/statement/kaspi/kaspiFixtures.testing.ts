import type { TextItem } from '../TextItem';

type Cell = readonly [x: number, text: string];

export const FAKE_IBAN_FULL = 'KZ00TEST000000000001';
export const FAKE_CONTRACT = 'D00000000-001';
export const FAKE_DEPOSIT_IBAN = 'KZ00722T000000000001';

export function row(y: number, cells: readonly Cell[], page = 1): TextItem[] {
  return cells.map(([x, text]) => ({ page, x, y, text }));
}

export function text(y: number, value: string, page = 1): TextItem[] {
  return row(y, [[40, value]], page);
}

const COLUMN = { date: 40, amount: 100, operation: 230, details: 320 } as const;

type OperationCells = readonly [date: string, amount: string, operation: string, details: string];

export function operationRow(
  y: number,
  [date, amount, operation, details]: OperationCells,
): TextItem[] {
  return row(y, [
    [COLUMN.date, date],
    [COLUMN.amount, amount],
    [COLUMN.operation, operation],
    [COLUMN.details, details],
  ]);
}

export function continuationRow(y: number, middle: string, details = ''): TextItem[] {
  const cells: Cell[] = [[COLUMN.operation, middle]];
  return row(y, details === '' ? cells : [...cells, [COLUMN.details, details]]);
}

export const CARD_HEADER: TextItem[] = [
  ...text(800, 'АО «Kaspi Bank»'),
  ...text(790, 'ВЫПИСКА'),
  ...text(780, 'по Kaspi Gold за период с 01.11.26 по 03.11.26'),
  ...text(770, `Номер счёта: ${FAKE_IBAN_FULL}`),
  ...text(760, 'Доступно на 01.11.26: + 10 000,00 ₸'),
  ...text(750, 'Доступно на 03.11.26: + 5 000,00 ₸'),
  ...row(700, [
    [COLUMN.date, 'Дата'],
    [COLUMN.amount, 'Сумма'],
    [COLUMN.operation, 'Операция'],
    [COLUMN.details, 'Детали'],
  ]),
];

export const CARD_STATEMENT: TextItem[] = [
  ...CARD_HEADER,
  ...operationRow(680, ['01.11.26', '- 2 000,00 ₸', 'Покупка', 'TEST SHOP']),
  ...operationRow(670, ['02.11.26', '- 500,00 ₸', 'Покупка', 'TEST CAFE']),
  ...operationRow(660, ['02.11.26', '- 500,00 ₸', 'Покупка', 'TEST CAFE']),
  ...operationRow(650, ['03.11.26', '- 3 000,00 ₸', 'Перевод', 'Test Person']),
  ...continuationRow(645, '(За обед)'),
  ...operationRow(640, ['03.11.26', '+ 1 000,00 ₸', 'Пополнение', 'Test Person']),
  ...text(600, 'Сумма заблокирована банком'),
  ...operationRow(590, ['04.11.26', '- 1,00 ₸', 'Покупка', 'AFTER TABLE']),
];

const DEPOSIT_COLUMN = {
  date: 57,
  amount: 128,
  operation: 200,
  details: 276,
  balance: 485,
} as const;

type DepositCells = readonly [
  date: string,
  amount: string,
  operation: string,
  details: string,
  balance: string,
];

export function depositRow(
  y: number,
  [date, amount, operation, details, balance]: DepositCells,
): TextItem[] {
  return row(y, [
    [DEPOSIT_COLUMN.date, date],
    [DEPOSIT_COLUMN.amount, amount],
    [DEPOSIT_COLUMN.operation, operation],
    [DEPOSIT_COLUMN.details, details],
    [DEPOSIT_COLUMN.balance, balance],
  ]);
}

type DepositHeader = { from: string; to: string; opening: string; closing: string };

export function depositHeader({ from, to, opening, closing }: DepositHeader): TextItem[] {
  return [
    ...text(715, 'ВЫПИСКА'),
    ...text(697, `По Депозиту за период с ${from} по ${to}`),
    ...row(655, [
      [50, 'Test'],
      [272, 'Номер договора:'],
      [375, FAKE_CONTRACT],
    ]),
    ...row(638, [
      [50, 'User'],
      [272, 'Номер счета:'],
    ]),
    ...row(635, [[375, FAKE_DEPOSIT_IBAN]]),
    ...row(622, [
      [50, `На Депозите ${to}:`],
      [193, `${closing} ₸`],
      [272, 'Валюта счета:'],
      [375, 'теңге'],
    ]),
    ...text(517, 'Краткое содержание операций по депозиту:'),
    ...row(504, [
      [50, `На Депозите ${from}`],
      [196, `${opening} ₸`],
    ]),
    ...row(491, [
      [57, 'Пополнения'],
      [235, '0,00 ₸'],
    ]),
    ...row(412, [
      [50, `На Депозите ${to}`],
      [207, `${closing} ₸`],
    ]),
    ...row(375, [
      [64, 'Дата'],
      [153, 'Сумма'],
      [200, 'Операция'],
      [276, 'Детали'],
      [487, 'На Депозите'],
    ]),
  ];
}

export const DEPOSIT_STATEMENT: TextItem[] = [
  ...depositHeader({
    from: '01.11.26',
    to: '30.11.26',
    opening: '100 000,00',
    closing: '150 500,00',
  }),
  ...depositRow(361, ['05.11.26', '+50 000,00 ₸', 'Пополнение', 'С карты', '150 000,00 ₸']),
  ...depositRow(348, ['30.11.26', '+300,00 ₸', 'Вознаграждение', 'Начисление', '150 300,00 ₸']),
  ...depositRow(335, ['30.11.26', '+200,00 ₸', 'Вознаграждение', 'Начисление', '150 500,00 ₸']),
];

export const ONE_DAY_DEPOSIT_STATEMENT: TextItem[] = [
  ...depositHeader({
    from: '15.06.26',
    to: '15.06.26',
    opening: '200 000,00',
    closing: '150 000,00',
  }),
  ...depositRow(361, ['15.06.26', '-50 000,00 ₸', 'Перевод', 'Перевод на карту', '150 000,00 ₸']),
];

export const ONE_DAY_CARD_STATEMENT: TextItem[] = [
  ...text(711, 'Приложение к Справке'),
  ...text(674, 'ВЫПИСКА'),
  ...text(654, 'по Kaspi Gold за период с 15.06.26 по 15.06.26'),
  ...row(605, [
    [40, 'User'],
    [327, 'Номер счета:'],
    [403, FAKE_IBAN_FULL],
  ]),
  ...row(592, [
    [40, 'Доступно на 15.06.26:'],
    [215, '+ 7 000,00 ₸'],
    [327, 'Валюта счета:'],
  ]),
  ...row(532, [[43, 'Краткое содержание операций по карте:']]),
  ...row(516, [
    [43, 'Доступно на 15.06.26'],
    [244, '+ 1 000,00 ₸'],
  ]),
  ...row(421, [
    [49, 'Покупки'],
    [247, '- 4 000,00 ₸'],
  ]),
  ...row(373, [
    [43, 'Доступно на 15.06.26'],
    [233, '+ 7 000,00 ₸'],
  ]),
  ...row(333, [
    [59, 'Дата'],
    [134, 'Сумма'],
    [243, 'Операция'],
    [312, 'Детали'],
  ]),
  ...row(317, [
    [52, '15.06.26'],
    [140, '- 4 000,00 ₸'],
    [257, 'Покупка'],
    [311, 'TEST SHOP'],
  ]),
  ...row(301, [
    [52, '15.06.26'],
    [127, '+ 10 000,00 ₸'],
    [222, 'Поступление со'],
    [311, 'С депозита'],
  ]),
  ...row(285, [[236, 'своего счета']]),
  ...text(265, '- Сумма заблокирована. Банк ожидает подтверждения от платежной системы.'),
];
