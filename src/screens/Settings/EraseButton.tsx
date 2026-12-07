import { DangerButton } from '../../ui/DangerButton/DangerButton';
import { confirmAndEraseData } from './confirmAndEraseData';

const erase = (): void => {
  void confirmAndEraseData();
};

export function EraseButton(): React.JSX.Element {
  return <DangerButton title="Удалить все данные" onClick={erase} />;
}
