import type { ScheduleInput } from '../../domain/plans/ScheduleInput';
import type { PlannedView } from './PlannedView';

export type PlannedProps = {
  input: ScheduleInput;
  view: PlannedView;
  onView: (view: PlannedView) => void;
};
