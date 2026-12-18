import { useState } from 'react';
import { useOpenedMonth } from '../../app/useOpenedMonth';
import type { ScheduleInput } from '../../domain/plans/ScheduleInput';
import { Page } from '../../ui/Page/Page';
import { NewPlanButton } from './NewPlanButton';
import { PLANNED_TITLE } from './PLANNED_TITLE';
import { PlannedBody } from './PlannedBody';
import { PlannedSwiper } from './PlannedSwiper';
import type { PlannedView } from './PlannedView';

export function PlannedMonths({ input }: { input: ScheduleInput }): React.JSX.Element {
  const [view, setView] = useState<PlannedView>({ month: useOpenedMonth(input.today), day: null });
  const props = { input, view, onView: setView };
  return (
    <Page title={PLANNED_TITLE} end={<NewPlanButton />} aside={<PlannedSwiper {...props} />}>
      <PlannedBody {...props} />
    </Page>
  );
}
