import { OperationLines } from './OperationLines';
import styles from './OperationsFoot.module.css';

type Props = Parameters<typeof OperationLines>[0] & { spaced?: boolean };

export function OperationsFoot({ spaced = false, ...lines }: Props): React.JSX.Element {
  return (
    <div className={styles.lines} data-spaced={spaced} data-ruled={spaced}>
      <OperationLines {...lines} />
    </div>
  );
}
