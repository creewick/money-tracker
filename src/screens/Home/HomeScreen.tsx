import { Button } from '../../ui/Button/Button';
import { TitleBar } from '../../ui/TitleBar/TitleBar';
import { LaunchInfoGroup } from './LaunchInfoGroup';
import styles from './HomeScreen.module.css';

type HomeScreenProps = { onOpen: () => void };

export function HomeScreen({ onOpen }: HomeScreenProps): React.JSX.Element {
  return (
    <main className={styles.page}>
      <TitleBar title="Бюджет" />
      <LaunchInfoGroup />
      <Button onClick={onOpen}>Открыть экран</Button>
    </main>
  );
}
