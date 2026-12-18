import type { ReactNode } from 'react';
import type { PillItem } from './PillItem';
import { PillSizer } from './PillSizer';
import { PillSurface } from './PillSurface';
import { usePillWidth } from './usePillWidth';
import styles from './PeriodPill.module.css';

type Props = {
  active: boolean;
  onTouch: () => void;
  selected: PillItem | undefined;
  children: ReactNode;
};

export function PillFrame({ selected, children, ...surface }: Props): React.JSX.Element {
  const { holder, sizer } = usePillWidth(selected);
  return (
    <div ref={holder} className={styles.holder}>
      <PillSizer selected={selected} sizerRef={sizer} />
      <PillSurface {...surface}>{children}</PillSurface>
    </div>
  );
}
