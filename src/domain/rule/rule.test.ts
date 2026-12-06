import { describe, expect, it } from 'vitest';
import { depositFlows } from './depositFlows';
import { percentsOf } from './percentsOf';
import { ruleHeadline } from './ruleHeadline';
import { ruleMonth } from './ruleMonth';
import { ruleVerdict } from './ruleVerdict';
import { splitByNeed } from './splitByNeed';
import { sumAmounts } from './sumAmounts';
import {
  categories,
  fromDeposit,
  games,
  groceries,
  MONTH,
  salary,
  toCard,
  toDeposit,
} from './rule.testing';

const NBSP = ' ';
const month = (...operations: Parameters<typeof ruleMonth>[0]['operations']) =>
  ruleMonth({ operations, categories, month: MONTH });

describe('deposit flows', () => {
  it('counts only transfers to and from a deposit', () => {
    expect(depositFlows([toDeposit, fromDeposit, toCard], MONTH)).toEqual({ put: 100, took: 30 });
    expect(depositFlows([toDeposit], '2026-09')).toEqual({ put: 0, took: 0 });
  });
});

describe('rule month', () => {
  it('splits expenses into needs and wants and sums them', () => {
    const rows = [
      { categoryId: 'groceries', amount: 300 },
      { categoryId: 'games', amount: 400 },
      { categoryId: 'cafe', amount: 0.4 },
    ];
    const split = splitByNeed(rows, categories);
    expect(split.needRows).toEqual([rows[0]]);
    expect(split.wantRows).toEqual([rows[1]]);
    expect(sumAmounts(split.wantRows)).toBe(400);
  });

  it('leaves the rest of the income to savings', () => {
    const rule = month(salary, groceries, games);
    expect(rule.amounts).toEqual({ need: 300, want: 400, save: 300 });
    expect(rule.percents).toEqual({ need: 30, want: 40, save: 30 });
  });

  it('takes savings from the deposit when more was put away', () => {
    expect(month(salary, groceries, toDeposit, fromDeposit).amounts.save).toBe(700);
    expect(month(salary, groceries, toDeposit).amounts.save).toBe(700);
  });

  it('measures shares against the spending when it is above the income', () => {
    expect(month(groceries).base).toBe(300);
    expect(percentsOf({ need: 1, want: 0, save: 0 }, 0)).toEqual({ need: 0, want: 0, save: 0 });
  });
});

describe('rule verdict', () => {
  it('has nothing to say without operations', () => {
    expect(ruleVerdict(month()).title).toBe('Нет данных');
  });

  it('names the part that strays furthest, in tenge', () => {
    const verdict = ruleVerdict(month(salary, groceries, games));
    expect(verdict).toEqual({
      title: 'Много на желания',
      sub: `Желания на 100${NBSP}₸ больше нормы`,
      sumOnly: true,
    });
  });

  it('says so when more was taken off the deposit than put on', () => {
    const rule = month(salary, { ...groceries, amount: -600 }, games, fromDeposit);
    expect(ruleVerdict(rule).sub).toBe('С депозита снято больше, чем отложено');
  });

  it('keeps to the rule within the tolerance', () => {
    const half = { ...groceries, amount: -500 };
    const wants = { ...games, amount: -300 };
    expect(ruleVerdict(month(salary, half, wants, toDeposit, toDeposit)).title).toBe(
      'Всё по правилу',
    );
  });

  it('notes savings well over the norm', () => {
    expect(ruleVerdict(month(salary)).title).toBe('Много сбережений');
  });
});

describe('ruleHeadline', () => {
  it('делит вывод на заголовок и сумму отклонения', () => {
    const rule = month(salary, groceries, games);
    const { title, subtitle } = ruleHeadline(rule);
    expect(title).toBe('Желания больше нормы');
    expect(subtitle).toBe(`на 100${NBSP}₸`);
  });

  it('без данных отдаёт обычный вывод', () => {
    expect(ruleHeadline(month()).title).toBe('Нет данных');
  });
});
