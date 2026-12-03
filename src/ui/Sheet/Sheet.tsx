import type { ReactNode } from 'react';
import { SheetBackdrop } from './SheetBackdrop';
import { SheetBox } from './SheetBox';
import { SheetHeader } from './SheetHeader';

type SheetProps = { title: string; onClose: () => void; children: ReactNode };

export function Sheet({ title, onClose, children }: SheetProps): React.JSX.Element {
  return (
    <SheetBackdrop onClose={onClose}>
      <SheetBox title={title}>
        <SheetHeader title={title} onClose={onClose} />
        {children}
      </SheetBox>
    </SheetBackdrop>
  );
}
