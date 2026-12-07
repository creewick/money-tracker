import type { ReactNode } from 'react';
import { Section } from '../../ui/Section/Section';
import { UploadAction } from './UploadAction';

type Props = { onFiles: (files: readonly File[]) => void; children: ReactNode };

export function UploadSection({ onFiles, children }: Props): React.JSX.Element {
  return (
    <Section title="Счета" action={<UploadAction onFiles={onFiles} />}>
      {children}
    </Section>
  );
}
