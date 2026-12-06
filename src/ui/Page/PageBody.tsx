import { Scroller } from '../Scroller/Scroller';
import type { PageProps } from './PageProps';
import styles from './Page.module.css';

type Props = PageProps & { split: boolean };

export function PageBody({ aside, children, snug, split }: Props): React.JSX.Element {
  return (
    <Scroller split={split}>
      <main className={styles.page} data-snug={snug}>
        {split ? null : aside}
        {children}
      </main>
    </Scroller>
  );
}
