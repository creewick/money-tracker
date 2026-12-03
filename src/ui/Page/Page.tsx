import type { ReactNode } from 'react';
import { Scroller } from '../Scroller/Scroller';
import { TitleBar } from '../TitleBar/TitleBar';
import styles from './Page.module.css';

type PageProps = { title: string; children?: ReactNode };

export function Page({ title, children }: PageProps): React.JSX.Element {
  return (
    <>
      <Scroller>
        <main className={styles.page}>{children}</main>
      </Scroller>
      <TitleBar title={title} />
    </>
  );
}
