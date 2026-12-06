import { describe, expect, it } from 'vitest';
import type { CardStatement } from '../../CardStatement';
import { parseStatements } from '../../parseStatements';
import type { TextItem } from '../../TextItem';
import {
  cardHeader,
  centered,
  DETAILS_X,
  FAKE_SECOND_IBAN,
  FAKE_TENGE_IBAN,
  footer,
  operation,
  tableHeader,
} from '../freedomFixtures.testing';

const FIRST_CARD: TextItem[] = [
  ...cardHeader({
    page: 1,
    title: 'Test Card',
    iban: FAKE_TENGE_IBAN,
    balance: '1,234.50',
    issued: '31.03.2030',
  }),
  ...footer(1),
  ...row2(),
  ...tableHeader(2),
  ...operation({
    page: 2,
    y: 604,
    date: '30.03.2030',
    amount: '-1,111.11 ₸',
    operation: ['Сумма в', 'обработке'],
    details: ['TEST SHOP ALMATY KZ'],
  }),
  ...operation({
    page: 2,
    y: 572,
    date: '29.03.2030',
    amount: '+22,222.00 ₸',
    operation: ['Пополнение'],
    details: ['Перевод вклада по Договору', '№KZ00TEST от', '29.03.2030. Вкладчик: Test'],
  }),
  ...operation({
    page: 2,
    y: 540,
    date: '29.03.2030',
    amount: '-33.00 $',
    details: ['TEST ESIM AMSTERDAM NL'],
  }),
  ...operation({
    page: 2,
    y: 514,
    date: '28.03.2030',
    amount: '+444.00 ₸',
    details: ['Возврат. Отмена покупки TEST TAXI'],
  }),
  ...operation({
    page: 2,
    y: 488,
    date: '27.03.2030',
    amount: '-555.00 ₸',
    operation: ['Платеж'],
    details: ['ТОО "Test Shop" За', 'оплату заказа', 'TEST'],
  }),
  ...operation({
    page: 2,
    y: 450,
    date: '27.03.2030',
    amount: '-6,600.00 ₸',
    operation: ['Перевод'],
    details: ['Test P. Безвозмездный перевод'],
  }),
  ...centered({ page: 2, y: 110, x: DETAILS_X, lines: ['TEST LONG', 'MERCHANT'] }),
  ...footer(2),
  ...operation({ page: 3, y: 703, date: '26.03.2030', amount: '-777.00 ₸', details: ['NAME'] }),
  ...operation({
    page: 3,
    y: 677,
    date: '26.03.2030',
    amount: '-8,800.00 ₸',
    operation: ['Перевод'],
    details: ['Погашение платежа по договору', 'займа № TEST'],
  }),
  ...operation({
    page: 3,
    y: 645,
    date: '25.03.2030',
    amount: '+999.00 ₸',
    operation: ['Перевод'],
    details: ['Перевод валюты Freedom на счет', `${FAKE_TENGE_IBAN}.`],
  }),
  ...footer(3),
];

function row2(): TextItem[] {
  return [
    { page: 2, x: 277, y: 705, text: 'По курсу, установленному Банком на момент выдачи справки.' },
  ];
}

const SECOND_CARD: TextItem[] = [
  ...cardHeader({
    page: 4,
    title: 'Other Card',
    iban: FAKE_SECOND_IBAN,
    balance: '654.00',
    issued: '01.04.2030',
  }),
  ...tableHeader(5, 667),
  ...operation({
    page: 5,
    y: 641,
    date: '20.03.2030',
    amount: '-321.00 ₸',
    details: ['Между своими счетами'],
  }),
];

function cards(): readonly CardStatement[] {
  return parseStatements([...FIRST_CARD, ...SECOND_CARD]).filter((s) => s.kind === 'card');
}

describe('parseStatements: Freedom card', () => {
  const [first, second] = cards();

  it('reads every card of the document with its tenge account', () => {
    expect(cards()).toHaveLength(2);
    expect(first).toMatchObject({
      kind: 'card',
      bank: 'freedom',
      iban: FAKE_TENGE_IBAN,
      from: '2030-03-01',
      to: '2030-03-31',
      opening: null,
      closing: 1234.5,
    });
    expect(second).toMatchObject({ iban: FAKE_SECOND_IBAN, closing: null });
  });

  it('assembles tenge operations from wrapped cells, oldest first', () => {
    expect(first?.operations.map((o) => [o.date, o.amount, o.type, o.merchant])).toEqual([
      ['2030-03-25', 999, 'own_in', `Перевод валюты Freedom на счет ${FAKE_TENGE_IBAN}.`],
      ['2030-03-26', -8800, 'credit', 'Погашение платежа по договору займа № TEST'],
      ['2030-03-26', -777, 'buy', 'TEST LONG MERCHANT NAME'],
      ['2030-03-27', -6600, 'transfer', 'Test P. Безвозмездный перевод'],
      ['2030-03-27', -555, 'buy', 'ТОО "Test Shop" За оплату заказа TEST'],
      ['2030-03-28', 444, 'buy', 'TEST TAXI'],
      [
        '2030-03-29',
        22222,
        'own_in',
        'Перевод вклада по Договору №KZ00TEST от 29.03.2030. Вкладчик: Test',
      ],
      ['2030-03-30', -1111.11, 'buy', 'TEST SHOP ALMATY KZ'],
    ]);
  });

  it('treats a transfer between own accounts as own', () => {
    expect(second?.operations.map((o) => [o.amount, o.type])).toEqual([[-321, 'own_out']]);
  });

  it('rejects a card statement without a period', () => {
    const noPeriod = FIRST_CARD.filter((item) => !item.text.startsWith('за период'));
    expect(() => parseStatements(noPeriod)).toThrow('период');
  });

  it('returns no operations when the table is missing', () => {
    const [card] = parseStatements(
      cardHeader({
        page: 1,
        title: 'X',
        iban: FAKE_TENGE_IBAN,
        balance: '0.00',
        issued: '31.03.2030',
      }),
    );
    expect(card?.kind === 'card' ? card.operations : null).toEqual([]);
  });
});
