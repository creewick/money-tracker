import type { ReactNode } from 'react';
import { SectionHeader } from './SectionHeader';
import styles from './Section.module.css';

type SectionProps = { title: string; action?: ReactNode; small?: boolean; children: ReactNode };

export function Section({ title, action, small, children }: SectionProps): React.JSX.Element {
  return (
    <section className={styles.section}>
      <SectionHeader title={title} action={action} small={small === true} />
      {children}
    </section>
  );
}
