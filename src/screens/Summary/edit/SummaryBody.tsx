import type { SummaryBodyProps } from './SummaryBodyProps';
import { StillWhenEdited } from './StillWhenEdited';
import { SummaryItems } from './SummaryItems';

export function SummaryBody(props: SummaryBodyProps): React.JSX.Element {
  return (
    <StillWhenEdited editing={props.editing}>
      <SummaryItems {...props} />
    </StillWhenEdited>
  );
}
