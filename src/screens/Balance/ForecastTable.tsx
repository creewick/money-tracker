import { ForecastRows } from './ForecastRows';
import type { ForecastTableProps } from './ForecastTableProps';
import { ForecastTotalRow } from './ForecastTotalRow';
import styles from './Balance.module.css';

export function ForecastTable(props: ForecastTableProps): React.JSX.Element {
  const body = <div className={styles.groupBody}>{<ForecastRows {...props} />}</div>;
  return (
    <div className={styles.group} data-open={props.open}>
      <ForecastTotalRow {...props} />
      {body}
    </div>
  );
}
