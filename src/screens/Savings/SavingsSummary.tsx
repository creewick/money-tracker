import { SavingsHead } from './SavingsHead';
import { SavingsTip } from './SavingsTip';
import type { SavingsViewProps } from './SavingsViewProps';
import styles from '../Months/Months.module.css';

export function SavingsSummary(view: SavingsViewProps): React.JSX.Element {
  return (
    <div className={styles.summary} data-selected={view.selected !== null}>
      <SavingsHead {...view} />
      <SavingsTip {...view} />
    </div>
  );
}
