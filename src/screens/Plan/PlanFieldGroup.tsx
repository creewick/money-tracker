import type { ReactNode } from 'react';
import { FormCaption } from '../../ui/Form/FormCaption';
import { FormGroup } from '../../ui/Form/FormGroup';

type Props = { caption: string; children: ReactNode };

export function PlanFieldGroup({ caption, children }: Props): React.JSX.Element {
  return (
    <>{[<FormGroup key="g">{children}</FormGroup>, <FormCaption key="c">{caption}</FormCaption>]}</>
  );
}
