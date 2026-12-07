import { Page } from '../../ui/Page/Page';
import { EraseButton } from './EraseButton';
import { PasscodeSection } from './PasscodeSection';
import { PreferenceSections } from './PreferenceSections';

export function SettingsScreen(): React.JSX.Element {
  return (
    <Page title="Настройки">
      <PasscodeSection />
      <PreferenceSections />
      <EraseButton />
    </Page>
  );
}
