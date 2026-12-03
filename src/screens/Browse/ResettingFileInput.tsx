import { useState } from 'react';
import { FileInput } from './FileInput';

type Props = { onFiles: (files: readonly File[]) => void };

export function ResettingFileInput({ onFiles }: Props): React.JSX.Element {
  const [generation, setGeneration] = useState(0);
  const receive = (files: readonly File[]): void => {
    setGeneration((current) => current + 1);
    onFiles(files);
  };
  return <FileInput key={generation} onFiles={receive} />;
}
