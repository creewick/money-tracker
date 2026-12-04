import type { ReactNode } from 'react';
import type { SubmitCode } from './SubmitCode';

export type PasscodePadProps = {
  title: string;
  message: string | null;
  onSubmit: SubmitCode;
  disabled?: boolean;
  left?: ReactNode;
  footer?: ReactNode;
};
