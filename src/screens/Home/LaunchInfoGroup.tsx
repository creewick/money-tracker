import { getLaunchInfo } from '../../telegram/getLaunchInfo';
import { InfoRow } from '../../ui/InfoRow/InfoRow';
import { launchInfoRows } from './launchInfoRows';
import styles from './HomeScreen.module.css';

export function LaunchInfoGroup(): React.JSX.Element {
  const info = getLaunchInfo();
  return (
    <section className={styles.group}>
      {launchInfoRows.map(([label, key]) => (
        <InfoRow key={key} label={label} value={info[key]} />
      ))}
    </section>
  );
}
