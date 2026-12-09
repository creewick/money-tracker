import { PlanAveragedField } from './PlanAveragedField';
import type { PlanOption } from './PlanOption';
import { PlanWorkdayFields } from './PlanWorkdayFields';
import { workdayHint } from './workdayHint';

const AVERAGED_HINT =
  'Ищем в выписке платёж от этого продавца на выбранную дату по сумме (±25%) от предыдущих';

export const PLAN_OPTIONS: readonly PlanOption[] = [
  { Field: PlanWorkdayFields, title: 'В будний день', hint: workdayHint },
  { Field: PlanAveragedField, title: 'Сумма меняется', hint: () => AVERAGED_HINT },
];
