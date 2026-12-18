import type { Ref } from 'react';
import type { PillItem } from './PillItem';
import styles from './PeriodPill.module.css';

type Props = { selected: PillItem | undefined; sizerRef: Ref<HTMLSpanElement> };

export function PillSizer({ selected, sizerRef }: Props): React.JSX.Element {
  return (
    <span ref={sizerRef} className={styles.sizer} data-strong={selected?.strong}>
      {selected?.label}
    </span>
  );
}
