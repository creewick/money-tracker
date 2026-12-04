import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { NewPlanButton } from './NewPlanButton';
import { PLANNED_TITLE } from './PLANNED_TITLE';

const HINT =
  'Добавьте аренду, подписки, зарплату или разовую покупку — они попадут в прогноз баланса';

export function PlannedEmpty(): React.JSX.Element {
  return (
    <Page title={PLANNED_TITLE} end={<NewPlanButton />}>
      {<Placeholder text={HINT} />}
    </Page>
  );
}
