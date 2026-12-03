import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { SheetBackdrop } from './SheetBackdrop';
import { SheetBox } from './SheetBox';
import { SheetHeader } from './SheetHeader';

type SheetProps = { title: string; onClose: () => void; children: ReactNode };

export function Sheet({ title, onClose, children }: SheetProps): React.JSX.Element {
  const content = [<SheetHeader key="header" title={title} onClose={onClose} />, children];
  const sheet = (
    <SheetBackdrop onClose={onClose}>{<SheetBox title={title}>{content}</SheetBox>}</SheetBackdrop>
  );
  return createPortal(sheet, document.body);
}
