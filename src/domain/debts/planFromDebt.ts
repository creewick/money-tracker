import { PLAN_DEFAULTS } from '../plans/PLAN_DEFAULTS';
import type { Plan } from '../plans/Plan';
import type { PlanRepeat } from '../plans/PlanRepeat';
import { DEBT_CATEGORY_ID } from './DEBT_CATEGORY_ID';
import { DEBT_PLAN_NAME } from './DEBT_PLAN_NAME';
import type { DebtBalance } from './DebtBalance';
import type { DebtSide } from './DebtSide';

type Debt = { debt: DebtBalance; side: DebtSide };
type Moment = { id: string; today: string };

const REPEAT: PlanRepeat = 'once';

const flowOf = ({ debt, side }: Debt): number =>
  side === 'owedToYou' ? debt.amount : -debt.amount;

export function planFromDebt(input: Debt, { id, today }: Moment): Plan {
  const { debt } = input;
  const once = { ...PLAN_DEFAULTS, id, date: today, repeat: REPEAT, categoryId: DEBT_CATEGORY_ID };
  const name = `${DEBT_PLAN_NAME}${debt.name}`;
  return { ...once, name, amount: flowOf(input), merchantKey: debt.merchantKeys[0] ?? '' };
}
