import type { ReactNode } from 'react';
import { CardsStillContext } from '../../../ui/GlassCard/CardsStillContext';
import { useLatched } from '../../../ui/useLatched';

type Props = { editing: boolean; children: ReactNode };

export function StillWhenEdited({ editing, children }: Props): React.JSX.Element {
  return <CardsStillContext value={useLatched(editing)}>{children}</CardsStillContext>;
}
