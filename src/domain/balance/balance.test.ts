import { describe, expect, it } from 'vitest';
import { rangeTicks } from '../periods/rangeTicks';
import { balanceMarks } from './balanceMarks';
import { balancePagePoints } from './balancePagePoints';
import { findBalancePoint } from './findBalancePoint';
import { balancePointLabel } from './balancePointLabel';
import type { BalanceTimeline } from './BalanceTimeline';
import { headlineDate } from './headlineDate';
import { buildMonthBalanceLine } from './buildMonthBalanceLine';
import { pageDates } from './pageDates';

const timeline: BalanceTimeline = {
  first: '2026-07-01',
  last: '2026-07-03',
  end: '2026-07-05',
  history: new Map([
    ['2026-07-01', 100],
    ['2026-07-02', 90],
    ['2026-07-03', 80],
  ]),
  forecast: new Map([
    ['2026-07-04', 70],
    ['2026-07-05', 60],
  ]),
};

describe('findBalancePoint', () => {
  it('до последней выписки — факт, после — прогноз', () => {
    expect(findBalancePoint(timeline, '2026-07-02')).toEqual({
      date: '2026-07-02',
      value: 90,
      forecast: false,
    });
    expect(findBalancePoint(timeline, '2026-07-05')).toEqual({
      date: '2026-07-05',
      value: 60,
      forecast: true,
    });
  });

  it('за пределами данных точки нет', () => {
    expect(findBalancePoint(timeline, '2026-06-30')).toBeNull();
    expect(findBalancePoint(timeline, '2026-07-09')).toBeNull();
  });
});

describe('balancePointLabel', () => {
  it('подписывает факт и прогноз по-разному', () => {
    expect(balancePointLabel({ date: '2026-07-03', value: 1, forecast: false })).toBe(
      'Баланс на 3 июля',
    );
    expect(balancePointLabel({ date: '2026-07-31', value: 1, forecast: true })).toBe(
      'Прогноз на 31 июля',
    );
  });
});

describe('pageDates', () => {
  it('для месяца берёт каждый день', () => {
    expect(pageDates({ from: '2026-07-01', to: '2026-07-31' }, 'month', '2026-07-03')).toHaveLength(
      31,
    );
  });

  it('для 3 месяцев — воскресенья, края и день последней выписки', () => {
    const dates = pageDates({ from: '2026-07-01', to: '2026-09-30' }, 'quarter', '2026-07-08');
    expect(dates.slice(0, 4)).toEqual(['2026-07-01', '2026-07-05', '2026-07-08', '2026-07-12']);
    expect(dates.at(-1)).toBe('2026-09-30');
  });

  it('для года — последние дни месяцев', () => {
    const dates = pageDates({ from: '2026-01-01', to: '2026-12-31' }, 'year', '2025-12-31');
    expect(dates).toHaveLength(13);
    expect(dates[1]).toBe('2026-01-31');
  });
});

describe('balancePagePoints', () => {
  it('пропускает дни без данных', () => {
    const points = balancePagePoints(timeline, { from: '2026-06-29', to: '2026-07-05' }, 'week');
    expect(points.map((p) => p.value)).toEqual([100, 90, 80, 70, 60]);
  });
});

describe('balanceMarks', () => {
  it('неделя — дни недели', () => {
    const marks = balanceMarks({ from: '2026-07-06', to: '2026-07-12' }, 'week');
    expect(marks.map((m) => m.text)).toEqual(['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']);
  });

  it('месяц — числа понедельников', () => {
    const marks = balanceMarks({ from: '2026-07-01', to: '2026-07-31' }, 'month');
    expect(marks.map((m) => m.text)).toEqual(['6', '13', '20', '27']);
  });

  it('полгода — короткие названия месяцев, год — первые буквы', () => {
    expect(
      balanceMarks({ from: '2026-01-01', to: '2026-03-31' }, 'quarter').map((m) => m.text),
    ).toEqual(['янв', 'фев', 'мар']);
    expect(
      balanceMarks({ from: '2026-01-01', to: '2026-03-31' }, 'year').map((m) => m.text),
    ).toEqual(['Я', 'Ф', 'М']);
  });
});

describe('rangeTicks', () => {
  it('подбирает круглые деления вокруг диапазона', () => {
    expect(rangeTicks(120_000, 480_000)).toEqual([0, 200_000, 400_000, 600_000]);
  });

  it('раздвигает плоский диапазон', () => {
    const ticks = rangeTicks(1000, 1000);
    expect(ticks[0]).toBeLessThan(1000);
    expect(ticks.at(-1)).toBeGreaterThan(1000);
  });

  it('работает с отрицательными значениями', () => {
    expect(rangeTicks(-50, 40)).toEqual([-50, 0, 50]);
  });
});

describe('buildMonthBalanceLine', () => {
  it('факт до последней выписки, прогноз от неё до конца данных', () => {
    const line = buildMonthBalanceLine(timeline, '2026-07');
    expect(line.fact.slice(0, 5)).toEqual([100, 90, 80, null, null]);
    expect(line.forecast.slice(0, 6)).toEqual([null, null, 80, 70, 60, null]);
    expect(line.fact).toHaveLength(31);
  });
});

describe('headlineDate', () => {
  it('на странице с последней выпиской — её день, иначе конец периода', () => {
    expect(headlineDate({ from: '2026-07-01', to: '2026-07-31' }, '2026-07-03')).toBe('2026-07-03');
    expect(headlineDate({ from: '2026-08-01', to: '2026-08-31' }, '2026-07-03')).toBe('2026-08-31');
  });
});
