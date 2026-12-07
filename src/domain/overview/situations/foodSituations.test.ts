import { describe, expect, it } from 'vitest';
import { overviewCandidates } from '../overviewCandidates';
import { input, spend } from '../overview.testing';

type Sums = { delivery: number; cafe: number };

const month = (date: string, { delivery, cafe }: Sums) => [
  spend(`${date}-03`, 100000 - delivery - cafe, 'groceries'),
  spend(`${date}-04`, delivery, 'delivery'),
  spend(`${date}-05`, cafe, 'cafe'),
];

const idsWith = (delivery: number, cafe: number): string[] => {
  const usual = { delivery: 20000, cafe: 20000 };
  const earlier = ['2026-09', '2026-10'].flatMap((date) => month(date, usual));
  const operations = [...earlier, ...month('2026-11', { delivery, cafe })];
  return overviewCandidates(input(operations)).map((c) => c.id);
};

describe('foodSituations', () => {
  it('notices more cafés and more eating out', () => {
    expect(idsWith(20000, 40000)).toEqual(expect.arrayContaining(['restaurants', 'eating-out']));
  });

  it('notices more delivery', () => {
    expect(idsWith(40000, 20000)).toContain('delivery');
  });

  it('praises home food only when eating out as a whole went down', () => {
    expect(idsWith(10000, 10000)).toContain('home-food');
    expect(idsWith(5000, 40000)).not.toContain('home-food');
  });

  it('says food is as usual', () => {
    expect(idsWith(20000, 20000)).toContain('food-usual');
  });
});
