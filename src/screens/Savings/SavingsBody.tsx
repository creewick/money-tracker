import { SavingsBreakdown } from './SavingsBreakdown';
import { SavingsCoverage } from './SavingsCoverage';
import type { SavingsInput } from './SavingsInput';
import styles from './Savings.module.css';

export function SavingsBody({ input }: { input: SavingsInput }): React.JSX.Element {
  return (
    <div className={styles.body}>
      <SavingsBreakdown {...input} />
      <SavingsCoverage {...input} />
    </div>
  );
}
