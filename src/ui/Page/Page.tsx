import type { ReactNode } from 'react';
import { Scroller } from '../Scroller/Scroller';
import { TitleBar } from '../TitleBar/TitleBar';
import styles from './Page.module.css';

type PageProps = { title: string; accessory?: ReactNode; children?: ReactNode };

export function Page({ title, accessory, children }: PageProps): React.JSX.Element {
  return (
    <div className={accessory === undefined ? undefined : styles.withAccessory}>
      <Scroller>
        <main className={styles.page}>{children}</main>
      </Scroller>
      <TitleBar title={title} accessory={accessory} />
    </div>
  );
}
