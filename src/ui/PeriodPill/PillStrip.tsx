import type { RefObject } from 'react';
import { PillItems } from './PillItems';
import type { PillItem } from './PillItem';
import styles from './PeriodPill.module.css';

type Props = {
  items: readonly PillItem[];
  scrollRef: RefObject<HTMLDivElement | null>;
  onScroll: () => void;
};

export function PillStrip({ items, scrollRef, onScroll }: Props): React.JSX.Element {
  return (
    <div ref={scrollRef} className={styles.strip} onScroll={onScroll}>
      <PillItems items={items} />
    </div>
  );
}
