import type { ReactNode } from 'react';

export type PlannedRowProps = {
  name: string;
  note: string;
  amount: number;
  approximate: boolean;
  categoryId: string;
  onClick: () => void;
  action?: ReactNode;
};
