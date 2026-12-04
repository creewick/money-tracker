import { PaydayStatLabel } from './PaydayStatLabel';
import type { PaydayStatProps } from './PaydayStatProps';
import { PaydayStatValue } from './PaydayStatValue';

export function PaydayStat(props: PaydayStatProps): React.JSX.Element {
  return (
    <>
      <PaydayStatLabel color={props.color}>{props.label}</PaydayStatLabel>
      <PaydayStatValue value={props.value} negative={props.negative ?? false} />
    </>
  );
}
