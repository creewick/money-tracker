import { Button } from '../../ui/Button/Button';
import { LaunchInfoGroup } from './LaunchInfoGroup';
import styles from './HomeScreen.module.css';

type HomeScreenProps = { onOpen: () => void };

export function HomeScreen({ onOpen }: HomeScreenProps): React.JSX.Element {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Бюджет</h1>
      <LaunchInfoGroup />
      <Button onClick={onOpen}>Открыть экран</Button>
    </main>
  );
}
