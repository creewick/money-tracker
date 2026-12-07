import { describe, expect, it } from 'vitest';
import { groupIntoLines } from '../../groupIntoLines';
import { cardHeader, FAKE_TENGE_IBAN, operation, tableHeader } from '../freedomFixtures.testing';
import { findDollarRate } from './findDollarRate';
import { sampleDollarRate } from './sampleDollarRate';

const header = { page: 1, title: 'Test', iban: FAKE_TENGE_IBAN, balance: '0.00' };
const lines = (dollars: string) =>
  groupIntoLines([
    ...cardHeader({ ...header, issued: '31.03.2030' }),
    ...tableHeader(2),
    ...operation({ page: 2, y: 600, date: '02.03.2030', amount: '-1,222.00 ₸' }),
    ...operation({ page: 2, y: 560, date: '03.03.2030', amount: dollars }),
  ]);

describe('dollar rate of a Freedom statement', () => {
  it('splits the purchase total between tenge and dollar rows', () => {
    expect(sampleDollarRate(lines('-2.00 $'))).toEqual({ rate: 500, dollars: 2 });
    expect(findDollarRate([lines('-2.00 $')])).toBe(500);
  });

  it('ignores a total that gives an implausible rate', () => {
    expect(findDollarRate([lines('-100.00 $')])).toBeNull();
  });
});
