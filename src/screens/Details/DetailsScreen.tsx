import { isInTelegram } from '../../telegram/isInTelegram';
import { Button } from '../../ui/Button/Button';
import { TitleBar } from '../../ui/TitleBar/TitleBar';
import styles from './DetailsScreen.module.css';

type DetailsScreenProps = { onBack: () => void };

export function DetailsScreen({ onBack }: DetailsScreenProps): React.JSX.Element {
  return (
    <main className={styles.page}>
      <TitleBar title="Второй экран" />
      <p className={styles.hint}>Вернитесь кнопкой «Назад» в шапке Telegram.</p>
      {isInTelegram() ? null : <Button onClick={onBack}>Назад (вне Telegram)</Button>}
    </main>
  );
}
